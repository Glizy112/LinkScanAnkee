"use client";

import { createContext, useContext, useState, useCallback, useRef } from "react";

const MascotContext = createContext(null);

export function MascotProvider({ children }) {
  const [expression, setExpression] = useState("idle");
  const [message, setMessage] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const messageTimer = useRef(null);

  const clearMessageTimer = () => {
    if (messageTimer.current) {
      clearTimeout(messageTimer.current);
      messageTimer.current = null;
    }
  };

  const triggerReaction = useCallback((reactionType, customMessage = "") => {
    clearMessageTimer();
    setExpression(reactionType);

    if (customMessage) {
      setMessage(customMessage);
      setShowMessage(true);
      messageTimer.current = setTimeout(() => {
        setShowMessage(false);
      }, 2500);
    }
  }, []);

  const setScoreExpression = useCallback((score) => {
    clearMessageTimer();
    let newExpression = "idle";
    let newMessage = "";

    if (score < 30) {
      newExpression = "happy";
      newMessage = "Looks safe! Great find!";
    } else if (score >= 40 && score <= 60) {
      newExpression = "worried";
      newMessage = "Hmm, be careful with this one...";
    } else if (score > 70) {
      newExpression = "sad";
      newMessage = "Yikes! This looks dangerous!";
    }

    setExpression(newExpression);
    if (newMessage) {
      setMessage(newMessage);
      setShowMessage(true);
      messageTimer.current = setTimeout(() => {
        setShowMessage(false);
      }, 3000);
    }
  }, []);

  const toggleMinimize = useCallback(() => {
    setIsMinimized((prev) => !prev);
  }, []);

  return (
    <MascotContext.Provider
      value={{
        expression,
        message,
        showMessage,
        isMinimized,
        triggerReaction,
        setScoreExpression,
        toggleMinimize,
      }}
    >
      {children}
    </MascotContext.Provider>
  );
}

export function useMascot() {
  const context = useContext(MascotContext);
  if (!context) {
    throw new Error("useMascot must be used within a MascotProvider");
  }
  return context;
}