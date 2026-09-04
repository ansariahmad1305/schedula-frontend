"use client";

import { useState } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
  suggestions?: string[];
}

interface AIAssistantProps {
  role?: "patient" | "doctor";
  userName?: string;
}

export default function AIAssistant({ role = "patient", userName = "User" }: AIAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: role === "doctor"
        ? `Hello Dr. ${userName}. I am your Schedula AI assistant. How can I help you manage your schedule or patient queues today?`
        : `Hello ${userName}! I'm your Schedula healthcare assistant. How can I help you with your appointments or prescriptions today?`,
      suggestions: role === "doctor" 
        ? ["View today's schedule", "Check free slots", "Patient queue status"]
        : ["Find available doctors", "My upcoming appointments", "View prescriptions"]
    }
  ]);

  const handleSend = (textToSend?: string) => {
    const queryText = textToSend || input;
    if (!queryText.trim() || loading) return;

    const userMessage = queryText.trim();
    if (!textToSend) setInput("");
    
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    setTimeout(() => {
      let reply = "I can help you with your healthcare schedule, appointments, and general clinic info.";
      let nextSuggestions: string[] = [];
      const query = userMessage.toLowerCase();

      if (role === "doctor") {
        if (query.includes("schedule") || query.includes("appointment") || query.includes("today")) {
          reply = "Dr. Ansari, you have 4 appointments scheduled for today. Your next consultation is at 9:00 AM with Maya Patel.";
          nextSuggestions = ["Block afternoon slots", "View patient records", "Check emergency alerts"];
        } else if (query.includes("free") || query.includes("slot") || query.includes("availability")) {
          reply = "You currently have free slots open between 2:00 PM and 4:00 PM today.";
          nextSuggestions = ["Update availability", "View daily summary"];
        } else {
          reply = "I have noted your request regarding clinic operations.";
          nextSuggestions = ["View today's schedule", "Check free slots"];
        }
      } else {
        if (query.includes("doctor") || query.includes("available")) {
          reply = "Dr. Anika Rao is available today for General Medicine. Dr. Martin Cole is available for Skin Consultations.";
          nextSuggestions = ["Book appointment with Dr. Rao", "View consultation fees"];
        } else if (query.includes("appointment") || query.includes("booked")) {
          reply = "You have an upcoming appointment with Dr. Anika Rao at 10:00 AM.";
          nextSuggestions = ["Reschedule visit", "View prescription"];
        } else {
          reply = "I am here to assist with your medical appointments and health queries.";
          nextSuggestions = ["Find available doctors", "My upcoming appointments"];
        }
      }

      setMessages((prev) => [...prev, { role: "assistant", content: reply, suggestions: nextSuggestions }]);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 rounded-full bg-[var(--brand,#059669)] px-5 py-3 text-white shadow-lg transition-transform hover:scale-105"
          type="button"
        >
          <span className="grid size-6 place-items-center rounded-full bg-white/20 text-xs font-bold">AI</span>
          <span className="font-semibold text-sm">Schedula Assistant</span>
        </button>
      ) : (
        <div className="flex flex-col h-[520px] w-[380px] rounded-2xl border border-[var(--line,#e5e7eb)] bg-white shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--line,#e5e7eb)] bg-stone-50 px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="grid size-8 place-items-center rounded-lg bg-[var(--brand,#059669)] text-white font-serif text-sm">AI</div>
              <div>
                <p className="text-sm font-semibold capitalize">{role} Assistant</p>
                <p className="text-xs text-[var(--muted,#6b7280)]">Context-aware Schedula AI</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 text-stone-500 hover:bg-stone-200 text-sm font-bold"
              type="button"
            >
              ✕
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-stone-50/50">
            {messages.map((msg, index) => (
              <div key={index} className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[var(--brand,#059669)] text-white rounded-br-none"
                      : "bg-white border border-[var(--line,#e5e7eb)] text-[var(--ink,#111827)] shadow-sm rounded-bl-none"
                  }`}
                >
                  {msg.content}
                </div>
                {/* Contextual Suggested Questions */}
                {msg.suggestions && msg.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2 max-w-[90%]">
                    {msg.suggestions.map((suggestion, sIdx) => (
                      <button
                        key={sIdx}
                        onClick={() => handleSend(suggestion)}
                        className="text-xs bg-emerald-50 text-[var(--brand,#059669)] border border-emerald-200 rounded-full px-2.5 py-1 hover:bg-emerald-100 transition-colors"
                        type="button"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-[var(--line,#e5e7eb)] rounded-xl px-4 py-2 text-xs text-stone-500 animate-pulse">
                  Thinking...
                </div>
              </div>
            )}
          </div>

          {/* Input Footer */}
          <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="border-t border-[var(--line,#e5e7eb)] p-3 bg-white flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about appointments, schedule..."
              className="flex-1 rounded-lg border border-[var(--line,#e5e7eb)] px-3 py-2 text-sm focus:border-[var(--brand,#059669)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-[var(--brand,#059669)] px-4 py-2 text-sm font-semibold text-white hover:bg-opacity-90 disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}