"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Building2, MapPin, Calendar, Smartphone, ExternalLink, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type Message = {
  id: string;
  sender: "bot" | "user";
  text?: string;
  component?: React.ReactNode;
};

function WhatsAppIcon({ size = 14, className = "" }: { size?: number, className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 175.216 175.552"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
    >
      <path d="M87.882 14.14c-40.598 0-73.604 33.006-73.604 73.604 0 12.968 3.372 25.602 9.783 36.76l-10.396 37.953 38.874-10.196c10.76 5.858 22.898 8.944 35.343 8.944 40.598 0 73.604-33.006 73.604-73.604 0-19.662-7.654-38.148-21.56-52.054-13.906-13.906-32.392-21.407-52.044-21.407zm0 134.76c-11.294 0-22.36-3.036-31.998-8.774l-2.296-1.362-23.806 6.244 6.352-23.21-1.496-2.38c-6.312-10.034-9.646-21.626-9.646-33.564 0-33.71 27.432-61.142 61.142-61.142 16.336 0 31.688 6.362 43.232 17.906 11.544 11.544 17.898 26.896 17.898 43.236-.052 33.762-27.484 61.046-61.382 61.046zm33.52-45.756c-1.84-.92-10.876-5.366-12.564-5.978-1.688-.612-2.916-.92-4.144.92-1.228 1.84-4.756 5.978-5.832 7.206-1.076 1.228-2.152 1.38-3.992.46-1.84-.92-7.768-2.862-14.79-9.128-5.468-4.876-9.156-10.902-10.232-12.742-1.076-1.84-.114-2.836.808-3.752.828-.828 1.84-2.152 2.76-3.228.92-1.076 1.228-1.84 1.84-3.068.612-1.228.306-2.304-.154-3.228-.46-.92-4.144-9.986-5.68-13.678-1.496-3.588-3.016-3.1-4.144-3.16-1.076-.052-2.304-.064-3.532-.064-1.228 0-3.228.46-4.916 2.304-1.688 1.84-6.444 6.3-6.444 15.364 0 9.064 6.6 17.82 7.52 19.048.92 1.228 12.98 19.816 31.456 27.8 4.394 1.898 7.824 3.032 10.498 3.88 4.412 1.404 8.428 1.206 11.604.732 3.54-.528 10.876-4.448 12.412-8.744 1.536-4.296 1.536-7.98 1.076-8.744-.46-.768-1.688-1.228-3.528-2.148z" />
    </svg>
  );
}

export default function Concierge() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Namaste! Welcome to Trishabh Group. I am Trishabh Bot, your personal real estate advisor. How may I assist you with our luxury residences today?",
    },
  ]);
  const [showOptions, setShowOptions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, showOptions]);

  const handleOptionClick = (optionText: string, actionId: string) => {
    // Hide options immediately
    setShowOptions(false);
    
    // Add user message
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), sender: "user", text: optionText },
    ]);

    // Bot response simulation
    setTimeout(() => {
      let botResponse: Message = { id: (Date.now() + 1).toString(), sender: "bot" };

      switch (actionId) {
        case "projects":
          botResponse.text = "Here are quick links to our latest developments:";
          botResponse.component = (
            <div className="flex flex-col gap-2 mt-2">
              <Link href="/projects/current" className="text-xs flex items-center justify-between p-2 rounded bg-white/5 border border-white/10 hover:bg-[#E86F16]/20 transition-colors">
                <span>Current Projects</span> <ExternalLink size={12} />
              </Link>
              <Link href="/projects/upcoming" className="text-xs flex items-center justify-between p-2 rounded bg-white/5 border border-white/10 hover:bg-[#E86F16]/20 transition-colors">
                <span>Upcoming Projects</span> <ExternalLink size={12} />
              </Link>
            </div>
          );
          break;
        case "visit":
          botResponse.text = "Excellent. You can schedule a private site visit by contacting us.";
          botResponse.component = (
            <Link href="/contact" className="mt-2 inline-flex items-center gap-2 bg-[#E86F16] text-white text-[10px] uppercase tracking-wider px-4 py-2 rounded-full hover:bg-[#D4610F] transition-colors">
              <Calendar size={12} /> Book Now
            </Link>
          );
          break;
        case "whatsapp":
          botResponse.text = "Connecting you to our Sales Team on WhatsApp...";
          setTimeout(() => {
            window.open("https://wa.me/919920387722?text=Hello,%20I%20am%20interested%20in%20Trishabh%20Group%20projects.", "_blank");
          }, 1000);
          break;
        case "call":
          botResponse.text = "Calling our sales team at +91 99203 87722...";
          setTimeout(() => {
            window.open("tel:+919920387722", "_self");
          }, 800);
          break;
        case "redevelopment":
          botResponse.text = "We are pioneers in redevelopment. Visit our dedicated page to learn more.";
          botResponse.component = (
            <Link href="/redevelopment" className="mt-2 inline-flex items-center gap-2 bg-[#E86F16] text-white text-[10px] uppercase tracking-wider px-4 py-2 rounded-full hover:bg-[#D4610F] transition-colors">
              <Building2 size={12} /> Redevelopment Inquiry
            </Link>
          );
          break;
      }

      setMessages((prev) => [...prev, botResponse]);
      
      // Show options again after response
      setTimeout(() => setShowOptions(true), 1000);
    }, 600);
  };

  return (
    <>
      {/* Concierge / Trishabh Bot Toggle Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200, damping: 20 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#161616] hover:bg-[#222222] border border-white/20 shadow-[0_10px_35px_rgba(0,0,0,0.4)] flex items-center justify-center p-2.5 hover:scale-110 active:scale-95 transition-all duration-300 group ${isOpen ? "pointer-events-none opacity-0 scale-75" : ""}`}
        aria-label="Open Trishabh Bot"
      >
        <div className="relative w-full h-full flex items-center justify-center">
          <Image
            src="/images/trishabh-emblem.png"
            alt="Trishabh Group"
            width={34}
            height={34}
            className="object-contain group-hover:scale-110 transition-transform duration-300"
            priority
          />
        </div>
        
        {/* Pulsing Status Dot */}
        <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-[#E86F16] border-2 border-[#161616] rounded-full animate-pulse" />

        {/* Hover Tooltip */}
        <span
          className="absolute right-[calc(100%+12px)] whitespace-nowrap bg-[#161616] text-white px-3.5 py-1.5 rounded-full text-xs font-medium opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-300 shadow-xl border border-white/10"
          style={{ fontFamily: "var(--font-josefin)" }}
        >
          Trishabh Bot
        </span>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95, transition: { duration: 0.2 } }}
            className="fixed bottom-6 right-6 z-50 w-[calc(100vw-3rem)] sm:w-[380px] h-[500px] max-h-[calc(100vh-6rem)] bg-[#1A1A1A] rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-white/10"
          >
            {/* Header */}
            <div className="bg-[#111111] p-4 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center p-1.5 shadow-sm">
                  <Image
                    src="/images/trishabh-emblem.png"
                    alt="Trishabh Bot"
                    width={26}
                    height={26}
                    className="object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-white text-sm font-semibold tracking-wide" style={{ fontFamily: "var(--font-cinzel)" }}>
                    Trishabh Bot
                  </h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-white/60 text-[10px] uppercase tracking-wider font-medium" style={{ fontFamily: "var(--font-josefin)" }}>
                      Online · Luxury Advisor
                    </span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-colors"
                aria-label="Close Trishabh Bot"
              >
                <X size={16} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex flex-col max-w-[85%] ${msg.sender === "user" ? "self-end items-end" : "self-start items-start"}`}>
                  <div 
                    className={`p-3.5 rounded-2xl text-sm leading-relaxed ${
                      msg.sender === "user" 
                        ? "bg-[#E86F16] text-white rounded-tr-sm" 
                        : "bg-[#222222] text-white/90 rounded-tl-sm border border-white/5"
                    }`}
                    style={{ fontFamily: "var(--font-josefin)" }}
                  >
                    {msg.text}
                    {msg.component}
                  </div>
                  <span className="text-[9px] text-white/30 mt-1.5 uppercase tracking-wider px-1">
                    {msg.sender === "bot" ? "Trishabh Bot" : "You"}
                  </span>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Options Area */}
            <div className="p-4 bg-[#161616] border-t border-white/5">
              <AnimatePresence mode="wait">
                {showOptions ? (
                  <motion.div
                    key="options"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-2"
                  >
                    <button onClick={() => handleOptionClick("View Current Projects", "projects")} className="text-left w-full p-3 rounded-xl bg-[#222222] hover:bg-[#2A2A2A] border border-white/5 text-white/80 text-xs transition-colors flex items-center gap-3">
                      <Building2 size={14} className="text-[#E86F16]" /> View Current Projects
                    </button>
                    <button onClick={() => handleOptionClick("Schedule a Site Visit", "visit")} className="text-left w-full p-3 rounded-xl bg-[#222222] hover:bg-[#2A2A2A] border border-white/5 text-white/80 text-xs transition-colors flex items-center gap-3">
                      <Calendar size={14} className="text-[#E86F16]" /> Schedule a Site Visit
                    </button>
                    <button onClick={() => handleOptionClick("Speak to Sales (WhatsApp)", "whatsapp")} className="text-left w-full p-3 rounded-xl bg-[#222222] hover:bg-[#2A2A2A] border border-white/5 text-white/80 text-xs transition-colors flex items-center gap-3">
                      <Smartphone size={14} className="text-[#E86F16]" /> Speak to Sales (WhatsApp)
                    </button>
                    <button onClick={() => handleOptionClick("Call Sales Team", "call")} className="text-left w-full p-3 rounded-xl bg-[#222222] hover:bg-[#2A2A2A] border border-white/5 text-white/80 text-xs transition-colors flex items-center gap-3">
                      <Phone size={14} className="text-[#E86F16]" /> Call Sales Team
                    </button>
                    <button onClick={() => handleOptionClick("Redevelopment Inquiry", "redevelopment")} className="text-left w-full p-3 rounded-xl bg-[#222222] hover:bg-[#2A2A2A] border border-white/5 text-white/80 text-xs transition-colors flex items-center gap-3">
                      <MapPin size={14} className="text-[#E86F16]" /> Redevelopment Inquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="typing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-[172px] flex items-center justify-center text-white/40 text-xs italic"
                  >
                    <span className="flex gap-1">
                      <motion.span animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0 }}>.</motion.span>
                      <motion.span animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}>.</motion.span>
                      <motion.span animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}>.</motion.span>
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
