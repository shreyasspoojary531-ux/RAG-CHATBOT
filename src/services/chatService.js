/**
 * ============================================================================
 * NexusAI - Chat Service & AI Integration Engine
 * ============================================================================
 * 
 * This service encapsulates message response generation and serves as the bridge
 * for future backend WebSocket and AI LLM API integration.
 */

// Dictionary for simple mock rule-based responses
const PLACEHOLDER_RESPONSES = {
  "hi": "Hello! How can I assist you today?",
  "hello": "Hello there! What can I help you with?",
  "hey": "Hey! Great to connect with you.",
  "help": "I am a React-powered demonstration chatbot. Feel free to type anything!"
};

/**
 * Generates response text based on user input.
 * 
 * AI INTEGRATION POINT:
 * Currently returns mock data. In a production environment, this will call `sendToAPI()`.
 * 
 * @param {string} userMessage 
 * @returns {string} Bot response string
 */
export function getBotResponse(userMessage) {
  const cleanedInput = userMessage.toLowerCase().trim();

  if (PLACEHOLDER_RESPONSES[cleanedInput]) {
    return PLACEHOLDER_RESPONSES[cleanedInput];
  }

  return "I'm currently using placeholder responses. AI integration will be added later.";
}

/**
 * FUTURE EXPANSION STUB: Connect to custom backend WebSocket or SSE server.
 * 
 * Call this inside `useEffect` on app startup to establish streaming socket connections.
 */
export function connectToBackend() {
  // Example future code:
  // const socket = new WebSocket('wss://api.nexusai.com/v1/chat');
  // socket.onmessage = (event) => handleIncomingStream(JSON.parse(event.data));
  console.log('[Backend Service] Stub: Socket / SSE connection ready for integration.');
}

/**
 * FUTURE EXPANSION STUB: Send conversation context to an LLM REST API (OpenAI/Gemini/Claude).
 * 
 * Where AI integration will happen:
 * Replace `getBotResponse()` with this async function in `App.jsx`.
 * 
 * @param {string} userMessage 
 * @param {Array} conversationHistory 
 */
export async function sendToAPI(userMessage, conversationHistory = []) {
  console.log('[API Service] Stub: Payload prepared for AI endpoint:', { userMessage, conversationHistory });
  
  /* 
  Example Production Implementation:
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.REACT_APP_AI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: conversationHistory.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'assistant',
        content: msg.text
      }))
    })
  });
  const data = await response.json();
  return data.choices[0].message.content;
  */

  return null;
}
