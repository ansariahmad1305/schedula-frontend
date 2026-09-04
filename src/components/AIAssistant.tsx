"use client";

import { useState } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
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
        ? `Hello Dr. ${userName}. I am your Schedula AI assistant. How can I help you manage your schedule, patient records, or availability today?`
        : `Hello ${userName}! I'm your Schedula healthcare assistant. I can help you check appointments, find available doctors, or view prescriptions.`
    }
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    setTimeout(() => {
      let reply = "I can help you with your healthcare schedule, appointments, and general clinic info.";
      const query = userMessage.toLowerCase();

      if (role === "doctor") {
        if (query.includes("schedule") || query.includes("appointment") || query.includes("today")) {
          reply = "Dr. Ansari, you have 4 appointments scheduled for today. Your next consultation is at 9:00 AM with Maya Patel (Follow-up consultation).";
        } else if (query.includes("free") || query.includes("slot") || query.includes("availability")) {
          reply = "You currently have free slots open between 2:00 PM and 4:00 PM today. Would you like me to block or update availability?";
        } else if (query.includes("reschedule")) {
          reply = "Rescheduling requested. Please select the target appointment from your dashboard to confirm slot modification.";
        }
      } else {
        if (query.includes("doctor") || query.includes("available")) {
          reply = "Dr. Anika Rao is available today for General Medicine. Dr. Martin Cole is available for Skin Consultations.";
        } else if (query.includes("appointment") || query.includes("booked")) {
          reply = "You have an upcoming appointment with Dr. Anika Rao at 10:00 AM for an annual wellness visit.";
        } else if (query.includes("prescription") || query.includes("medicine")) {
          reply = "You can view and download your prescriptions directly from your Completed Appointments tab in the dashboard.";
        }
      }

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      setLoading(false);
    }, 1000);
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
        <div className="flex flex-col h-[500px] w-[380px] rounded-2xl border border-[var(--line,#e5e7eb)] bg-white shadow-2xl overflow-hidden">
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
              <div
                key={index}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[var(--brand,#059669)] text-white rounded-br-none"
                      : "bg-white border border-[var(--line,#e5e7eb)] text-[var(--ink,#111827)] shadow-sm rounded-bl-none"
                  }`}
                >
                  {msg.content}
                </div>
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
          <form onSubmit={handleSend} className="border-t border-[var(--line,#e5e7eb)] p-3 bg-white flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about appointments, doctors..."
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