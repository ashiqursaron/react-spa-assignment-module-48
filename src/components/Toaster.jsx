import React, { useState, useEffect } from "react";
// Assuming index.css is loaded elsewhere, removed local import for single-file mandate
import "../index.css"

const Toaster = ({ message, type, onClose }) => {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    // LOGIC PRESERVED
    const duration = 4000; 
    const interval = 40;
    const decrement = (interval / duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          onClose();
          return 0;
        }
        return prev - decrement;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onClose]);

  // Color mapping based on the desired white background toast with colored border/progress
  const borderColors = {
    success: "border-emerald-600",
    error: "border-rose-600",
    warning: "border-amber-500", 
  };

  const progressColors = {
    success: "bg-emerald-600",
    error: "bg-rose-600",
    warning: "bg-amber-500",
  };

  return (
    <div
      // CRITICAL FIXES:
      // 1. POSITIONING: 'fixed top-8 right-8 z-50' anchors it to the TOP-RIGHT of the viewport.
      // 2. ANIMATION: 'animate-slideIn' applies your custom CSS animation for the slide-in effect.
      // 3. WIDTH: 'w-64' keeps the smaller size.
      className={`fixed top-0 right-0 z-50 text-gray-800 bg-white p-4 rounded-lg 
        shadow-xl w-64 border-l-4 animate-slideIn
        flex justify-between items-center fixed overflow-hidden transition-all duration-300
        ${borderColors[type] || "border-gray-500"}`} // Apply the left border color
    >
      {/* Message Text: Preserved styling */}
      <span className="font-medium text-base pr-4">{message}</span>

      {/* Close Button: Styled to match the desired look (gray/hover black) */}
      <button 
        className="ml-3 p-1 font-extrabold text-gray-500 hover:text-black transition-colors" 
        onClick={onClose}
      >
        ✕
      </button>

      {/* Progress Bar: Absolute at the bottom, using desired color/height/transition */}
      <div
        className={`absolute bottom-0 left-0 h-1
          ${progressColors[type] || "bg-gray-500"}`}
        style={{
          width: `${progress}%`,
          transition: "width 0.04s linear",
        }}
      ></div>
    </div>
  );
};

export default Toaster;