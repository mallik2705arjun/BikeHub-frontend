import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { FaComments, FaRegTimesCircle, FaPaperPlane } from "react-icons/fa";
import "./AIChatWidget.css";

export const AIChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hello! I am BikeHub AI assistant. How can I help you find your dream ride today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const suggestedQueries = [
    "Best bike under ₹2 lakh",
    "Best electric scooter",
    "Compare Duke 390 vs Apache RR310",
    "Best mileage bike"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (textToSend) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { sender: "user", text: query }]);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/chat", { prompt: query });
      setMessages(prev => [...prev, { sender: "ai", text: res.data.text }]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        { sender: "ai", text: "AI Service is temporarily offline. Please verify that your backend server and Gemini API keys are configured correctly." }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-chat-widget">
      {/* Floating Button */}
      {!isOpen && (
        <button className="chat-float-btn" onClick={() => setIsOpen(true)}>
          <FaComments />
          <span>Ask AI</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window glass">
          <div className="chat-header">
            <h3>BikeHub AI Assistant</h3>
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              <FaRegTimesCircle />
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`message-bubble ${msg.sender}`}>
                <div className="message-text">{msg.text}</div>
              </div>
            ))}
            {loading && (
              <div className="message-bubble ai loading">
                <div className="typing-indicator">
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggesions */}
          {messages.length === 1 && (
            <div className="quick-suggestions">
              <p>Common questions:</p>
              <div className="suggestions-list">
                {suggestedQueries.map((q, idx) => (
                  <button key={idx} className="suggestion-chip" onClick={() => handleSend(q)}>
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="chat-input-area">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleSend()}
              placeholder="Ask anything about bikes..."
              disabled={loading}
            />
            <button className="send-btn" onClick={() => handleSend()} disabled={loading}>
              <FaPaperPlane />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default AIChatWidget;
