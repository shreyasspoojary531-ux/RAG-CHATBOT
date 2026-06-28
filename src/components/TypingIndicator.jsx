import React from 'react';

/**
 * TypingIndicator Component - Ultra Minimalist
 */
export default function TypingIndicator() {
  return (
    <div className="message-wrapper bot">
      <div className="message-content">
        <div className="typing-indicator">
          <div className="typing-dot"></div>
          <div className="typing-dot"></div>
          <div className="typing-dot"></div>
        </div>
      </div>
    </div>
  );
}
