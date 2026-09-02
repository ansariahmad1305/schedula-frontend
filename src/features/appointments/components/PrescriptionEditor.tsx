// src/features/appointments/components/PrescriptionEditor.tsx
"use client";

import { useState } from "react";
import { Prescription } from "@/types/appointment";

interface PrescriptionEditorProps {
  appointmentId: string;
  initialPrescription?: Prescription;
  onSave: (prescription: Prescription) => void;
}

export function PrescriptionEditor({ appointmentId, initialPrescription, onSave }: PrescriptionEditorProps) {
  const [diagnosis, setDiagnosis] = useState(initialPrescription?.diagnosis || "");
  const [instructions, setInstructions] = useState(initialPrescription?.instructions || "");
  const [medicines, setMedicines] = useState(
    initialPrescription?.medicines || [{ name: "", dosage: "", duration: "" }]
  );

  const handleAddMedicine = () => {
    setMedicines([...medicines, { name: "", dosage: "", duration: "" }]);
  };

  const handleMedicineChange = (index: number, field: string, value: string) => {
    const updated = [...medicines];
    updated[index] = { ...updated[index], [field]: value };
    setMedicines(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prescription: Prescription = {
      id: initialPrescription?.id || `prescription-${Date.now()}`,
      appointmentId,
      diagnosis,
      medicines,
      instructions,
      createdAt: new Date().toISOString(),
    };
    onSave(prescription);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-white rounded-lg shadow border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900">Manage Prescription</h3>
      
      <div>
        <label className="block text-sm font-medium text-gray-700">Diagnosis</label>
        <input
          type="text"
          value={diagnosis}
          onChange={(e) => setDiagnosis(e.target.value)}
          required
          className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          placeholder="e.g. Acute Bronchitis"
        />
      </div>

      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-medium text-gray-700">Medicines</label>
          <button
            type="button"
            onClick={handleAddMedicine}
            className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded font-medium hover:bg-indigo-100"
          >
            + Add Medicine
          </button>
        </div>
        {medicines.map((med, index) => (
          <div key={index} className="grid grid-cols-3 gap-2 mb-2">
            <input
              type="text"
              placeholder="Medicine Name"
              value={med.name}
              onChange={(e) => handleMedicineChange(index, "name", e.target.value)}
              required
              className="rounded-md border border-gray-300 p-2 text-sm"
            />
            <input
              type="text"
              placeholder="Dosage (e.g. 1-0-1)"
              value={med.dosage}
              onChange={(e) => handleMedicineChange(index, "dosage", e.target.value)}
              required
              className="rounded-md border border-gray-300 p-2 text-sm"
            />
            <input
              type="text"
              placeholder="Duration (e.g. 5 days)"
              value={med.duration}
              onChange={(e) => handleMedicineChange(index, "duration", e.target.value)}
              required
              className="rounded-md border border-gray-300 p-2 text-sm"
            />
          </div>
        ))}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Instructions / Notes</label>
        <textarea
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          rows={3}
          className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          placeholder="e.g. Avoid cold water, take after meals"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition"
      >
        Save Prescription
      </button>
    </form>
  );
}