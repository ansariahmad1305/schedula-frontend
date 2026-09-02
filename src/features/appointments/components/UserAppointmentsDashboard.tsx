// src/features/appointments/components/UserAppointmentsDashboard.tsx
"use client";

import { useState } from "react";
import { Appointment, Prescription } from "@/types/appointment";

interface UserAppointmentsProps {
  appointments: Appointment[];
  onRebook: (appointment: Appointment) => void;
  onReview: (appointmentId: string) => void;
}

export function UserAppointmentsDashboard({ appointments, onRebook, onReview }: UserAppointmentsProps) {
  const [activeTab, setActiveTab] = useState<"upcoming" | "completed" | "cancelled">("upcoming");
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);

  const filteredAppointments = appointments.filter((app) => app.status === activeTab);

  const handleDownloadPDF = (_prescription: Prescription) => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        {(["upcoming", "completed", "cancelled"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`capitalize py-2 px-4 font-medium text-sm border-b-2 ${
              activeTab === tab
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-4">
        {filteredAppointments.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No {activeTab} appointments found.</p>
        ) : (
          filteredAppointments.map((app) => (
            <div key={app.id} className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center">
              <div>
                <h4 className="font-semibold text-gray-900">{app.doctorName}</h4>
                <p className="text-sm text-gray-600">{app.specialty} • {app.date} at {app.time}</p>
                <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 capitalize">
                  {app.status}
                </span>
              </div>

              {/* Actions for Completed Appointments */}
              {app.status === "completed" && (
                <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
                  {app.prescription && (
                    <>
                      <button
                        onClick={() => setSelectedPrescription(app.prescription || null)}
                        className="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded font-medium hover:bg-blue-100"
                      >
                        View Prescription
                      </button>
                      <button
                        onClick={() => app.prescription && handleDownloadPDF(app.prescription)}
                        className="text-xs bg-gray-50 text-gray-700 px-3 py-1.5 rounded font-medium border border-gray-200 hover:bg-gray-100"
                      >
                        Download PDF
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => onReview(app.id)}
                    className="text-xs bg-yellow-50 text-yellow-700 px-3 py-1.5 rounded font-medium hover:bg-yellow-100"
                  >
                    Review
                  </button>
                  <button
                    onClick={() => onRebook(app)}
                    className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded font-medium hover:bg-indigo-700"
                  >
                    Rebook
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Prescription View Modal */}
      {selectedPrescription && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full space-y-4 shadow-xl">
            <h3 className="text-lg font-bold">Prescription Details</h3>
            <p><strong>Diagnosis:</strong> {selectedPrescription.diagnosis}</p>
            <div>
              <strong>Medicines:</strong>
              <ul className="list-disc pl-5 text-sm">
                {selectedPrescription.medicines.map((m, i) => (
                  <li key={i}>{m.name} - {m.dosage} ({m.duration})</li>
                ))}
              </ul>
            </div>
            <p><strong>Instructions:</strong> {selectedPrescription.instructions}</p>
            <button
              onClick={() => setSelectedPrescription(null)}
              className="w-full bg-gray-800 text-white py-2 rounded text-sm hover:bg-gray-900"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}