import React, { useState, useRef, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

/**
 * ChatInput Component - Ultra Minimalist
 * Sleek floating input field without unnecessary notes or titles.
 */
export default function ChatInput({ onSendMessage, isProcessing }) {
  const [input, setInput] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;
    onSendMessage(input.trim());
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <footer className="chat-footer">
      <form onSubmit={handleSubmit} className="input-form">
        <div className="input-wrapper">
          <textarea
            ref={textareaRef}
            className="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            rows={1}
            required
            disabled={isProcessing}
            aria-label="Type your message"
          />
          <button 
            type="submit" 
            className="send-button" 
            disabled={!input.trim() || isProcessing}
            aria-label="Send message"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </form>
    </footer>
  );
}
