"use client";
import { useState, useEffect } from "react";

interface LiveQueueProps {
  doctorName?: string;
  currentPatientToken?: number;
  userToken?: number;
}

export default function LiveQueueWidget({ 
  doctorName = "Dr. Anika Rao", 
  currentPatientToken = 3, 
  userToken = 5 
}: LiveQueueProps) {
  const [tokensAhead, setTokensAhead] = useState(Math.max(0, userToken - currentPatientToken));
  const estimatedWaitMinutes = tokensAhead * 15; // Assuming 15 mins per patient

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate queue movement for realism
      setTokensAhead((prev) => (prev > 0 ? prev - 1 : 0));
    }, 45000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-2xl border border-[var(--line,#e5e7eb)] bg-white p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-[var(--line,#e5e7eb)] pb-3">
        <div>
          <h4 className="font-semibold text-sm text-[var(--ink,#111827)]">Live Clinic Queue</h4>
          <p className="text-xs text-[var(--muted,#6b7280)]">{doctorName}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 border border-emerald-200">
          <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
          Live
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="rounded-xl bg-stone-50 p-3 border border-[var(--line,#e5e7eb)]">
          <p className="text-xs text-[var(--muted,#6b7280)]">Current Serving</p>
          <p className="text-xl font-bold text-[var(--brand,#059669)] mt-1">Token #{currentPatientToken}</p>
        </div>
        <div className="rounded-xl bg-stone-50 p-3 border border-[var(--line,#e5e7eb)]">
          <p className="text-xs text-[var(--muted,#6b7280)]">Est. Wait Time</p>
          <p className="text-xl font-bold text-[var(--ink,#111827)] mt-1">{tokensAhead === 0 ? "It's your turn!" : `${estimatedWaitMinutes} mins`}</p>
        </div>
      </div>

      <div className="rounded-xl bg-blue-50/50 p-3 border border-blue-100 flex items-center justify-between text-xs">
        <span className="text-blue-900 font-medium">Your Token: #{userToken}</span>
        <span className="text-blue-700">{tokensAhead === 0 ? "Please head to the clinic room" : `${tokensAhead} patients ahead of you`}</span>
      </div>
    </div>
  );
}