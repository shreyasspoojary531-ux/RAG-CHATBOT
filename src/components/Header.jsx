import React from 'react';
import { Trash2 } from 'lucide-react';

/**
 * Header Component - Ultra Minimalist
 * No application name; minimal status indicator and subtle clear action.
 */
export default function Header({ onClearChat }) {
  return (
    <header className="chat-header">
      <div className="header-info">
        <span className="status-dot online" title="Active"></span>
      </div>

      <div className="header-actions">
        <button 
          className="icon-button" 
          onClick={onClearChat} 
          title="Clear Conversation"
          aria-label="Clear Conversation"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </header>
  );
}
