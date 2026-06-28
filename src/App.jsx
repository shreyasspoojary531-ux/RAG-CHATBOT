import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import ChatMessage from './components/ChatMessage';
import TypingIndicator from './components/TypingIndicator';
import ChatInput from './components/ChatInput';
import { getBotResponse, connectToBackend } from './services/chatService';
import './App.css';

function getFormattedTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function App() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "How can I help you today?",
      sender: 'bot',
      timestamp: getFormattedTime()
    }
  ]);

  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isProcessing]);

  useEffect(() => {
    connectToBackend();
  }, []);

  const handleSendMessage = (userText) => {
    const userMsg = {
      id: Date.now(),
      text: userText,
      sender: 'user',
      timestamp: getFormattedTime()
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsProcessing(true);

    setTimeout(() => {
      const botReplyText = getBotResponse(userText);
      
      const botMsg = {
        id: Date.now() + 1,
        text: botReplyText,
        sender: 'bot',
        timestamp: getFormattedTime()
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsProcessing(false);
    }, 1000);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: Date.now(),
        text: "How can I help you today?",
        sender: 'bot',
        timestamp: getFormattedTime()
      }
    ]);
  };

  return (
    <div className="app-container">
      <Header onClearChat={handleClearChat} />

      <main className="chat-main">
        <div className="chat-content-container">
          <div className="chat-messages-list" role="log" aria-live="polite">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))}

            {isProcessing && <TypingIndicator />}

            <div ref={messagesEndRef} />
          </div>
        </div>
      </main>

      <div className="input-container-sticky">
        <ChatInput onSendMessage={handleSendMessage} isProcessing={isProcessing} />
      </div>
    </div>
  );
}
