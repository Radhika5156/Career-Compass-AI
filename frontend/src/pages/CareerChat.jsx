import React, { useContext, useState, useRef, useEffect } from "react";
import "../styles/theme.css";
import "../styles/dashboard.css";
import { AuthContext } from "../context/AuthContext";
import { askCareerAI } from "../services/careerService";

const CareerChat = () => {
  const { user } = useContext(AuthContext);

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi 👋 Ask me anything about careers, skills, roadmaps, or what suits you."
    }
  ]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const bottomRef = useRef(null);

  // ✅ Auto scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ✅ Send message to backend AI
  const handleSend = async (e) => {
    e.preventDefault();

    if (!user) {
      setError("Please login to use Career AI.");
      return;
    }

    if (!input.trim()) return;

    const userText = input.trim();

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userText }
    ]);

    setInput("");
    setError("");

    try {
      setLoading(true);

      const res = await askCareerAI(userText, user.token);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: res.reply || "No response received."
        }
      ]);
    } catch (err) {
      setError(err?.response?.data?.message || "AI request failed.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Suggestion click
  const handleSuggestion = (text) => {
  setInput(text);
};


  return (
    <div className="profile-page">
      <div className="hero">
        <h1>Career Compass AI</h1>
        <span className="hero-badge">
          Ask for guidance, suggestions, and roadmaps
        </span>
      </div>

      <div className="chat-card">

        {/* Chat Window */}
        <div className="chat-window">

          {messages.map((m, idx) => (
            <div key={idx} className={`msg ${m.role === "user" ? "user" : "ai"}`}>
              {m.content}
            </div>
          ))}

          {loading && <div className="msg ai">AI is typing...</div>}

          <div ref={bottomRef}></div>
        </div>

        {/* Suggestions */}
        <div className="suggestions">
          <button onClick={() => handleSuggestion("AI Engineer roadmap")}>
            AI Engineer Roadmap
          </button>

          <button onClick={() => handleSuggestion("Highest salary careers")}>
            Highest Salary
          </button>

          <button onClick={() => handleSuggestion("What career suits my skills?")}>
            Suggest Career
          </button>
        </div>

        {/* Error */}
        {error && <p className="auth-error">{error}</p>}

        {/* Input */}
        <form onSubmit={handleSend} className="chat-input-row">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything about careers, skills, roadmap…"
            className="chat-input"
          />

          <button className="send-btn" disabled={loading}>
            {loading ? "Thinking..." : "Send"}
          </button>
        </form>

      </div>
    </div>
  );
};

export default CareerChat;
