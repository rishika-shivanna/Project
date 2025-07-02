import React, { useState, useEffect } from "react";
import MessageSound from "/audio/Whatsapp_Message.mp3";
const Whatsapp = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [showBotMessage, setShowBotMessage] = useState(false);
  const date = new Date();

  useEffect(() => {
    let timer;
    if (isOpen) {
      setShowBotMessage(false);
      timer = setTimeout(() => {
        setShowBotMessage(true);
        const audio = new Audio(MessageSound);
        audio.play();
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [isOpen]);

  const sendMessage = () => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage) return;

    const phoneNumber = "919313407899";
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
    setMessage("");
    setIsOpen(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      sendMessage();
      e.preventDefault();
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-10 right-10 z-10 bg-transparent p-0 border-none"
      >
        <img
          src="/whatsapp.png"
          alt="WhatsApp"
          className="w-20 h-20 transition-transform hover:scale-110 cursor-pointer rounded-full"
        />
      </button>

      {isOpen && (
        <div className="fixed bottom-32 right-10 w-[300px] bg-white rounded-lg shadow-xl z-50 border border-green-500 overflow-hidden">
          <div className="bg-green-600 text-white px-4 py-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <img src="/whatsapp-icon.png" alt="Logo" className="w-8 h-8" />
              <span className="font-semibold">Neuva Life Science</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white text-lg font-bold"
            >
              ×
            </button>
          </div>

          <div className="bg-[#ece5dd] px-4 py-2 h-40 text-sm relative">
            {showBotMessage && (
              <div className="bg-white inline-block px-3 py-2 rounded-xl shadow text-gray-800">
                How can I help you ?
                <div className="text-[10px] text-right text-gray-500 mt-1">
                  {date.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="bg-[#f0f0f0] px-3 py-2 flex items-center">
            <input
              type="text"
              placeholder="Write your message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyPress}
              className="flex-1 px-3 py-2 rounded-full text-sm outline-none"
            />
            <button onClick={sendMessage} className="ml-2">
              <svg
                className="w-5 h-5 text-gray-700"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M2 21l21-9L2 3v7l15 2-15 2v7z" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Whatsapp;
