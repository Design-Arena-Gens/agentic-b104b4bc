'use client';

import { useState, useRef, useEffect } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [messages, setMessages] = useState([
    { role: 'bot', content: 'Hi! I\'m your friendly chatbot. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return 'Hello! Nice to meet you! What would you like to talk about?';
    } else if (lowerMessage.includes('how are you')) {
      return 'I\'m doing great, thank you for asking! I\'m here and ready to chat. How are you doing?';
    } else if (lowerMessage.includes('name')) {
      return 'I\'m ChatBot, your friendly AI assistant. What\'s your name?';
    } else if (lowerMessage.includes('help')) {
      return 'I\'m here to chat with you! You can ask me questions, tell me about your day, or just have a casual conversation. What would you like to know?';
    } else if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
      return 'Goodbye! It was nice chatting with you. Come back anytime!';
    } else if (lowerMessage.includes('thank')) {
      return 'You\'re welcome! Is there anything else I can help you with?';
    } else if (lowerMessage.includes('weather')) {
      return 'I don\'t have access to real-time weather data, but I hope it\'s nice where you are! Is there something else I can help with?';
    } else if (lowerMessage.includes('time')) {
      return `The current time is ${new Date().toLocaleTimeString()}. What else can I help you with?`;
    } else if (lowerMessage.includes('joke')) {
      const jokes = [
        'Why did the chatbot go to school? To improve its artificial intelligence!',
        'What do you call a chatbot that sings? An algorithm!',
        'Why don\'t chatbots ever get tired? Because they run on batteries... of questions!'
      ];
      return jokes[Math.floor(Math.random() * jokes.length)];
    } else if (lowerMessage.includes('who created you') || lowerMessage.includes('who made you')) {
      return 'I was created to be a helpful chatbot assistant. I\'m here to have conversations and help answer your questions!';
    } else {
      const responses = [
        'That\'s interesting! Tell me more about that.',
        'I see! What else would you like to discuss?',
        'Interesting perspective! What made you think of that?',
        'Thanks for sharing! Is there anything specific you\'d like to know?',
        'I understand. How can I assist you further?',
        'That\'s a great point! What else is on your mind?'
      ];
      return responses[Math.floor(Math.random() * responses.length)];
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');

    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = generateResponse(userMessage);
      setMessages(prev => [...prev, { role: 'bot', content: botResponse }]);
      setIsTyping(false);
    }, 500 + Math.random() * 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.chatBox}>
        <div className={styles.header}>
          <div className={styles.avatar}>🤖</div>
          <div className={styles.headerText}>
            <h1>ChatBot</h1>
            <span className={styles.status}>Online</span>
          </div>
        </div>

        <div className={styles.messagesContainer}>
          {messages.map((message, index) => (
            <div
              key={index}
              className={`${styles.message} ${
                message.role === 'user' ? styles.userMessage : styles.botMessage
              }`}
            >
              <div className={styles.messageContent}>
                {message.content}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className={`${styles.message} ${styles.botMessage}`}>
              <div className={styles.messageContent}>
                <div className={styles.typing}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className={styles.inputContainer}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className={styles.input}
          />
          <button onClick={handleSend} className={styles.sendButton}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
