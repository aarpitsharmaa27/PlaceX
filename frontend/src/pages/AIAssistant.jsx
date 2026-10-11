
import { useState } from "react";

const API_BASE = (
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

const API_URL = `${API_BASE}/ai-assistant/chat`;

const suggestions = [
  {
    icon: "📅",
    title: "30-day placement roadmap",
    prompt: "Mujhe placement preparation ke liye 30-day roadmap do.",
  },
  {
    icon: "💻",
    title: "DSA preparation",
    prompt: "Beginner ke liye DSA preparation plan banao with daily practice topics.",
  },
  {
    icon: "🎯",
    title: "Interview preparation",
    prompt: "Mujhe technical interview ke liye prepare karao. Pehle 5 important questions poochho.",
  },
  {
    icon: "🧠",
    title: "Core CS subjects",
    prompt: "Placement ke liye OOP, DBMS, OS aur Computer Networks ke important topics batao.",
  },
];

function formatAnswer(text) {
  return text.split("\n").map((line, index) => {
    const trimmed = line.trim();

    if (/^#{1,4}\s/.test(trimmed)) {
      return (
        <h3 key={index}>
          {trimmed.replace(/^#{1,4}\s/, "").replace(/\*\*/g, "")}
        </h3>
      );
    }

    if (/^[-*]\s/.test(trimmed)) {
      return <li key={index}>{trimmed.replace(/^[-*]\s/, "").replace(/\*\*/g, "")}</li>;
    }

    if (/^\d+[.)]\s/.test(trimmed)) {
      return <li key={index}>{trimmed.replace(/^\d+[.)]\s/, "").replace(/\*\*/g, "")}</li>;
    }

    if (!trimmed) {
      return <div className="ai-answer-spacer" key={index} />;
    }

    return (
      <p key={index}>
        {trimmed.replace(/\*\*(.*?)\*\*/g, "$1")}
      </p>
    );
  });
}

function AIAssistant() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(text = message) {
    const question = text.trim();

    if (!question || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", text: question },
    ]);
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: question }),
      });

      if (!response.ok) {
        throw new Error(`Server error (${response.status}). Please try again.`);
      }

      const data = await response.json();

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: data.answer || "Sorry bro, empty response mila.",
          mode: data.mode,
          sources: data.sources || [],
        },
      ]);
    } catch (err) {
      setError(
        "Backend se connect nahi ho paaya. Check karo ki backend URL aur deployment settings sahi hain."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage();
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  }

  function startNewChat() {
    if (loading) return;
    setMessages([]);
    setMessage("");
    setError("");
  }

  return (
    <main className="ai-page">
      <section className="ai-shell">
        <header className="ai-header">
          <div className="ai-heading">
            <div className="ai-avatar">✦</div>
            <div>
              <p className="ai-eyebrow">PLACEX INTELLIGENCE</p>
              <h1>AI Placement Assistant</h1>
              <p className="ai-subtitle">
                Your friendly partner for placement preparation.
              </p>
            </div>
          </div>

          <button
            className="ai-new-chat"
            type="button"
            onClick={startNewChat}
            disabled={loading || messages.length === 0}
          >
            + New chat
          </button>
        </header>

        <div className="ai-status">
          <span className="ai-status-dot" />
          Ask about DSA, interviews, companies and placement preparation
        </div>

        <section className="ai-chat" aria-live="polite">
          {messages.length === 0 && (
            <div className="ai-welcome">
              <div className="ai-welcome-icon">✦</div>
              <h2>Hey bro, ready to get placed?</h2>
              <p>
                Ask me anything about placement preparation. I can help you
                plan your studies, practise interview questions and explore
                the information available in PlaceX.
              </p>

              <h3 className="ai-suggestion-heading">Try asking me</h3>

              <div className="ai-suggestions">
                {suggestions.map((item) => (
                  <button
                    className="ai-suggestion-card"
                    key={item.title}
                    type="button"
                    onClick={() => sendMessage(item.prompt)}
                    disabled={loading}
                  >
                    <span className="ai-suggestion-icon">{item.icon}</span>
                    <span>{item.title}</span>
                    <span className="ai-card-arrow">↗</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((item, index) => (
            <article
              className={`ai-message ai-message-${item.role}`}
              key={`${index}-${item.role}`}
            >
              <div className="ai-message-avatar">
                {item.role === "user" ? "You" : "✦"}
              </div>

              <div className="ai-message-content">
                <div className="ai-message-label">
                  {item.role === "user" ? "You" : "PlaceX AI"}
                </div>

                <div className="ai-answer">
                  {item.role === "assistant"
                    ? formatAnswer(item.text)
                    : <p>{item.text}</p>}
                </div>

                {item.role === "assistant" && item.sources?.length > 0 && (
                  <details className="ai-sources">
                    <summary>Sources from PlaceX database ({item.sources.length})</summary>
                    <ul>
                      {item.sources.map((source, sourceIndex) => (
                        <li key={`${sourceIndex}-${source}`}>{source}</li>
                      ))}
                    </ul>
                  </details>
                )}

                {item.role === "assistant" && item.mode === "fallback" && (
                  <p className="ai-fallback-note">
                    Showing database fallback response; the AI response
                    could not be generated for this request.
                  </p>
                )}
              </div>
            </article>
          ))}

          {loading && (
            <div className="ai-loading">
              <span className="ai-loading-icon">✦</span>
              <div>
                <strong>PlaceX AI is thinking...</strong>
                <div className="ai-loading-dots">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="ai-error" role="alert">
              <strong>Connection issue</strong>
              <p>{error}</p>
              <button
                type="button"
                onClick={() => sendMessage(messages[messages.length - 1]?.text || "")}
              >
                Retry
              </button>
            </div>
          )}
        </section>

        <form className="ai-composer" onSubmit={handleSubmit}>
          <label className="ai-input-label" htmlFor="ai-message">
            Message PlaceX AI
          </label>

          <textarea
            id="ai-message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about DSA, interview rounds, placement roadmap..."
            rows={2}
            maxLength={2000}
            disabled={loading}
          />

          <div className="ai-composer-footer">
            <span>Enter to send · Shift + Enter for a new line</span>
            <button
              className="ai-send-btn"
              type="submit"
              disabled={loading || !message.trim()}
            >
              {loading ? "Thinking..." : "Send ↑"}
            </button>
          </div>
        </form>

        <p className="ai-disclaimer">
          AI-generated answers can make mistakes. Verify important
          placement details with official company sources.
        </p>
      </section>
    </main>
  );
}

export default AIAssistant;
