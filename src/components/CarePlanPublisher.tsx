"use client";
import { useState } from "react";

interface CarePlanProps {
  patientName?: string;
  onPublish: (plan: { diagnosis: string; instructions: string; followUp: string }) => void;
}

export default function CarePlanPublisher({ patientName = "Maya Patel", onPublish }: CarePlanProps) {
  const [diagnosis, setDiagnosis] = useState("");
  const [instructions, setInstructions] = useState("");
  const [followUp, setFollowUp] = useState("");
  const [published, setPublished] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPublish({ diagnosis, instructions, followUp });
    setPublished(true);
    setTimeout(() => setPublished(false), 3000);
  };

  return (
    <div className="rounded-2xl border border-[var(--line,#e5e7eb)] bg-white p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-[var(--line,#e5e7eb)] pb-3">
        <div>
          <h4 className="font-semibold text-sm text-[var(--ink,#111827)]">Consultation & Care-Plan</h4>
          <p className="text-xs text-[var(--muted,#6b7280)]">Patient: {patientName}</p>
        </div>
        <span className="rounded-md bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-600">Active Session</span>
      </div>

      {published ? (
        <div className="rounded-xl bg-emerald-50 p-4 text-center text-emerald-800 text-sm font-medium border border-emerald-200">
          ✓ Care-plan published and shared with patient successfully!
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-[var(--muted,#6b7280)] mb-1">Clinical Diagnosis</label>
            <input
              type="text"
              required
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              placeholder="e.g., Acute Viral Pharyngitis"
              className="w-full rounded-lg border border-[var(--line,#e5e7eb)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--brand,#059669)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--muted,#6b7280)] mb-1">Care Plan & Instructions</label>
            <textarea
              required
              rows={3}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="Write dietary guidelines, rest advice, and notes..."
              className="w-full rounded-lg border border-[var(--line,#e5e7eb)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--brand,#059669)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--muted,#6b7280)] mb-1">Follow-up Schedule</label>
            <input
              type="text"
              value={followUp}
              onChange={(e) => setFollowUp(e.target.value)}
              placeholder="e.g., After 5 days if symptoms persist"
              className="w-full rounded-lg border border-[var(--line,#e5e7eb)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--brand,#059669)]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[var(--brand,#059669)] py-2.5 text-sm font-semibold text-white hover:bg-opacity-90"
          >
            Publish Care-Plan & Complete Session
          </button>
        </form>
      )}
    </div>
  );
}