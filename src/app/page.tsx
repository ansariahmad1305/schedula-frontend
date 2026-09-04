"use client";

import { useState } from "react";
import AIAssistant from "../components/AIAssistant";
import PaymentModal from "../components/PaymentModal";
import IntakeFormModal from "../components/IntakeFormModal";
import LiveQueueWidget from "../components/LiveQueueWidget";
import CarePlanPublisher from "../components/CarePlanPublisher";

export default function PatientDashboard() {
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isIntakeOpen, setIsIntakeOpen] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--bg,#f8fafc)] p-6 md:p-10">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-[var(--line,#e5e7eb)] pb-6 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--ink,#111827)] font-serif">Schedula Patient Portal</h1>
            <p className="text-sm text-[var(--muted,#6b7280)] mt-1">Manage your appointments, live queue tokens, and digital health records.</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setIsPaymentOpen(true)}
              className="rounded-xl bg-[var(--brand,#059669)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-opacity-90"
              type="button"
            >
              Book & Pay Consultation ($50)
            </button>
            <button
              onClick={() => setIsIntakeOpen(true)}
              className="rounded-xl border border-[var(--line,#e5e7eb)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ink,#111827)] shadow-sm hover:bg-stone-50"
              type="button"
            >
              Fill Intake Form
            </button>
          </div>
        </div>

        {/* Status Alert */}
        {bookingConfirmed && (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-800 text-sm flex items-center justify-between">
            <span>✓ Appointment confirmed successfully! Your token has been generated.</span>
            <span className="font-bold">Token #5</span>
          </div>
        )}

        {/* Main Grid for Widgets */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <LiveQueueWidget 
            doctorName="Dr. Anika Rao (General Medicine)" 
            currentPatientToken={3} 
            userToken={5} 
          />

          <CarePlanPublisher 
            patientName="Ahmad Ansari"
            onPublish={(plan: { diagnosis: string; instructions: string; followUp: string }) => console.log("Care plan published:", plan)}
          />
        </div>

        {/* Modals */}
        <PaymentModal
          isOpen={isPaymentOpen}
          onClose={() => setIsPaymentOpen(false)}
          onSuccess={() => {
            setBookingConfirmed(true);
            setIsPaymentOpen(false);
            setIsIntakeOpen(true);
          }}
          amount="$50.00"
        />

        <IntakeFormModal
          isOpen={isIntakeOpen}
          onClose={() => setIsIntakeOpen(false)}
          onSubmit={(data: { symptoms: string; duration: string; medications: string; allergies: string }) => {
            console.log("Intake form submitted:", data);
          }}
          specialty="General Medicine"
        />

        {/* Floating AI Assistant */}
        <AIAssistant role="patient" userName="Ahmad" />

      </div>
    </div>
  );
}