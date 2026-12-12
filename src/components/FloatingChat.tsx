"use client";

import { useState, type KeyboardEvent } from "react";
import { MessageCircle, X, Send } from "lucide-react";

interface ChatMessage {
  id: number;
  text: string;
  sender: "bot" | "user";
}

export function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      text: "👋 Hi! Welcome to Qodo. Looking for education management software for your preschool, school, or college?",
      sender: "bot",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userText = input;
    const userMsg: ChatMessage = {
      id: messages.length + 1,
      text: userText,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      const responses = {
        services:
          "Qodo provides Admissions, Attendance, Fee Management, Classes & Timetable, Certificates, Student Notes, and Dedicated Mobile Apps for Preschools, Schools, and Colleges. Visit /services to explore our services!",
        about:
          "Qodo is an education management software company built to unify administration, academics, and parent-faculty engagement across preschools, schools, and colleges. Learn more on /about.",
        enquiry:
          "We'd be glad to share how Qodo works for your institution! Visit /contact or call +91 9860507744 / +91 9113882782 to speak with our team.",
        contact:
          "For business enquiries for your institution, reach us at hello@qodo.com or call +91 9860507744 / +91 9113882782 (Mon-Fri, 9 AM-6 PM IST).",
        default:
          "Thanks for reaching out! Explore our services on /services or get in touch on /contact to speak with our team. How else can we assist your institution?",
      };

      let reply = responses.default;
      const lower = userText.toLowerCase();
      if (
        lower.includes("service") ||
        lower.includes("feature") ||
        lower.includes("school") ||
        lower.includes("college") ||
        lower.includes("preschool")
      ) {
        reply = responses.services;
      } else if (lower.includes("about") || lower.includes("company")) {
        reply = responses.about;
      } else if (
        lower.includes("talk") ||
        lower.includes("speak") ||
        lower.includes("connect")
      ) {
        reply = responses.enquiry;
      } else if (
        lower.includes("contact") ||
        lower.includes("phone") ||
        lower.includes("email") ||
        lower.includes("enquir") ||
        lower.includes("quote")
      ) {
        reply = responses.contact;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          text: reply,
          sender: "bot",
        },
      ]);
    }, 500);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      {isOpen ? (
        <div className="w-96 max-w-[calc(100vw-2rem)] h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col animate-fade-in">
          <div className="bg-gradient-to-r from-[#fd1a20] to-[#0066FF] text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-sm">Qodo Support</h3>
                <p className="text-xs text-white/80">
                  Usually replies instantly
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="hover:bg-white/20 p-1 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg text-sm ${
                    msg.sender === "user"
                      ? "bg-[#fd1a20] text-white rounded-br-none"
                      : "bg-white text-gray-900 border border-gray-200 rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 p-4 bg-white rounded-b-2xl">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#fd1a20] text-sm"
              />
              <button
                onClick={handleSend}
                aria-label="Send message"
                className="bg-[#fd1a20] hover:bg-[#E63333] text-white p-2 rounded-lg transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open support chat"
          className="w-14 h-14 bg-gradient-to-r from-[#fd1a20] to-[#0066FF] text-white rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110 flex items-center justify-center animate-bounce"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}
