import React, { createContext, useState, useCallback } from "react";

export const MessageContext = createContext(null);

export const MessageProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);

  const sendMessage = useCallback((from, to, text) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), from, to, text, date: new Date().toISOString() },
    ]);
  }, []);

  const value = { messages, sendMessage };

  return (
    <MessageContext.Provider value={value}>
      {children}
    </MessageContext.Provider>
  );
};
