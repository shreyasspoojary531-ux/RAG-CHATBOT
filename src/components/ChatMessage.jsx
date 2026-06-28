import React from 'react';

/**
 * ChatMessage Component - Ultra Minimalist
 * Clean message bubbles without bulky avatars, seamlessly flowing.
 */
export default function ChatMessage({ message }) {
  const { text, sender, timestamp } = message;
  const isUser = sender === 'user';

  return (
    <div className={`message-wrapper ${isUser ? 'user' : 'bot'}`}>
      <div className="message-content">
        <div className="message-bubble">
          {text}
        </div>
        <div className="message-timestamp">
          {timestamp}
        </div>
      </div>
    </div>
  );
}
