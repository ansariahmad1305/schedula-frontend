"use client";
import { useState } from "react";

interface IntakeFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any) => void;
  specialty: string;
}

export default function IntakeFormModal({ isOpen, onClose, onSubmit, specialty }: IntakeFormProps) {
  const [symptoms, setSymptoms] = useState("");
  const [duration, setDuration] = useState("");
  const [medications, setMedications] = useState("");
  const [allergies, Allergies] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ symptoms, duration, medications, allergies });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl border border-[var(--line)]">
        <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
          <div>
            <h3 className="text-lg font-semibold text-[var(--ink)]">Patient Intake Form</h3>
            <p className="text-xs text-[var(--muted)]">Specialty: {specialty || "General Consultation"}</p>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-600 font-bold" type="button">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-medium text-[var(--muted)] mb-1">Primary Symptoms / Reason for Visit</label>
            <textarea
              required
              rows={3}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="Describe what you are experiencing..."
              className="w-full rounded-lg border border-[var(--line)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--brand)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--muted)] mb-1">Duration of Symptoms</label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g., 3 days, 1 week"
                className="w-full rounded-lg border border-[var(--line)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--brand)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--muted)] mb-1">Known Allergies</label>
              <input
                type="text"
                value={allergies}
                onChange={(e) => Allergies(e.target.value)}
                placeholder="e.g., Penicillin, None"
                className="w-full rounded-lg border border-[var(--line)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--brand)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--muted)] mb-1">Current Medications (if any)</label>
            <input
              type="text"
              value={medications}
              onChange={(e) => setMedications(e.target.value)}
              placeholder="e.g., Paracetamol, None"
              className="w-full rounded-lg border border-[var(--line)] px-3 py-2 text-sm focus:outline-none focus:border-[var(--brand)]"
            />
          </div>

          <div className="pt-2 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-[var(--line)] py-2.5 text-sm font-semibold text-stone-600 hover:bg-stone-50"
            >
              Skip for now
            </button>
            <button
              type="submit"
              className="flex-1 rounded-xl bg-[var(--brand)] py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-deep)]"
            >
              Submit Intake Form
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}