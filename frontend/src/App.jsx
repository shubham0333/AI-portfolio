import { useEffect, useState, useRef } from "react";
import "./App.css";

const API_URL = "https://shubham-ai-backend-iq4x.onrender.com";

const suggestedQuestions = [
  "Tell me about Shubham's educational background.",
  "Explain his AI Legal Assistant project.",
  "What did he build using Groq and CrewAI?",
  "What is his experience with FastAPI?",
  "Tell me about his RealNest project.",
  "Why could Shubham be a good fit for this role?",
];

function App() {
  const [profile, setProfile] = useState(null);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! 👋 I'm Shubham's personal AI assistant. I'm here to help you explore his professional background, projects, skills and qualifications. What would you like to know?",
    },
  ]);

  const chatEndRef = useRef(null);

  // Fetch profile
  useEffect(() => {
    async function fetchProfile() {
      try {
        const response = await fetch(`${API_URL}/profile`);

        if (!response.ok) {
          throw new Error("Unable to load profile");
        }

        const data = await response.json();
        setProfile(data);
      } catch (err) {
        setError("Unable to connect to Shubham's profile.");
        console.error(err);
      }
    }

    fetchProfile();
  }, []);

  // Keep latest message visible
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // Send question to FastAPI
  async function sendMessage(e) {
    e.preventDefault();

    const userQuestion = question.trim();

    if (!userQuestion || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: userQuestion }]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/ask-ai`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: userQuestion,
        }),
      });

      if (!response.ok) {
        throw new Error("AI request failed");
      }

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.answer,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I couldn't process your request. Please try again.",
        },
      ]);

      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (!profile) {
    return (
      <div className="loading-screen">{error || "Loading Shubham AI..."}</div>
    );
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="navbar">
        <a className="brand" href="/">
          <span className="brand-icon">✦</span>
          SHUBHAM<span>AI</span>
        </a>

        <div className="nav-status">
          <span className="status-dot"></span>
          AI ASSISTANT ONLINE
        </div>
      </header>

      {/* Main homepage */}
      <main className="main-layout">
        {/* Left profile panel */}
        <section className="profile-panel">
          <div className="eyebrow">PERSONAL AI CAREER ASSISTANT</div>

          <div className="profile-avatar">
            {profile.name
              .split(" ")
              .map((part) => part[0])
              .join("")}
          </div>

          <h1>
            Hello, I'm
            <span> {profile.name}.</span>
          </h1>

          <p className="profile-headline">{profile.headline}</p>

          <p className="profile-summary">{profile.professional_summary}</p>

          <div className="profile-meta">
            <span>📍 {profile.location}</span>
            <span>🎓 {profile.education[0]?.college}</span>
            <a
              href="/resume.pdf"
              download="Shubham_Shinde_Resume.pdf"
              className="resume-download"
            >
              Download Resume ↓
            </a>
          </div>

          <div className="profile-divider"></div>

          <div className="profile-footer">
            <a href={profile.contact.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>

            {profile.contact.linkedin && (
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            )}

            <a href={`mailto:${profile.contact.email}`}>Contact ↗</a>
            
          </div>
        </section>

        {/* AI assistant panel */}
        <section className="assistant-panel">
          <div className="assistant-header">
            <div className="assistant-avatar">✦</div>

            <div>
              <h2>Shubham AI</h2>
              <p>
                <span className="status-dot"></span>
                Here to answer your questions
              </p>
            </div>

            <div className="powered-label">POWERED BY AI</div>
          </div>

          {/* Conversation */}
          <div className="chat-messages">
            {messages.map((message, index) => (
              <div key={index} className={`message-row ${message.role}`}>
                {message.role === "assistant" && (
                  <div className="message-avatar">✦</div>
                )}

                <div className="message-bubble">{message.content}</div>
              </div>
            ))}

            {loading && (
              <div className="message-row assistant">
                <div className="message-avatar">✦</div>
                <div className="message-bubble typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}

            <div ref={chatEndRef}></div>
          </div>

          {/* Suggested questions - only before conversation starts */}
          {messages.length === 1 && (
            <div className="suggestions">
              <div className="suggestion-heading">
                <span>✧</span> SUGGESTED QUESTIONS
              </div>

              <div className="suggestion-list">
                {suggestedQuestions.map((item, index) => (
                  <button
                    key={index}
                    type="button"
                    className="suggestion-button"
                    onClick={() => setQuestion(item)}
                    disabled={loading}
                  >
                    {item}
                    <span>↗</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Message input */}
          <form className="chat-input-area" onSubmit={sendMessage}>
            <input
              type="text"
              placeholder="Ask anything about Shubham..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              disabled={loading}
            />

            <button type="submit" disabled={loading || !question.trim()}>
              <span>Send</span>
              <span>↑</span>
            </button>
          </form>

          <p className="chat-disclaimer">
            AI-generated responses based on Shubham's professional profile.
            Please verify important details directly with him.
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;
