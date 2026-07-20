import { askChef } from "../../services/chatservices";
import React, { useState, useRef, useEffect, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import "./ChatBot.css";

const INITIAL_MESSAGES = [
  {
    id: "welcome",
    role: "bot",
    text: "Hey there! I'm Sage, your Recipe Hub assistant. Ask me for a recipe idea, a substitution, or help with your grocery list.",
  },
];

/**
 * Floating chatbot widget for Recipe Hub.
 * Controlled entirely by local state / hooks — plug your own
 * message-sending logic into `handleSend`.
 */
export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);

  const [isExpanded, setIsExpanded] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const panelRef = useRef(null);

  // Auto-scroll to the newest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isTyping]);

  // Focus input when panel opens
  useEffect(() => {
    if (isOpen) {
      setHasUnread(false);
      const t = setTimeout(() => inputRef.current?.focus(), 250);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const pushMessage = useCallback((msg) => {
    setMessages((prev) => [...prev, { id: `${Date.now()}-${Math.random()}`, ...msg }]);
  }, []);

  const handleSend = async (e) => {
  e?.preventDefault();

  const text = draft.trim();

  if (!text) return;

  pushMessage({
    role: "user",
    text,
  });

  setDraft("");

  setIsTyping(true);

  try {
    const reply = await askChef(text);

    pushMessage({
      role: "bot",
      text: reply,
    });

    if (!isOpen) {
      setHasUnread(true);
    }
  } catch (error) {
    pushMessage({
      role: "bot",
      text: "Sorry! I couldn't connect to the AI assistant.",
    });

    console.error(error);
  }

  setIsTyping(false);
};

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      handleSend(e);
    }
  };

  return (
    <div className="rh-chatbot">
      {isOpen && (
        <div
          className={`rh-chatbot__panel ${
          isExpanded ? "rh-chatbot__panel--expanded" : ""
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Recipe Hub chat assistant"
          ref={panelRef}
        >
          <header className="rh-chatbot__header">
            <div className="rh-chatbot__header-info">
              <span className="rh-chatbot__avatar" aria-hidden="true">
                <SpoonIcon />
              </span>
              <div>
                <p className="rh-chatbot__title">Sage</p>
                <p className="rh-chatbot__subtitle">
                  <span className="rh-chatbot__status-dot" />
                  Recipe assistant
                </p>
              </div>
            </div>
            <div className="rh-chatbot__header-actions">
  <button
    type="button"
    className="rh-chatbot__expand"
    onClick={() => setIsExpanded(!isExpanded)}
    aria-label="Expand chat"
  >
    ⛶
  </button>

  <button
    type="button"
    className="rh-chatbot__close"
    onClick={() => setIsOpen(false)}
    aria-label="Close chat"
  >
    <CloseIcon />
  </button>
</div>

          </header>

          <div className="rh-chatbot__messages">
            {messages.map((m) => (
         <div key={m.id} className={`rh-chatbot__row rh-chatbot__row--${m.role}`}>
         <div className={`rh-chatbot__bubble rh-chatbot__bubble--${m.role}`}>
      <ReactMarkdown>{m.text}</ReactMarkdown>
    </div>
  </div>
))}

            {isTyping && (
              <div className="rh-chatbot__row rh-chatbot__row--bot">
                <div className="rh-chatbot__bubble rh-chatbot__bubble--bot rh-chatbot__bubble--typing">
                  <span className="rh-chatbot__dot" />
                  <span className="rh-chatbot__dot" />
                  <span className="rh-chatbot__dot" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form className="rh-chatbot__input-row" onSubmit={handleSend}>
            <input
              ref={inputRef}
              type="text"
              className="rh-chatbot__input"
              placeholder="Ask about a recipe…"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Type a message"
            />
            <button
              type="submit"
              className="rh-chatbot__send"
              disabled={!draft.trim()}
              aria-label="Send message"
            >
              <SendIcon />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className={`rh-chatbot__fab ${isOpen ? "rh-chatbot__fab--open" : ""}`}
        onClick={() => setIsOpen((o) => !o)}
        aria-label={isOpen ? "Close chat" : "Open chat with Sage"}
        aria-expanded={isOpen}
      >
        <span className="rh-chatbot__fab-icon rh-chatbot__fab-icon--chat">
          <ChatIcon />
        </span>
        <span className="rh-chatbot__fab-icon rh-chatbot__fab-icon--close">
          <CloseIcon />
        </span>
        {hasUnread && !isOpen && <span className="rh-chatbot__badge" aria-hidden="true" />}
      </button>
    </div>
  );
}

/* --- Inline icons (no external deps) --- */

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" aria-hidden="true">
      <path
        d="M4 12.5C4 7.81 8.03 4 13 4s9 3.81 9 8.5-4.03 8.5-9 8.5c-1.06 0-2.08-.17-3.02-.49L4 22l1.3-4.16C4.47 16.55 4 14.6 4 12.5Z"
        fill="currentColor"
      />
      <circle cx="9.2" cy="12.5" r="1.15" fill="var(--rh-orange-600)" />
      <circle cx="13" cy="12.5" r="1.15" fill="var(--rh-orange-600)" />
      <circle cx="16.8" cy="12.5" r="1.15" fill="var(--rh-orange-600)" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
      <path
        d="M4 12l16-8-6 8 6 8-16-8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function SpoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <ellipse cx="9.5" cy="7" rx="4" ry="5" fill="currentColor" />
      <rect x="8.4" y="10.5" width="2.2" height="10.5" rx="1.1" fill="currentColor" />
    </svg>
  );
}
