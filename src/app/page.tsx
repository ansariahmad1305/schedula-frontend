"use client";

import React, { useState } from "react";

// --- Domain Models ---
export type AppointmentStatus =
  | "Pending"
  | "Confirmed"
  | "Upcoming"
  | "Completed"
  | "Cancelled"
  | "Missed";

export type AppointmentType = "In-Clinic Consultation" | "Video Teleconsult" | "Routine Follow-up";

export interface Slot {
  id: string;
  date: string;
  time: string;
  isBooked: boolean;
}

export interface Prescription {
  id: string;
  medicines: { name: string; dosage: string; frequency: string; duration: string }[];
  diagnosis: string;
  notes: string;
  issuedAt: string;
}

export interface Review {
  rating: number;
  comment: string;
  date: string;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorAvatar: string;
  hospital: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  gender: string;
  age: string;
  appointmentType: AppointmentType;
  date: string; // YYYY-MM-DD
  time: string;
  status: AppointmentStatus;
  fees: number;
  bookedAt: string;
  prescription?: Prescription;
  review?: Review;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: "booking" | "reschedule" | "cancel" | "reminder" | "missed" | "completed" | "prescription";
  timestamp: string;
  isRead: boolean;
}

// --- Initial Mock Data ---
const INITIAL_DOCTORS = [
  {
    id: "DOC-101",
    name: "Dr. Rajesh Kumar",
    specialty: "Dermatologist",
    hospital: "Max Healthcare Skin Clinic",
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&auto=format&fit=crop&q=80",
    fees: 800,
    slots: [
      { id: "s-1", date: "2026-09-02", time: "10:00 AM", isBooked: true },
      { id: "s-2", date: "2026-09-02", time: "11:30 AM", isBooked: false },
      { id: "s-3", date: "2026-09-02", time: "02:00 PM", isBooked: true },
      { id: "s-4", date: "2026-09-03", time: "10:00 AM", isBooked: false },
      { id: "s-5", date: "2026-09-03", time: "04:30 PM", isBooked: false },
      { id: "s-6", date: "2026-09-04", time: "11:00 AM", isBooked: false },
    ],
  },
];

const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: "SCH-88401",
    doctorId: "DOC-101",
    doctorName: "Dr. Rajesh Kumar",
    doctorSpecialty: "Dermatologist",
    doctorAvatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&auto=format&fit=crop&q=80",
    hospital: "Max Healthcare Skin Clinic",
    patientName: "Aarav Sharma",
    patientEmail: "aarav@example.com",
    patientPhone: "+91 98111 22334",
    gender: "Male",
    age: "29",
    appointmentType: "In-Clinic Consultation",
    date: "2026-09-02",
    time: "10:00 AM",
    status: "Upcoming",
    fees: 800,
    bookedAt: "30 Aug 2026",
  },
  {
    id: "SCH-88402",
    doctorId: "DOC-101",
    doctorName: "Dr. Rajesh Kumar",
    doctorSpecialty: "Dermatologist",
    doctorAvatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&auto=format&fit=crop&q=80",
    hospital: "Max Healthcare Skin Clinic",
    patientName: "Pooja Verma",
    patientEmail: "pooja@example.com",
    patientPhone: "+91 98222 33445",
    gender: "Female",
    age: "24",
    appointmentType: "Video Teleconsult",
    date: "2026-09-02",
    time: "02:00 PM",
    status: "Pending",
    fees: 800,
    bookedAt: "31 Aug 2026",
  },
  {
    id: "SCH-88390",
    doctorId: "DOC-101",
    doctorName: "Dr. Rajesh Kumar",
    doctorSpecialty: "Dermatologist",
    doctorAvatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&auto=format&fit=crop&q=80",
    hospital: "Max Healthcare Skin Clinic",
    patientName: "Rohan Gupta",
    patientEmail: "rohan@example.com",
    patientPhone: "+91 99887 76655",
    gender: "Male",
    age: "34",
    appointmentType: "Routine Follow-up",
    date: "2026-08-30",
    time: "11:00 AM",
    status: "Completed",
    fees: 800,
    bookedAt: "28 Aug 2026",
    prescription: {
      id: "RX-9901",
      diagnosis: "Contact Dermatitis & Skin Barrier Irritation",
      medicines: [
        { name: "Desonide 0.05% Cream", dosage: "Apply thin layer", frequency: "Twice daily", duration: "7 Days" },
        { name: "Cetirizine 10mg", dosage: "1 Tablet", frequency: "Night after food", duration: "5 Days" },
      ],
      notes: "Avoid direct sun exposure. Use fragrance-free ceramide moisturizer.",
      issuedAt: "30 Aug 2026, 11:45 AM",
    },
    review: {
      rating: 5,
      comment: "Very thorough examination and instant relief after medication.",
      date: "31 Aug 2026",
    },
  },
  {
    id: "SCH-88385",
    doctorId: "DOC-101",
    doctorName: "Dr. Rajesh Kumar",
    doctorSpecialty: "Dermatologist",
    doctorAvatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&auto=format&fit=crop&q=80",
    hospital: "Max Healthcare Skin Clinic",
    patientName: "Kunal Mehra",
    patientEmail: "kunal@example.com",
    patientPhone: "+91 97777 88888",
    gender: "Male",
    age: "42",
    appointmentType: "In-Clinic Consultation",
    date: "2026-08-29",
    time: "04:00 PM",
    status: "Cancelled",
    fees: 800,
    bookedAt: "27 Aug 2026",
  },
];

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    title: "Appointment Rescheduled",
    message: "Your appointment with Dr. Rajesh Kumar is confirmed for 02 Sep 2026, 10:00 AM.",
    type: "reschedule",
    timestamp: "10 mins ago",
    isRead: false,
  },
  {
    id: "notif-2",
    title: "Prescription Available",
    message: "Digital prescription for appointment SCH-88390 has been published.",
    type: "prescription",
    timestamp: "1 day ago",
    isRead: false,
  },
  {
    id: "notif-3",
    title: "Upcoming Consultation Reminder",
    message: "Reminder: Consultation scheduled tomorrow at 10:00 AM.",
    type: "reminder",
    timestamp: "2 days ago",
    isRead: true,
  },
];

export default function Day3AppointmentManager() {
  // Navigation
  const [activePortal, setActivePortal] = useState<"doctor" | "patient">("doctor");
  const [doctorTab, setDoctorTab] = useState<"dashboard" | "calendar" | "appointments">("dashboard");
  const [patientTab, setPatientTab] = useState<"my_appointments" | "book_new">("my_appointments");

  // State Stores
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [doctors, setDoctors] = useState(INITIAL_DOCTORS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [showNotifMenu, setShowNotifMenu] = useState(false);

  // Filters & Search
  const [docFilter, setDocFilter] = useState<"All" | AppointmentStatus>("All");
  const [docSearch, setDocSearch] = useState("");
  const [docDateFilter, setDocDateFilter] = useState("");
  const [patientFilter, setPatientFilter] = useState<"Upcoming" | "Completed" | "Cancelled" | "Missed">("Upcoming");

  // Calendar State
  const [calViewMode, setCalViewMode] = useState<"Day" | "Week" | "Month">("Week");
  const [draggedAppId, setDraggedAppId] = useState<string | null>(null);

  // Modals State
  const [selectedAppForDetails, setSelectedAppForDetails] = useState<Appointment | null>(null);
  const [rescheduleModalApp, setRescheduleModalApp] = useState<Appointment | null>(null);
  const [newRescheduleDate, setNewRescheduleDate] = useState("2026-09-03");
  const [newRescheduleTime, setNewRescheduleTime] = useState("10:00 AM");

  const [prescriptionModalApp, setPrescriptionModalApp] = useState<Appointment | null>(null);
  const [reviewModalApp, setReviewModalApp] = useState<Appointment | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  // Rebooking Modal State
  const [rebookModalApp, setRebookModalApp] = useState<Appointment | null>(null);
  const [rebookDate, setRebookDate] = useState("2026-09-04");
  const [rebookTime, setRebookTime] = useState("11:00 AM");

  // Patient Quick Details Drawer
  const [patientProfileApp, setPatientProfileApp] = useState<Appointment | null>(null);

  // Notification Trigger Helper
  const pushNotification = (title: string, message: string, type: NotificationItem["type"]) => {
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title,
      message,
      type,
      timestamp: "Just now",
      isRead: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  // Status Action Handlers
  const handleStatusChange = (appId: string, nextStatus: AppointmentStatus) => {
    setAppointments((prev) =>
      prev.map((app) => {
        if (app.id === appId) {
          if (nextStatus === "Confirmed") {
            pushNotification("Appointment Confirmed", `Dr. Rajesh Kumar confirmed booking ${app.id} for ${app.date} at ${app.time}.`, "booking");
          } else if (nextStatus === "Cancelled") {
            pushNotification("Appointment Cancelled", `Appointment ${app.id} on ${app.date} has been cancelled.`, "cancel");
          } else if (nextStatus === "Completed") {
            pushNotification("Consultation Completed", `Appointment ${app.id} marked as Completed. Prescription is being generated.`, "completed");
          } else if (nextStatus === "Missed") {
            pushNotification("Appointment Marked Missed", `Patient was marked as no-show for appointment ${app.id}.`, "missed");
          }
          return { ...app, status: nextStatus };
        }
        return app;
      })
    );
    if (selectedAppForDetails?.id === appId) {
      setSelectedAppForDetails((prev) => (prev ? { ...prev, status: nextStatus } : null));
    }
  };

  // Reschedule Logic
  const handleConfirmReschedule = () => {
    if (!rescheduleModalApp) return;

    // Prevent double booking on that slot
    const isConflict = appointments.some(
      (a) =>
        a.id !== rescheduleModalApp.id &&
        a.date === newRescheduleDate &&
        a.time === newRescheduleTime &&
        (a.status === "Confirmed" || a.status === "Upcoming" || a.status === "Pending")
    );

    if (isConflict) {
      alert("Selected slot is already occupied. Please pick another available time.");
      return;
    }

    setAppointments((prev) =>
      prev.map((a) =>
        a.id === rescheduleModalApp.id
          ? { ...a, date: newRescheduleDate, time: newRescheduleTime, status: "Upcoming" }
          : a
      )
    );

    pushNotification(
      "Appointment Rescheduled",
      `Your consultation with ${rescheduleModalApp.doctorName} moved to ${newRescheduleDate} at ${newRescheduleTime}.`,
      "reschedule"
    );

    setRescheduleModalApp(null);
    if (selectedAppForDetails?.id === rescheduleModalApp.id) {
      setSelectedAppForDetails(null);
    }
    alert("Appointment successfully rescheduled and patient notified!");
  };

  // Calendar Drag & Drop Reschedule Handlers
  const handleDragStart = (e: React.DragEvent, appId: string, status: AppointmentStatus) => {
    if (status === "Completed" || status === "Cancelled" || status === "Missed") {
      e.preventDefault();
      return;
    }
    setDraggedAppId(appId);
  };

  const handleDropOnSlot = (targetDate: string, targetTime: string) => {
    if (!draggedAppId) return;
    const targetApp = appointments.find((a) => a.id === draggedAppId);
    if (!targetApp) return;

    // Conflict check
    const isConflict = appointments.some(
      (a) =>
        a.id !== draggedAppId &&
        a.date === targetDate &&
        a.time === targetTime &&
        (a.status === "Confirmed" || a.status === "Upcoming" || a.status === "Pending")
    );

    if (isConflict) {
      alert(`Slot ${targetDate} at ${targetTime} is already booked! Reschedule aborted.`);
      setDraggedAppId(null);
      return;
    }

    setAppointments((prev) =>
      prev.map((a) => (a.id === draggedAppId ? { ...a, date: targetDate, time: targetTime, status: "Upcoming" } : a))
    );

    pushNotification(
      "Rescheduled via Doctor Calendar",
      `Appointment ${draggedAppId} moved to ${targetDate} at ${targetTime}.`,
      "reschedule"
    );

    setDraggedAppId(null);
  };

  // Rebooking Handler
  const handleConfirmRebook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rebookModalApp) return;

    const newBooking: Appointment = {
      id: `SCH-${Math.floor(100000 + Math.random() * 900000)}`,
      doctorId: rebookModalApp.doctorId,
      doctorName: rebookModalApp.doctorName,
      doctorSpecialty: rebookModalApp.doctorSpecialty,
      doctorAvatar: rebookModalApp.doctorAvatar,
      hospital: rebookModalApp.hospital,
      patientName: rebookModalApp.patientName,
      patientEmail: rebookModalApp.patientEmail,
      patientPhone: rebookModalApp.patientPhone,
      gender: rebookModalApp.gender,
      age: rebookModalApp.age,
      appointmentType: "Routine Follow-up",
      date: rebookDate,
      time: rebookTime,
      status: "Upcoming",
      fees: rebookModalApp.fees,
      bookedAt: "Just now",
    };

    setAppointments((prev) => [newBooking, ...prev]);
    pushNotification("Follow-up Booked", `Follow-up appointment booked for ${rebookDate} at ${rebookTime}.`, "booking");
    setRebookModalApp(null);
    alert("Follow-up appointment booked successfully!");
  };

  // Review Submit Handler
  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewModalApp) return;

    const rev: Review = {
      rating: reviewRating,
      comment: reviewComment,
      date: "01 Sep 2026",
    };

    setAppointments((prev) =>
      prev.map((a) => (a.id === reviewModalApp.id ? { ...a, review: rev } : a))
    );
    setReviewModalApp(null);
    setReviewComment("");
    alert("Thank you! Your verified doctor review has been posted.");
  };

  // Doctor upcoming appointments (Only Upcoming/Confirmed/Pending)
  const doctorUpcomingOnly = appointments.filter(
    (a) => a.status === "Upcoming" || a.status === "Confirmed" || a.status === "Pending"
  );

  // Filtered Doctor Appointments List
  const doctorFilteredList = appointments.filter((a) => {
    const matchStatus = docFilter === "All" || a.status === docFilter;
    const matchSearch =
      a.patientName.toLowerCase().includes(docSearch.toLowerCase()) ||
      a.id.toLowerCase().includes(docSearch.toLowerCase()) ||
      a.patientPhone.includes(docSearch);
    const matchDate = !docDateFilter || a.date === docDateFilter;
    return matchStatus && matchSearch && matchDate;
  });

  // Filtered Patient Appointments List
  const patientFilteredList = appointments.filter((a) => {
    if (patientFilter === "Upcoming") return a.status === "Upcoming" || a.status === "Confirmed" || a.status === "Pending";
    return a.status === patientFilter;
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans flex flex-col antialiased">
      {/* 1. Header Bar with Notification Bell & Portal Switch */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-xl shadow-sm">
              ✚
            </div>
            <div>
              <span className="text-lg font-black text-slate-900 tracking-tight">Schedula Health</span>
              <span className="ml-2 text-xs font-bold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
               • Appointment Lifecycle
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Notification Bell with Badge */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifMenu(!showNotifMenu);
                  setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
                }}
                className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition relative"
                title="Appointment Notifications"
              >
                🔔
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Dropdown Drawer */}
              {showNotifMenu && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-200 p-4 z-50 animate-in fade-in zoom-in-95">
                  <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                    <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-700">
                      System Notifications
                    </h4>
                    <button
                      onClick={() => setShowNotifMenu(false)}
                      className="text-xs text-slate-400 hover:text-slate-600 font-bold"
                    >
                      ✕
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 mt-2 space-y-1">
                    {notifications.map((n) => (
                      <div key={n.id} className="py-2.5 px-2 hover:bg-slate-50 rounded-xl transition text-xs">
                        <div className="flex items-center justify-between font-bold text-slate-900 mb-0.5">
                          <span>{n.title}</span>
                          <span className="text-[10px] text-slate-400 font-normal">{n.timestamp}</span>
                        </div>
                        <p className="text-slate-600 text-[11px] leading-relaxed">{n.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Portal Switcher */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => setActivePortal("doctor")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                  activePortal === "doctor"
                    ? "bg-white text-blue-700 shadow-sm border border-slate-200"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                👨‍⚕️ Doctor Portal
              </button>
              <button
                onClick={() => setActivePortal("patient")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                  activePortal === "patient"
                    ? "bg-white text-blue-700 shadow-sm border border-slate-200"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                🧑‍💼 User Portal
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {/* ============================================================== */}
        {/* SECTION 1: DOCTOR PORTAL                                      */}
        {/* ============================================================== */}
        {activePortal === "doctor" && (
          <div className="space-y-6">
            {/* Doctor Navigation Tabs */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={INITIAL_DOCTORS[0].avatar}
                  alt="Doctor"
                  className="w-12 h-12 rounded-xl object-cover border border-blue-200"
                />
                <div>
                  <h2 className="font-extrabold text-slate-900 text-sm sm:text-base">Dr. Rajesh Kumar</h2>
                  <p className="text-xs text-slate-500 font-medium">Dermatology • Max Healthcare Clinic</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setDoctorTab("dashboard")}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
                    doctorTab === "dashboard"
                      ? "bg-blue-600 text-white shadow-xs"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  📊 Dashboard (Upcoming)
                </button>
                <button
                  onClick={() => setDoctorTab("calendar")}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
                    doctorTab === "calendar"
                      ? "bg-blue-600 text-white shadow-xs"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  🗓 Live Calendar (Drag & Drop)
                </button>
                <button
                  onClick={() => setDoctorTab("appointments")}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
                    doctorTab === "appointments"
                      ? "bg-blue-600 text-white shadow-xs"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  📋 All Appointments ({appointments.length})
                </button>
              </div>
            </div>

            {/* 1.1 DOCTOR DASHBOARD (Upcoming only) */}
            {doctorTab === "dashboard" && (
              <div className="space-y-6">
                <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 text-xs text-blue-900 font-semibold flex items-center justify-between">
                  <span>📌 Showing scheduled upcoming patient consultations only.</span>
                  <span className="font-bold bg-blue-200 text-blue-800 px-2.5 py-1 rounded-lg">
                    {doctorUpcomingOnly.length} Active Upcoming
                  </span>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                  <div className="p-5 border-b border-slate-200 flex justify-between items-center">
                    <h3 className="font-extrabold text-slate-900 text-sm">Upcoming Consultations Queue</h3>
                    <button
                      onClick={() => setDoctorTab("calendar")}
                      className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
                    >
                      🗓 Open Interactive Calendar →
                    </button>
                  </div>

                  {doctorUpcomingOnly.length === 0 ? (
                    <div className="p-10 text-center text-xs text-slate-400 font-medium">
                      No upcoming appointments scheduled.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-50 text-slate-500 uppercase font-black text-[10px] tracking-wider border-b border-slate-200">
                          <tr>
                            <th className="py-3.5 px-4">Ref</th>
                            <th className="py-3.5 px-4">Patient</th>
                            <th className="py-3.5 px-4">Schedule</th>
                            <th className="py-3.5 px-4">Consultation Type</th>
                            <th className="py-3.5 px-4">Status</th>
                            <th className="py-3.5 px-4 text-center">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 font-medium">
                          {doctorUpcomingOnly.map((app) => (
                            <tr key={app.id} className="hover:bg-slate-50 transition">
                              <td className="py-3.5 px-4 font-mono font-bold text-blue-600">{app.id}</td>
                              <td className="py-3.5 px-4">
                                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                                  {app.patientName}
                                  <button
                                    onClick={() => setPatientProfileApp(app)}
                                    title="View Patient Details"
                                    className="text-slate-400 hover:text-blue-600 text-sm"
                                  >
                                    👤
                                  </button>
                                </div>
                                <div className="text-[11px] text-slate-400">{app.patientPhone}</div>
                              </td>
                              <td className="py-3.5 px-4 font-semibold text-slate-700">
                                {app.date} • {app.time}
                              </td>
                              <td className="py-3.5 px-4">
                                <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-bold text-[11px]">
                                  {app.appointmentType}
                                </span>
                              </td>
                              <td className="py-3.5 px-4">
                                <span
                                  className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                                    app.status === "Confirmed"
                                      ? "bg-emerald-100 text-emerald-800"
                                      : app.status === "Upcoming"
                                      ? "bg-blue-100 text-blue-800"
                                      : "bg-amber-100 text-amber-800"
                                  }`}
                                >
                                  {app.status}
                                </span>
                              </td>
                              <td className="py-3.5 px-4 text-center">
                                <div className="flex items-center justify-center gap-2">
                                  <button
                                    onClick={() => setSelectedAppForDetails(app)}
                                    className="px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold rounded-lg text-xs transition"
                                  >
                                    View Details
                                  </button>
                                  <button
                                    onClick={() => setDoctorTab("calendar")}
                                    title="Open on Calendar"
                                    className="p-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs"
                                  >
                                    🗓
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 1.2 DOCTOR CALENDAR (Day/Week/Month + Drag & Drop Rescheduling) */}
            {doctorTab === "calendar" && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">Appointment & Availability Calendar</h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Drag & Drop active appointments to available slots to reschedule instantly. Completed/Missed/Cancelled items are read-only.
                    </p>
                  </div>

                  {/* Day / Week / Month Switcher */}
                  <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                    {(["Day", "Week", "Month"] as const).map((view) => (
                      <button
                        key={view}
                        onClick={() => setCalViewMode(view)}
                        className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
                          calViewMode === view ? "bg-white text-blue-700 shadow-xs" : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {view} View
                      </button>
                    ))}
                  </div>
                </div>

                {/* Interactive Calendar Board */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  {["2026-09-02", "2026-09-03", "2026-09-04"].map((dateStr) => {
                    const dayApps = appointments.filter((a) => a.date === dateStr);
                    const availableSlotsForDay = INITIAL_DOCTORS[0].slots.filter((s) => s.date === dateStr);

                    return (
                      <div key={dateStr} className="bg-slate-50 rounded-2xl border border-slate-200 p-4 space-y-3">
                        <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                          <span className="font-extrabold text-xs text-slate-900">{dateStr}</span>
                          <span className="text-[10px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                            {dayApps.length} Bookings
                          </span>
                        </div>

                        {/* Scheduled Appointments Cards (Draggable) */}
                        <div className="space-y-2">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Scheduled Appointments</div>
                          {dayApps.length === 0 ? (
                            <div className="text-[11px] text-slate-400 py-2 italic text-center">No appointments on this date</div>
                          ) : (
                            dayApps.map((app) => {
                              const isDraggable =
                                app.status === "Pending" || app.status === "Confirmed" || app.status === "Upcoming";

                              return (
                                <div
                                  key={app.id}
                                  draggable={isDraggable}
                                  onDragStart={(e) => handleDragStart(e, app.id, app.status)}
                                  onClick={() => setSelectedAppForDetails(app)}
                                  className={`p-3 rounded-xl border text-xs cursor-pointer transition ${
                                    isDraggable
                                      ? "bg-white border-blue-200 shadow-xs hover:border-blue-500 hover:shadow-md cursor-grab active:cursor-grabbing"
                                      : "bg-slate-100 border-slate-200 opacity-60 cursor-not-allowed"
                                  }`}
                                >
                                  <div className="flex justify-between items-center font-bold text-slate-900 mb-1">
                                    <span>{app.patientName}</span>
                                    <span className="text-[10px] font-mono text-blue-600">{app.time}</span>
                                  </div>
                                  <div className="flex justify-between items-center">
                                    <span className="text-[10px] text-slate-500">{app.appointmentType}</span>
                                    <span
                                      className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${
                                        app.status === "Confirmed"
                                          ? "bg-emerald-100 text-emerald-800"
                                          : app.status === "Upcoming"
                                          ? "bg-blue-100 text-blue-800"
                                          : app.status === "Pending"
                                          ? "bg-amber-100 text-amber-800"
                                          : "bg-slate-200 text-slate-700"
                                      }`}
                                    >
                                      {app.status}
                                    </span>
                                  </div>
                                  {isDraggable && (
                                    <div className="text-[9px] text-blue-500 font-semibold mt-1">✣ Drag to reschedule</div>
                                  )}
                                </div>
                              );
                            })
                          )}
                        </div>

                        {/* Drop Target Slots */}
                        <div className="pt-2 border-t border-slate-200 space-y-1.5">
                          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Available Reschedule Drop Zones
                          </div>
                          {availableSlotsForDay.map((slot) => (
                            <div
                              key={slot.id}
                              onDragOver={(e) => e.preventDefault()}
                              onDrop={() => handleDropOnSlot(dateStr, slot.time)}
                              className="p-2 border-2 border-dashed border-slate-300 hover:border-blue-500 hover:bg-blue-50 rounded-xl text-center text-[11px] font-bold text-slate-600 transition"
                            >
                              Drop here for {slot.time}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 1.3 DOCTOR ALL APPOINTMENTS & STATUS FILTERING */}
            {doctorTab === "appointments" && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">Complete Appointments Archive</h3>
                    <p className="text-xs text-slate-500">Filter across complete lifecycle states and search records</p>
                  </div>

                  {/* Search and Date Filter */}
                  <div className="flex flex-wrap gap-2">
                    <input
                      type="text"
                      placeholder="Search patient, phone, ref..."
                      value={docSearch}
                      onChange={(e) => setDocSearch(e.target.value)}
                      className="px-3 py-1.5 text-xs rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="date"
                      value={docDateFilter}
                      onChange={(e) => setDocDateFilter(e.target.value)}
                      className="px-3 py-1.5 text-xs rounded-xl border border-slate-300 outline-none"
                    />
                  </div>
                </div>

                {/* Status Badges Filter Bar */}
                <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
                  {(["All", "Pending", "Confirmed", "Upcoming", "Completed", "Cancelled", "Missed"] as const).map(
                    (st) => (
                      <button
                        key={st}
                        onClick={() => setDocFilter(st)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                          docFilter === st
                            ? "bg-white text-blue-700 shadow-sm border border-slate-200"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        {st}
                      </button>
                    )
                  )}
                </div>

                {/* Appointments Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 uppercase font-black text-[10px] tracking-wider border-b border-slate-200">
                      <tr>
                        <th className="py-3.5 px-4">Ref ID</th>
                        <th className="py-3.5 px-4">Patient Profile</th>
                        <th className="py-3.5 px-4">Schedule</th>
                        <th className="py-3.5 px-4">Consultation Type</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-4 text-center">Action Console</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium">
                      {doctorFilteredList.map((app) => (
                        <tr key={app.id} className="hover:bg-slate-50 transition">
                          <td className="py-4 px-4 font-mono font-black text-blue-600">{app.id}</td>
                          <td className="py-4 px-4">
                            <div className="font-bold text-slate-900">{app.patientName}</div>
                            <div className="text-[11px] text-slate-400">
                              {app.gender}, {app.age}y • {app.patientPhone}
                            </div>
                          </td>
                          <td className="py-4 px-4 font-semibold text-slate-700">
                            {app.date} • {app.time}
                          </td>
                          <td className="py-4 px-4">
                            <span className="px-2 py-0.5 rounded-md bg-slate-100 font-bold text-slate-700 text-[11px]">
                              {app.appointmentType}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                                app.status === "Confirmed"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : app.status === "Upcoming"
                                  ? "bg-blue-100 text-blue-800"
                                  : app.status === "Pending"
                                  ? "bg-amber-100 text-amber-800"
                                  : app.status === "Completed"
                                  ? "bg-purple-100 text-purple-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {app.status}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-center">
                            <button
                              onClick={() => setSelectedAppForDetails(app)}
                              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition shadow-xs"
                            >
                              Manage Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ============================================================== */}
        {/* SECTION 2: USER PORTAL                                        */}
        {/* ============================================================== */}
        {activePortal === "patient" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">My Medical Appointments</h2>
                <p className="text-xs text-slate-500">Track consultation passes, prescriptions, doctor reviews, and rebooking</p>
              </div>

              {/* Patient Category Filter */}
              <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                {(["Upcoming", "Completed", "Cancelled", "Missed"] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setPatientFilter(filter)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition ${
                      patientFilter === filter
                        ? "bg-white text-blue-700 shadow-sm border border-slate-200"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* Patient Appointments Cards */}
            {patientFilteredList.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-xs">
                <div className="text-4xl mb-3">🗓</div>
                <h3 className="text-base font-bold text-slate-800">No {patientFilter} appointments found</h3>
                <p className="text-xs text-slate-500 mt-1">Book an appointment with our specialist to get started.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {patientFilteredList.map((app) => (
                  <div
                    key={app.id}
                    className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between"
                  >
                    <div>
                      {/* Doctor header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3.5">
                          <img
                            src={app.doctorAvatar}
                            alt={app.doctorName}
                            className="w-12 h-12 rounded-2xl object-cover border border-slate-200"
                          />
                          <div>
                            <h3 className="font-extrabold text-slate-900 text-sm">{app.doctorName}</h3>
                            <p className="text-xs text-blue-600 font-semibold">{app.doctorSpecialty}</p>
                            <p className="text-[11px] text-slate-400">{app.hospital}</p>
                          </div>
                        </div>
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                            app.status === "Confirmed"
                              ? "bg-emerald-100 text-emerald-800"
                              : app.status === "Upcoming"
                              ? "bg-blue-100 text-blue-800"
                              : app.status === "Completed"
                              ? "bg-purple-100 text-purple-800"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {app.status}
                        </span>
                      </div>

                      {/* Details Box */}
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2 text-xs mb-4">
                        <div className="flex justify-between">
                          <span className="text-slate-500 font-medium">Schedule:</span>
                          <span className="font-bold text-slate-800">
                            {app.date} at {app.time}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500 font-medium">Consultation Type:</span>
                          <span className="font-semibold text-slate-700">{app.appointmentType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500 font-medium">Prescription Status:</span>
                          <span
                            className={`font-bold ${
                              app.prescription ? "text-emerald-600" : "text-slate-400 italic"
                            }`}
                          >
                            {app.prescription ? "✓ Prescription Available" : "Prescription Not Available"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Toolbar */}
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                      {app.status === "Completed" ? (
                        <>
                          {app.prescription && (
                            <button
                              onClick={() => setPrescriptionModalApp(app)}
                              className="px-3 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold rounded-xl text-xs transition"
                            >
                              📄 View & Download Prescription
                            </button>
                          )}
                          <button
                            onClick={() => setReviewModalApp(app)}
                            className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition"
                          >
                            ⭐ {app.review ? "View Review" : "Review Doctor"}
                          </button>
                          <button
                            onClick={() => {
                              setRebookModalApp(app);
                            }}
                            className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition"
                          >
                            🔄 Rebook Appointment
                          </button>
                        </>
                      ) : app.status === "Upcoming" || app.status === "Confirmed" ? (
                        <>
                          <button
                            onClick={() => setRescheduleModalApp(app)}
                            className="px-3 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold rounded-xl text-xs transition"
                          >
                            🗓 Reschedule
                          </button>
                          <button
                            onClick={() => handleStatusChange(app.id, "Cancelled")}
                            className="px-3 py-2 bg-red-50 text-red-700 hover:bg-red-100 font-bold rounded-xl text-xs transition"
                          >
                            ✕ Cancel Booking
                          </button>
                        </>
                      ) : (
                        <span className="text-xs text-slate-400 py-1 italic">Read-only archived appointment</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* ============================================================== */}
      {/* MODAL 1: DOCTOR APPOINTMENT DETAILS & LIFECYCLE ACTIONS        */}
      {/* ============================================================== */}
      {selectedAppForDetails && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6 animate-in zoom-in-95">
            <div className="flex justify-between items-start pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Appointment Ref</span>
                <h3 className="text-lg font-black text-slate-900">{selectedAppForDetails.id}</h3>
              </div>
              <button
                onClick={() => setSelectedAppForDetails(null)}
                className="text-slate-400 hover:text-slate-700 font-bold text-sm"
              >
                ✕
              </button>
            </div>

            {/* Patient Meta Details */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Patient:</span>
                <span className="font-bold text-slate-900">
                  {selectedAppForDetails.patientName} ({selectedAppForDetails.gender}, {selectedAppForDetails.age}y)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Contact:</span>
                <span className="font-semibold text-slate-700">{selectedAppForDetails.patientPhone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Current Status:</span>
                <span className="font-black text-blue-600 uppercase">{selectedAppForDetails.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Schedule:</span>
                <span className="font-bold text-slate-900">
                  {selectedAppForDetails.date} at {selectedAppForDetails.time}
                </span>
              </div>
            </div>

            {/* Dynamic Lifecycle Actions as per Requirement */}
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3">Allowed Actions</h4>

              {selectedAppForDetails.status === "Pending" && (
                <div className="flex gap-3">
                  <button
                    onClick={() => handleStatusChange(selectedAppForDetails.id, "Confirmed")}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs transition"
                  >
                    ✓ Confirm Booking
                  </button>
                  <button
                    onClick={() => handleStatusChange(selectedAppForDetails.id, "Cancelled")}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-xl text-xs transition"
                  >
                    ✕ Decline Booking
                  </button>
                </div>
              )}

              {(selectedAppForDetails.status === "Confirmed" || selectedAppForDetails.status === "Upcoming") && (
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <button
                      onClick={() => setRescheduleModalApp(selectedAppForDetails)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs transition"
                    >
                      🗓 Reschedule Slot
                    </button>
                    <button
                      onClick={() => handleStatusChange(selectedAppForDetails.id, "Cancelled")}
                      className="flex-1 bg-red-50 text-red-700 hover:bg-red-100 font-bold py-2.5 rounded-xl text-xs transition border border-red-200"
                    >
                      Cancel Appointment
                    </button>
                  </div>
                  <div className="flex gap-3 pt-2 border-t border-slate-100">
                    <button
                      onClick={() => handleStatusChange(selectedAppForDetails.id, "Completed")}
                      className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2.5 rounded-xl text-xs transition"
                    >
                      ✓ Mark as Completed
                    </button>
                    <button
                      onClick={() => handleStatusChange(selectedAppForDetails.id, "Missed")}
                      className="flex-1 bg-slate-700 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl text-xs transition"
                    >
                      Mark as Missed (No-Show)
                    </button>
                  </div>
                </div>
              )}

              {selectedAppForDetails.status === "Completed" && (
                <div className="p-4 bg-purple-50 rounded-2xl border border-purple-200 text-xs text-purple-900">
                  ✓ This consultation is marked as Completed. Prescriptions and patient review are archived.
                </div>
              )}

              {(selectedAppForDetails.status === "Cancelled" || selectedAppForDetails.status === "Missed") && (
                <div className="p-4 bg-slate-100 rounded-2xl text-xs text-slate-500 font-medium">
                  🔒 This record is Read-Only ({selectedAppForDetails.status}). No status modifications permitted.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODAL 2: RESCHEDULE MODAL                                      */}
      {/* ============================================================== */}
      {rescheduleModalApp && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-md w-full p-6 sm:p-8 shadow-2xl space-y-4 animate-in zoom-in-95">
            <h3 className="text-base font-black text-slate-900">Reschedule Consultation</h3>
            <p className="text-xs text-slate-500">Pick a new date and time. The patient will be notified automatically.</p>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">New Date</label>
                <input
                  type="date"
                  value={newRescheduleDate}
                  onChange={(e) => setNewRescheduleDate(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">New Time Slot</label>
                <input
                  type="text"
                  value={newRescheduleTime}
                  onChange={(e) => setNewRescheduleTime(e.target.value)}
                  placeholder="e.g. 11:30 AM"
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={handleConfirmReschedule}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs transition"
              >
                Confirm Reschedule
              </button>
              <button
                onClick={() => setRescheduleModalApp(null)}
                className="px-4 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs hover:bg-slate-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODAL 3: PRESCRIPTION VIEW & DOWNLOAD                          */}
      {/* ============================================================== */}
      {prescriptionModalApp && prescriptionModalApp.prescription && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-5 animate-in zoom-in-95">
            <div className="flex justify-between items-start pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-black uppercase text-blue-600 tracking-wider">
                  Digital Prescription ({prescriptionModalApp.prescription.id})
                </span>
                <h3 className="text-base font-black text-slate-900">{prescriptionModalApp.doctorName}</h3>
                <p className="text-xs text-slate-400">{prescriptionModalApp.hospital}</p>
              </div>
              <button
                onClick={() => setPrescriptionModalApp(null)}
                className="text-slate-400 hover:text-slate-700 font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 text-xs">
              <div>
                <span className="text-slate-500 font-medium">Diagnosis:</span>
                <p className="font-bold text-slate-900 mt-0.5">{prescriptionModalApp.prescription.diagnosis}</p>
              </div>

              <div>
                <span className="text-slate-500 font-medium">Prescribed Medications:</span>
                <div className="space-y-1.5 mt-1">
                  {prescriptionModalApp.prescription.medicines.map((m, idx) => (
                    <div key={idx} className="p-2 bg-white rounded-xl border border-slate-200 flex justify-between">
                      <span className="font-bold text-slate-900">{m.name}</span>
                      <span className="text-slate-500">
                        {m.dosage} • {m.frequency} ({m.duration})
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-slate-500 font-medium">Doctor's Advice:</span>
                <p className="text-slate-700 mt-0.5">{prescriptionModalApp.prescription.notes}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => window.print()}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs transition"
              >
                📥 Download Prescription PDF
              </button>
              <button
                onClick={() => setPrescriptionModalApp(null)}
                className="px-4 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs hover:bg-slate-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODAL 4: REVIEW DOCTOR                                         */}
      {/* ============================================================== */}
      {reviewModalApp && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-md w-full p-6 sm:p-8 shadow-2xl space-y-4 animate-in zoom-in-95">
            <h3 className="text-base font-black text-slate-900">Doctor Consultation Feedback</h3>
            <p className="text-xs text-slate-500">Rate and review your experience with {reviewModalApp.doctorName}.</p>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Star Rating</label>
                <select
                  value={reviewRating}
                  onChange={(e) => setReviewRating(Number(e.target.value))}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300"
                >
                  <option value={5}>★★★★★ (5/5) - Excellent Care</option>
                  <option value={4}>★★★★☆ (4/5) - Very Good</option>
                  <option value={3}>★★★☆☆ (3/5) - Average</option>
                  <option value={2}>★★☆☆☆ (2/5) - Below Average</option>
                  <option value={1}>★☆☆☆☆ (1/5) - Poor</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Feedback / Review</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Share details about the consultation..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 outline-none"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs transition"
                >
                  Submit Verified Review
                </button>
                <button
                  type="button"
                  onClick={() => setReviewModalApp(null)}
                  className="px-4 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs hover:bg-slate-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODAL 5: REBOOK APPOINTMENT                                    */}
      {/* ============================================================== */}
      {rebookModalApp && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-md w-full p-6 sm:p-8 shadow-2xl space-y-4 animate-in zoom-in-95">
            <h3 className="text-base font-black text-slate-900">Rebook Follow-up Appointment</h3>
            <p className="text-xs text-slate-500">Scheduling follow-up consultation with {rebookModalApp.doctorName}.</p>

            <form onSubmit={handleConfirmRebook} className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Follow-up Date</label>
                <input
                  type="date"
                  required
                  value={rebookDate}
                  onChange={(e) => setRebookDate(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Time Slot</label>
                <input
                  type="text"
                  required
                  value={rebookTime}
                  onChange={(e) => setRebookTime(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300"
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs transition"
                >
                  Confirm Follow-up Booking
                </button>
                <button
                  type="button"
                  onClick={() => setRebookModalApp(null)}
                  className="px-4 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-xl text-xs hover:bg-slate-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODAL 6: PATIENT PROFILE QUICK VIEW                            */}
      {/* ============================================================== */}
      {patientProfileApp && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-sm w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="font-extrabold text-slate-900 text-sm">👤 Patient Medical Record</h3>
              <button
                onClick={() => setPatientProfileApp(null)}
                className="text-slate-400 hover:text-slate-700 font-bold text-xs"
              >
                ✕
              </button>
            </div>
            <div className="space-y-2 text-xs text-slate-700">
              <p>
                <strong>Full Name:</strong> {patientProfileApp.patientName}
              </p>
              <p>
                <strong>Demographics:</strong> {patientProfileApp.gender}, {patientProfileApp.age} years old
              </p>
              <p>
                <strong>Phone Contact:</strong> {patientProfileApp.patientPhone}
              </p>
              <p>
                <strong>Email:</strong> {patientProfileApp.patientEmail}
              </p>
              <p>
                <strong>Consultation Type:</strong> {patientProfileApp.appointmentType}
              </p>
            </div>
            <button
              onClick={() => setPatientProfileApp(null)}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2 rounded-xl text-xs transition"
            >
              Close Record
            </button>
          </div>
        </div>
      )}
    </div>
  );
}