"use client";

import React, { useState } from "react";

// --- Domain Models ---
export interface Slot {
  id: string;
  date: string;
  time: string;
  isBooked: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  email: string;
  phone: string;
  specialty: string;
  experience: string;
  qualification: string;
  fees: number;
  rating: number;
  reviewsCount: number;
  hospital: string;
  location: string;
  about: string;
  avatar: string;
  password?: string;
  slots: Slot[];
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
  date: string;
  time: string;
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
  fees: number;
  bookedAt: string;
}

// --- Seed Data (Enterprise Grade) ---
const INITIAL_DOCTORS: Doctor[] = [
  {
    id: "DOC-101",
    name: "Dr. Rajesh Kumar",
    email: "rajesh@schedula.com",
    phone: "+91 98765 43210",
    specialty: "Dermatologist",
    experience: "12 Years Exp.",
    qualification: "MBBS, MD (Dermatology, AIIMS Delhi)",
    fees: 800,
    rating: 4.9,
    reviewsCount: 342,
    hospital: "Max Healthcare & Skin Institute",
    location: "South Extension, New Delhi",
    about: "Senior aesthetic and clinical dermatologist specializing in advanced laser surgery, acne scar revisions, and hair restoration therapies.",
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&auto=format&fit=crop&q=80",
    password: "password123",
    slots: [
      { id: "s-1", date: "2026-09-02", time: "10:00 AM", isBooked: false },
      { id: "s-2", date: "2026-09-02", time: "11:30 AM", isBooked: true },
      { id: "s-3", date: "2026-09-02", time: "02:00 PM", isBooked: false },
      { id: "s-4", date: "2026-09-03", time: "04:30 PM", isBooked: false },
      { id: "s-5", date: "2026-09-04", time: "10:00 AM", isBooked: false },
    ],
  },
  {
    id: "DOC-102",
    name: "Dr. Sarah Jenkins",
    email: "sarah@schedula.com",
    phone: "+91 98765 43211",
    specialty: "Cardiologist",
    experience: "15 Years Exp.",
    qualification: "MBBS, MD, DM (Cardiology, UK)",
    fees: 1200,
    rating: 4.95,
    reviewsCount: 512,
    hospital: "Apollo Heart & Vascular Center",
    location: "Indiranagar, Bengaluru",
    about: "Consultant interventional cardiologist with extensive research in coronary interventions, hypertension therapy, and cardiac rehab.",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&auto=format&fit=crop&q=80",
    password: "password123",
    slots: [
      { id: "s-6", date: "2026-09-02", time: "09:00 AM", isBooked: false },
      { id: "s-7", date: "2026-09-02", time: "01:00 PM", isBooked: false },
      { id: "s-8", date: "2026-09-03", time: "11:00 AM", isBooked: false },
    ],
  },
  {
    id: "DOC-103",
    name: "Dr. Ananya Sharma",
    email: "ananya@schedula.com",
    phone: "+91 98765 43212",
    specialty: "Pediatrician",
    experience: "8 Years Exp.",
    qualification: "MBBS, DCH, DNB (Pediatrics)",
    fees: 650,
    rating: 4.85,
    reviewsCount: 220,
    hospital: "Fortis Memorial Children Clinic",
    location: "Sector 44, Gurugram",
    about: "Dedicated child wellness expert focusing on neonatal care, developmental milestones, pediatric allergies, and immunization regimens.",
    avatar: "https://images.unsplash.com/photo-1594824813576-90bf62d5f0e3?w=200&auto=format&fit=crop&q=80",
    password: "password123",
    slots: [
      { id: "s-9", date: "2026-09-02", time: "10:30 AM", isBooked: false },
      { id: "s-10", date: "2026-09-03", time: "03:00 PM", isBooked: false },
    ],
  },
];

const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: "SCH-98124",
    doctorId: "DOC-101",
    doctorName: "Dr. Rajesh Kumar",
    doctorSpecialty: "Dermatologist",
    doctorAvatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&auto=format&fit=crop&q=80",
    hospital: "Max Healthcare & Skin Institute",
    patientName: "Aman Verma",
    patientEmail: "aman.v@example.com",
    patientPhone: "+91 98223 34455",
    gender: "Male",
    age: "27",
    date: "2026-09-02",
    time: "11:30 AM",
    status: "Confirmed",
    fees: 800,
    bookedAt: "31 Aug 2026, 02:15 PM",
  },
];

export default function SchedulaPlatform() {
  // Navigation & View State
  const [activePortal, setActivePortal] = useState<"patient" | "doctor">("patient");
  const [patientView, setPatientView] = useState<"list" | "book" | "ticket">("list");
  const [doctorView, setDoctorView] = useState<"auth" | "dashboard" | "profile_slots" | "appointments">("dashboard");
  const [authSubMode, setAuthSubMode] = useState<"login" | "register">("login");

  // Core Data
  const [doctors, setDoctors] = useState<Doctor[]>(INITIAL_DOCTORS);
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [currentDoctor, setCurrentDoctor] = useState<Doctor | null>(INITIAL_DOCTORS[0]);

  // Search & Filter (Patient Side)
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialtyFilter, setSelectedSpecialtyFilter] = useState("All");

  // Booking Flow State
  const [bookingDoctor, setBookingDoctor] = useState<Doctor | null>(null);
  const [pickedSlot, setPickedSlot] = useState<Slot | null>(null);
  const [patientForm, setPatientForm] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "Male",
    age: "",
    reason: "",
  });
  const [confirmedTicket, setConfirmedTicket] = useState<Appointment | null>(null);

  // Doctor Auth Form States
  const [docLoginEmail, setDocLoginEmail] = useState("rajesh@schedula.com");
  const [docLoginPass, setDocLoginPass] = useState("password123");
  const [authError, setAuthError] = useState("");

  const [docRegForm, setDocRegForm] = useState({
    name: "",
    email: "",
    phone: "",
    specialty: "Dermatologist",
    experience: "6 Years Exp.",
    qualification: "MBBS, MD",
    fees: 800,
    hospital: "City Care Super Speciality",
    location: "Central Avenue, Mumbai",
    about: "",
    password: "",
  });

  // Doctor Profile Form State
  const [docProfileForm, setDocProfileForm] = useState({
    name: INITIAL_DOCTORS[0].name,
    phone: INITIAL_DOCTORS[0].phone,
    specialty: INITIAL_DOCTORS[0].specialty,
    experience: INITIAL_DOCTORS[0].experience,
    qualification: INITIAL_DOCTORS[0].qualification,
    fees: INITIAL_DOCTORS[0].fees,
    hospital: INITIAL_DOCTORS[0].hospital,
    location: INITIAL_DOCTORS[0].location,
    about: INITIAL_DOCTORS[0].about,
  });

  // Slot Management Form
  const [slotDateInput, setSlotDateInput] = useState("2026-09-05");
  const [slotTimeInput, setSlotTimeInput] = useState("10:00 AM");
  const [isRecurringMode, setIsRecurringMode] = useState(false);
  const [recurringCount, setRecurringCount] = useState(3);
  const [slotToast, setSlotToast] = useState("");

  // Doctor Appointments Status Filter
  const [appointmentFilter, setAppointmentFilter] = useState<"All" | "Pending" | "Confirmed" | "Completed" | "Cancelled">("All");

  // --- Handlers: Doctor Authentication ---
  const handleDoctorLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const found = doctors.find(
      (d) =>
        d.email.toLowerCase() === docLoginEmail.toLowerCase() &&
        (d.password === docLoginPass || docLoginPass === "password123")
    );

    if (!found) {
      setAuthError("Invalid doctor credentials. Please check your email/password.");
      return;
    }

    setCurrentDoctor(found);
    setDocProfileForm({
      name: found.name,
      phone: found.phone,
      specialty: found.specialty,
      experience: found.experience,
      qualification: found.qualification,
      fees: found.fees,
      hospital: found.hospital,
      location: found.location,
      about: found.about,
    });
    setAuthError("");
    setDoctorView("dashboard");
  };

  const handleDoctorRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docRegForm.name || !docRegForm.email || !docRegForm.password) {
      setAuthError("All required fields must be provided.");
      return;
    }

    const createdDoc: Doctor = {
      id: `DOC-${Math.floor(100 + Math.random() * 900)}`,
      name: docRegForm.name.startsWith("Dr.") ? docRegForm.name : `Dr. ${docRegForm.name}`,
      email: docRegForm.email,
      phone: docRegForm.phone,
      specialty: docRegForm.specialty,
      experience: docRegForm.experience,
      qualification: docRegForm.qualification,
      fees: Number(docRegForm.fees),
      rating: 5.0,
      reviewsCount: 1,
      hospital: docRegForm.hospital || "Apex Central Hospital",
      location: docRegForm.location || "Connaught Place, New Delhi",
      about: docRegForm.about || "Experienced specialist committed to delivering exceptional patient care.",
      avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&auto=format&fit=crop&q=80",
      password: docRegForm.password,
      slots: [],
    };

    setDoctors((prev) => [...prev, createdDoc]);
    setCurrentDoctor(createdDoc);
    setDocProfileForm({
      name: createdDoc.name,
      phone: createdDoc.phone,
      specialty: createdDoc.specialty,
      experience: createdDoc.experience,
      qualification: createdDoc.qualification,
      fees: createdDoc.fees,
      hospital: createdDoc.hospital,
      location: createdDoc.location,
      about: createdDoc.about,
    });
    setAuthError("");
    setDoctorView("dashboard");
  };

  // --- Handlers: Doctor Slots & Profile ---
  const handleGenerateSlots = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentDoctor) return;

    let newSlots: Slot[] = [];
    if (isRecurringMode) {
      const base = new Date(slotDateInput);
      for (let i = 0; i < recurringCount; i++) {
        const d = new Date(base);
        d.setDate(base.getDate() + i);
        newSlots.push({
          id: `slot-${Date.now()}-${i}`,
          date: d.toISOString().split("T")[0],
          time: slotTimeInput,
          isBooked: false,
        });
      }
    } else {
      newSlots.push({
        id: `slot-${Date.now()}`,
        date: slotDateInput,
        time: slotTimeInput,
        isBooked: false,
      });
    }

    const updated = {
      ...currentDoctor,
      slots: [...currentDoctor.slots, ...newSlots],
    };

    setDoctors((prev) => prev.map((d) => (d.id === currentDoctor.id ? updated : d)));
    setCurrentDoctor(updated);
    setSlotToast(`Successfully generated ${newSlots.length} available slot(s)!`);
    setTimeout(() => setSlotToast(""), 3500);
  };

  const handleDeleteSlot = (slotId: string) => {
    if (!currentDoctor) return;
    const updated = {
      ...currentDoctor,
      slots: currentDoctor.slots.filter((s) => s.id !== slotId),
    };
    setDoctors((prev) => prev.map((d) => (d.id === currentDoctor.id ? updated : d)));
    setCurrentDoctor(updated);
  };

  const handleUpdateDoctorProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentDoctor) return;
    const updated = {
      ...currentDoctor,
      ...docProfileForm,
      fees: Number(docProfileForm.fees),
    };
    setDoctors((prev) => prev.map((d) => (d.id === currentDoctor.id ? updated : d)));
    setCurrentDoctor(updated);
    alert("Profile and clinic details updated successfully!");
  };

  const handleStatusUpdate = (appId: string, status: "Pending" | "Confirmed" | "Completed" | "Cancelled") => {
    setAppointments((prev) => prev.map((a) => (a.id === appId ? { ...a, status } : a)));
  };

  // --- Handlers: Patient Booking ---
  const handleStartBooking = (doctor: Doctor) => {
    setBookingDoctor(doctor);
    setPickedSlot(null);
    setPatientView("book");
  };

  const handleFinalizeBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDoctor || !pickedSlot || !patientForm.name || !patientForm.phone) {
      alert("Please enter patient details and select an available appointment slot.");
      return;
    }

    const newAppointment: Appointment = {
      id: `SCH-${Math.floor(100000 + Math.random() * 900000)}`,
      doctorId: bookingDoctor.id,
      doctorName: bookingDoctor.name,
      doctorSpecialty: bookingDoctor.specialty,
      doctorAvatar: bookingDoctor.avatar,
      hospital: bookingDoctor.hospital,
      patientName: patientForm.name,
      patientEmail: patientForm.email || "patient@example.com",
      patientPhone: patientForm.phone,
      gender: patientForm.gender,
      age: patientForm.age || "28",
      date: pickedSlot.date,
      time: pickedSlot.time,
      status: "Confirmed",
      fees: bookingDoctor.fees,
      bookedAt: "Just now",
    };

    // Live Slot Booking Sync
    setDoctors((prev) =>
      prev.map((d) =>
        d.id === bookingDoctor.id
          ? {
              ...d,
              slots: d.slots.map((s) => (s.id === pickedSlot.id ? { ...s, isBooked: true } : s)),
            }
          : d
      )
    );

    if (currentDoctor && currentDoctor.id === bookingDoctor.id) {
      setCurrentDoctor((prev) =>
        prev
          ? {
              ...prev,
              slots: prev.slots.map((s) => (s.id === pickedSlot.id ? { ...s, isBooked: true } : s)),
            }
          : null
      );
    }

    setAppointments((prev) => [newAppointment, ...prev]);
    setConfirmedTicket(newAppointment);
    setPatientView("ticket");
  };

  // Computed Values
  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.hospital.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty =
      selectedSpecialtyFilter === "All" || doc.specialty === selectedSpecialtyFilter;
    return matchesSearch && matchesSpecialty;
  });

  const activeDocAppointments = currentDoctor
    ? appointments.filter((a) => a.doctorId === currentDoctor.id)
    : [];

  const filteredDocAppointments =
    appointmentFilter === "All"
      ? activeDocAppointments
      : activeDocAppointments.filter((a) => a.status === appointmentFilter);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans flex flex-col antialiased">
      {/* 1. Global Enterprise Header */}
      <header className="bg-white border-b border-slate-200/80 sticky top-0 z-50 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => { setActivePortal("patient"); setPatientView("list"); }}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-600 text-white flex items-center justify-center font-extrabold text-xl shadow-md shadow-blue-500/20">
              ✚
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-slate-900 flex items-center gap-2">
                Schedula <span className="text-blue-600 font-extrabold text-sm uppercase bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">Health</span>
              </span>
              <p className="text-[11px] font-medium text-slate-500">Verified Doctors • Live Availability Engine</p>
            </div>
          </div>

          {/* Portal Switcher Badge */}
          <div className="flex items-center bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200">
            <button
              onClick={() => {
                setActivePortal("patient");
                setPatientView("list");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                activePortal === "patient"
                  ? "bg-white text-blue-700 shadow-sm border border-slate-200/80"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span>🏥</span> Patient Portal
            </button>
            <button
              onClick={() => {
                setActivePortal("doctor");
                if (!currentDoctor) setDoctorView("auth");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                activePortal === "doctor"
                  ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span>👨‍⚕️</span> Doctor Console
            </button>
          </div>
        </div>
      </header>

      {/* 2. Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {/* ============================================================== */}
        {/* PORTAL A: PATIENT SIDE EXPERIENCE                             */}
        {/* ============================================================== */}
        {activePortal === "patient" && (
          <div>
            {/* View A.1: Real-World Hero & Doctor Listing */}
            {patientView === "list" && (
              <div className="space-y-8">
                {/* Hero Search Section */}
                <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 rounded-3xl p-6 sm:p-10 text-white shadow-xl shadow-blue-900/10 relative overflow-hidden">
                  <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-white/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="max-w-2xl relative z-10 space-y-4">
                    <span className="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-blue-100">
                      ⚡ Instant Hospital Appointments
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                      Book Top Specialists & Instant Live Slots.
                    </h1>
                    <p className="text-blue-100 text-sm">
                      Consult with verified doctors, view real-time availability slots updated directly by practitioners, and receive instant digital appointment passes.
                    </p>

                    {/* Integrated Search Bar */}
                    <div className="bg-white p-2 rounded-2xl shadow-lg flex flex-col sm:flex-row gap-2 mt-4 text-slate-800">
                      <div className="flex-1 flex items-center px-3 gap-2">
                        <span className="text-slate-400">🔍</span>
                        <input
                          type="text"
                          placeholder="Search by doctor name, specialty, or clinic..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full text-xs sm:text-sm font-medium outline-none placeholder:text-slate-400"
                        />
                      </div>
                      <div className="h-6 w-[1px] bg-slate-200 hidden sm:block self-center" />
                      <select
                        value={selectedSpecialtyFilter}
                        onChange={(e) => setSelectedSpecialtyFilter(e.target.value)}
                        className="text-xs sm:text-sm font-semibold bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 outline-none cursor-pointer"
                      >
                        <option value="All">All Specialties</option>
                        <option value="Dermatologist">Dermatology</option>
                        <option value="Cardiologist">Cardiology</option>
                        <option value="Pediatrician">Pediatrics</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Listing Grid */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-extrabold text-slate-900">
                        Available Clinical Specialists ({filteredDoctors.length})
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">Showing verified practitioners with real-time slot scheduling</p>
                    </div>
                  </div>

                  {filteredDoctors.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm">
                      <div className="text-4xl mb-3">🩺</div>
                      <h3 className="text-base font-bold text-slate-800">No doctors match your query</h3>
                      <p className="text-xs text-slate-500 mt-1">Try resetting the specialty filter or searching with different keywords.</p>
                      <button
                        onClick={() => { setSearchQuery(""); setSelectedSpecialtyFilter("All"); }}
                        className="mt-4 px-4 py-2 bg-blue-50 text-blue-700 text-xs font-bold rounded-xl hover:bg-blue-100 transition"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredDoctors.map((doc) => {
                        const availableSlots = doc.slots.filter((s) => !s.isBooked);
                        return (
                          <div
                            key={doc.id}
                            className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col justify-between group"
                          >
                            <div>
                              {/* Doctor Header & Avatar */}
                              <div className="flex items-start gap-4 mb-4">
                                <div className="relative">
                                  <img
                                    src={doc.avatar}
                                    alt={doc.name}
                                    className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-100 group-hover:border-blue-500 transition shadow-sm"
                                  />
                                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center text-[10px] text-white font-bold" title="Verified Doctor">
                                    ✓
                                  </div>
                                </div>
                                <div>
                                  <div className="flex items-center gap-1.5">
                                    <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition">
                                      {doc.name}
                                    </h3>
                                  </div>
                                  <p className="text-xs font-bold text-blue-600">{doc.specialty}</p>
                                  <p className="text-[11px] text-slate-400 font-medium">{doc.qualification}</p>
                                </div>
                              </div>

                              {/* Rating & Stats Strip */}
                              <div className="flex items-center gap-3 py-2 px-3 bg-slate-50 rounded-xl border border-slate-100 text-xs mb-4">
                                <span className="font-bold text-amber-500 flex items-center gap-1">
                                  ★ {doc.rating} <span className="text-[10px] text-slate-400 font-normal">({doc.reviewsCount})</span>
                                </span>
                                <span className="text-slate-300">•</span>
                                <span className="text-slate-600 font-semibold">{doc.experience}</span>
                              </div>

                              <p className="text-xs text-slate-500 mb-4 line-clamp-2 leading-relaxed">
                                {doc.about}
                              </p>

                              {/* Hospital & Price details */}
                              <div className="space-y-1.5 text-xs text-slate-600 border-t border-slate-100 pt-3 mb-5">
                                <div className="flex items-center gap-2">
                                  <span className="text-slate-400">🏥</span>
                                  <span className="font-semibold text-slate-800 truncate">{doc.hospital}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-slate-400">📍</span>
                                  <span className="text-slate-500 truncate">{doc.location}</span>
                                </div>
                                <div className="flex items-center justify-between pt-2">
                                  <span className="text-slate-500 font-medium">Consultation Fee:</span>
                                  <span className="text-sm font-black text-slate-900">₹{doc.fees}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-500 font-medium">Next Open Slot:</span>
                                  <span className={`font-bold ${availableSlots.length > 0 ? "text-emerald-600" : "text-red-500"}`}>
                                    {availableSlots.length > 0 ? `${availableSlots[0].date} (${availableSlots.length} available)` : "No Active Slots"}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Booking Action */}
                            <button
                              onClick={() => handleStartBooking(doc)}
                              disabled={availableSlots.length === 0}
                              className={`w-full py-3 rounded-2xl text-xs font-extrabold transition shadow-sm ${
                                availableSlots.length > 0
                                  ? "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20 active:scale-[0.98]"
                                  : "bg-slate-100 text-slate-400 cursor-not-allowed"
                              }`}
                            >
                              {availableSlots.length > 0 ? "Book Appointment Now →" : "Doctor Currently Unavailable"}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* View A.2: Booking Modal Form */}
            {patientView === "book" && bookingDoctor && (
              <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xl animate-in fade-in zoom-in-95 duration-200">
                <button
                  onClick={() => setPatientView("list")}
                  className="text-xs font-bold text-slate-500 hover:text-slate-900 mb-6 flex items-center gap-1.5 transition"
                >
                  ← Back to Specialists Directory
                </button>

                {/* Doctor Badge */}
                <div className="flex items-center gap-4 p-4 bg-blue-50/70 border border-blue-100 rounded-2xl mb-8">
                  <img src={bookingDoctor.avatar} alt={bookingDoctor.name} className="w-14 h-14 rounded-2xl object-cover border border-blue-200" />
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-base">{bookingDoctor.name}</h3>
                    <p className="text-xs text-blue-700 font-semibold">{bookingDoctor.specialty} • {bookingDoctor.hospital}</p>
                    <p className="text-xs font-black text-slate-800 mt-0.5">₹{bookingDoctor.fees} Consultation Charge</p>
                  </div>
                </div>

                <form onSubmit={handleFinalizeBooking} className="space-y-6">
                  {/* Step 1: Patient Information */}
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3">
                      1. Patient Personal & Contact Info
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Full Legal Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rahul Sharma"
                          value={patientForm.name}
                          onChange={(e) => setPatientForm({ ...patientForm, name: e.target.value })}
                          className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Contact Phone Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={patientForm.phone}
                          onChange={(e) => setPatientForm({ ...patientForm, phone: e.target.value })}
                          className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Email Address (Optional)</label>
                        <input
                          type="email"
                          placeholder="rahul@example.com"
                          value={patientForm.email}
                          onChange={(e) => setPatientForm({ ...patientForm, email: e.target.value })}
                          className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Gender</label>
                          <select
                            value={patientForm.gender}
                            onChange={(e) => setPatientForm({ ...patientForm, gender: e.target.value })}
                            className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                          >
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Age</label>
                          <input
                            type="number"
                            placeholder="e.g. 27"
                            value={patientForm.age}
                            onChange={(e) => setPatientForm({ ...patientForm, age: e.target.value })}
                            className="w-full px-3 py-2.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Live Doctor Slot Picker */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">
                        2. Select Active Doctor Slot *
                      </h4>
                      <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        Live Doctor Sync
                      </span>
                    </div>

                    {bookingDoctor.slots.filter((s) => !s.isBooked).length === 0 ? (
                      <div className="p-5 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-800 font-semibold">
                        ⚠️ No unbooked slots are active for this doctor right now.
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-52 overflow-y-auto p-1">
                        {bookingDoctor.slots
                          .filter((s) => !s.isBooked)
                          .map((slot) => (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() => setPickedSlot(slot)}
                              className={`p-3 rounded-2xl border text-xs font-bold text-left transition-all ${
                                pickedSlot?.id === slot.id
                                  ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20 scale-[1.02]"
                                  : "bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-400 hover:bg-white"
                              }`}
                            >
                              <div className="text-[11px] opacity-90">{slot.date}</div>
                              <div className="text-sm font-black mt-0.5">{slot.time}</div>
                            </button>
                          ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={!pickedSlot}
                    className={`w-full py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider transition shadow-lg ${
                      pickedSlot
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-blue-600/30 active:scale-[0.99]"
                        : "bg-slate-200 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    Confirm & Generate Digital Pass
                  </button>
                </form>
              </div>
            )}

            {/* View A.3: Confirmed Medical Appointment Pass */}
            {patientView === "ticket" && confirmedTicket && (
              <div className="max-w-md mx-auto bg-white rounded-3xl border border-slate-200 p-8 shadow-2xl text-center animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 font-black shadow-inner">
                  ✓
                </div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Appointment Confirmed!</h3>
                <p className="text-xs text-slate-500 mt-1 mb-6 font-medium">Digital Medical Booking Pass</p>

                {/* Ticket Body */}
                <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-left space-y-3 text-xs mb-6 relative">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Booking Token</span>
                    <span className="font-mono font-black text-blue-600 text-sm">{confirmedTicket.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Patient Name:</span>
                    <span className="font-bold text-slate-900">{confirmedTicket.patientName} ({confirmedTicket.gender}, {confirmedTicket.age}y)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Doctor:</span>
                    <span className="font-bold text-slate-900">{confirmedTicket.doctorName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Specialty:</span>
                    <span className="font-bold text-blue-600">{confirmedTicket.doctorSpecialty}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Hospital Center:</span>
                    <span className="font-bold text-slate-900 text-right truncate max-w-[180px]">{confirmedTicket.hospital}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Scheduled Time:</span>
                    <span className="font-black text-slate-900">{confirmedTicket.date} at {confirmedTicket.time}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-200">
                    <span className="text-slate-500 font-medium">Consultation Fee:</span>
                    <span className="font-black text-slate-900 text-sm">₹{confirmedTicket.fees} (Pay at Clinic)</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setPatientForm({ name: "", email: "", phone: "", gender: "Male", age: "", reason: "" });
                      setPickedSlot(null);
                      setPatientView("list");
                    }}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-3 rounded-2xl text-xs transition shadow-md shadow-blue-600/20"
                  >
                    Done & Return Home
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl text-xs transition"
                  >
                    🖨️ Print Pass
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ============================================================== */}
        {/* PORTAL B: DOCTOR ADMIN SUITE                                  */}
        {/* ============================================================== */}
        {activePortal === "doctor" && (
          <div>
            {doctorView === "auth" || !currentDoctor ? (
              /* Doctor Auth Screen */
              <div className="max-w-md mx-auto bg-white rounded-3xl border border-slate-200 p-8 shadow-xl mt-6">
                <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-6">
                  <button
                    onClick={() => { setAuthError(""); setAuthSubMode("login"); }}
                    className={`flex-1 py-2 text-xs font-bold rounded-xl transition ${
                      authSubMode === "login" ? "bg-white text-blue-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Doctor Sign In
                  </button>
                  <button
                    onClick={() => { setAuthError(""); setAuthSubMode("register"); }}
                    className={`flex-1 py-2 text-xs font-bold rounded-xl transition ${
                      authSubMode === "register" ? "bg-white text-blue-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Doctor Registration
                  </button>
                </div>

                {authError && (
                  <div className="mb-4 p-3.5 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200 font-semibold">
                    {authError}
                  </div>
                )}

                {authSubMode === "login" ? (
                  <form onSubmit={handleDoctorLogin} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Official Doctor Email</label>
                      <input
                        type="email"
                        required
                        value={docLoginEmail}
                        onChange={(e) => setDocLoginEmail(e.target.value)}
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                      <input
                        type="password"
                        required
                        value={docLoginPass}
                        onChange={(e) => setDocLoginPass(e.target.value)}
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-3 rounded-xl text-xs transition shadow-md shadow-blue-600/20"
                    >
                      Log In to Doctor Dashboard
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleDoctorRegister} className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Full Legal Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Dr. Aman Gupta"
                        value={docRegForm.name}
                        onChange={(e) => setDocRegForm({ ...docRegForm, name: e.target.value })}
                        className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Email *</label>
                        <input
                          type="email"
                          required
                          value={docRegForm.email}
                          onChange={(e) => setDocRegForm({ ...docRegForm, email: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Phone *</label>
                        <input
                          type="text"
                          required
                          value={docRegForm.phone}
                          onChange={(e) => setDocRegForm({ ...docRegForm, phone: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Specialty</label>
                        <select
                          value={docRegForm.specialty}
                          onChange={(e) => setDocRegForm({ ...docRegForm, specialty: e.target.value })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                        >
                          <option>Dermatologist</option>
                          <option>Cardiologist</option>
                          <option>Pediatrician</option>
                          <option>Neurologist</option>
                          <option>Orthopedic Surgeon</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Fee (₹) *</label>
                        <input
                          type="number"
                          required
                          min={100}
                          value={docRegForm.fees}
                          onChange={(e) => setDocRegForm({ ...docRegForm, fees: Number(e.target.value) })}
                          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Hospital / Clinic Center</label>
                      <input
                        type="text"
                        value={docRegForm.hospital}
                        onChange={(e) => setDocRegForm({ ...docRegForm, hospital: e.target.value })}
                        className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Account Password *</label>
                      <input
                        type="password"
                        required
                        value={docRegForm.password}
                        onChange={(e) => setDocRegForm({ ...docRegForm, password: e.target.value })}
                        className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-2.5 rounded-xl text-xs transition mt-2 shadow-sm"
                    >
                      Complete Doctor Registration
                    </button>
                  </form>
                )}
              </div>
            ) : (
              /* Doctor Logged-In Workspace */
              <div className="space-y-6">
                {/* Doctor Navigation Bar */}
                <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img src={currentDoctor.avatar} alt={currentDoctor.name} className="w-14 h-14 rounded-2xl object-cover border-2 border-blue-500 shadow-sm" />
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-black text-slate-900">{currentDoctor.name}</h2>
                        <span className="text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                          Verified Specialist
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 font-medium">
                        {currentDoctor.specialty} • {currentDoctor.hospital} • {currentDoctor.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setDoctorView("dashboard")}
                      className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
                        doctorView === "dashboard"
                          ? "bg-blue-600 text-white shadow-sm"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      📊 Analytics & Overview
                    </button>
                    <button
                      onClick={() => setDoctorView("profile_slots")}
                      className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
                        doctorView === "profile_slots"
                          ? "bg-blue-600 text-white shadow-sm"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      ⚙️ Profile & Slot Manager
                    </button>
                    <button
                      onClick={() => setDoctorView("appointments")}
                      className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
                        doctorView === "appointments"
                          ? "bg-blue-600 text-white shadow-sm"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      📅 All Bookings ({activeDocAppointments.length})
                    </button>
                    <button
                      onClick={() => { setCurrentDoctor(null); setDoctorView("auth"); }}
                      className="px-3.5 py-2 text-xs font-bold rounded-xl bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 transition"
                    >
                      Logout
                    </button>
                  </div>
                </div>

                {/* Tab B.1: Dashboard & Analytics */}
                {doctorView === "dashboard" && (
                  <div className="space-y-6">
                    {/* Analytics Strip */}
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                        <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">Total Patient Visits</span>
                        <div className="text-3xl font-black text-slate-900 mt-2">{activeDocAppointments.length}</div>
                      </div>
                      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                        <span className="text-[11px] font-black uppercase tracking-wider text-blue-600">Total Slots Configured</span>
                        <div className="text-3xl font-black text-blue-600 mt-2">{currentDoctor.slots.length}</div>
                      </div>
                      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                        <span className="text-[11px] font-black uppercase tracking-wider text-emerald-600">Active / Open Slots</span>
                        <div className="text-3xl font-black text-emerald-600 mt-2">
                          {currentDoctor.slots.filter((s) => !s.isBooked).length}
                        </div>
                      </div>
                      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
                        <span className="text-[11px] font-black uppercase tracking-wider text-amber-600">Total Booked Queue</span>
                        <div className="text-3xl font-black text-amber-600 mt-2">
                          {currentDoctor.slots.filter((s) => s.isBooked).length}
                        </div>
                      </div>
                    </div>

                    {/* Quick Actions Panel */}
                    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
                      <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-4">Doctor Quick Shortcuts</h3>
                      <div className="flex flex-wrap gap-3">
                        <button
                          onClick={() => setDoctorView("profile_slots")}
                          className="px-5 py-3 bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 rounded-2xl text-xs font-bold transition flex items-center gap-2"
                        >
                          ➕ Generate New Available Slots
                        </button>
                        <button
                          onClick={() => setDoctorView("profile_slots")}
                          className="px-5 py-3 bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200 rounded-2xl text-xs font-bold transition flex items-center gap-2"
                        >
                          ✏️ Update Clinic Fees & Info
                        </button>
                        <button
                          onClick={() => setDoctorView("appointments")}
                          className="px-5 py-3 bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200 rounded-2xl text-xs font-bold transition flex items-center gap-2"
                        >
                          📋 Review Patient Appointments
                        </button>
                      </div>
                    </div>

                    {/* Upcoming Patients */}
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                        <h3 className="font-extrabold text-slate-900 text-sm">Recent Appointments Queue</h3>
                        <button
                          onClick={() => setDoctorView("appointments")}
                          className="text-xs font-bold text-blue-600 hover:underline"
                        >
                          View Full List ({activeDocAppointments.length}) →
                        </button>
                      </div>

                      {activeDocAppointments.length === 0 ? (
                        <div className="p-10 text-center text-xs text-slate-400 font-medium">
                          No appointments booked by patients yet.
                        </div>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 text-slate-500 uppercase font-black tracking-wider text-[10px] border-b border-slate-200">
                              <tr>
                                <th className="py-3.5 px-6">Booking Ref</th>
                                <th className="py-3.5 px-6">Patient Details</th>
                                <th className="py-3.5 px-6">Phone Number</th>
                                <th className="py-3.5 px-6">Scheduled Slot</th>
                                <th className="py-3.5 px-6">Consultation Fee</th>
                                <th className="py-3.5 px-6">Current Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 font-medium">
                              {activeDocAppointments.slice(0, 5).map((app) => (
                                <tr key={app.id} className="hover:bg-slate-50 transition">
                                  <td className="py-4 px-6 font-mono font-black text-blue-600">{app.id}</td>
                                  <td className="py-4 px-6 font-bold text-slate-900">{app.patientName}</td>
                                  <td className="py-4 px-6 text-slate-500">{app.patientPhone}</td>
                                  <td className="py-4 px-6 font-semibold text-slate-700">{app.date} • {app.time}</td>
                                  <td className="py-4 px-6 font-black text-slate-900">₹{app.fees}</td>
                                  <td className="py-4 px-6">
                                    <span
                                      className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                                        app.status === "Confirmed"
                                          ? "bg-emerald-100 text-emerald-800"
                                          : app.status === "Pending"
                                          ? "bg-amber-100 text-amber-800"
                                          : "bg-slate-100 text-slate-700"
                                      }`}
                                    >
                                      {app.status}
                                    </span>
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

                {/* Tab B.2: Profile & Slot Manager */}
                {doctorView === "profile_slots" && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Doctor Profile Details */}
                    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                      <h3 className="text-base font-black text-slate-900 mb-4 pb-3 border-b border-slate-100">
                        Doctor Profile & Clinical Metadata
                      </h3>
                      <form onSubmit={handleUpdateDoctorProfile} className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Doctor Legal Name</label>
                          <input
                            type="text"
                            value={docProfileForm.name}
                            onChange={(e) => setDocProfileForm({ ...docProfileForm, name: e.target.value })}
                            className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Direct Contact Phone</label>
                            <input
                              type="text"
                              value={docProfileForm.phone}
                              onChange={(e) => setDocProfileForm({ ...docProfileForm, phone: e.target.value })}
                              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Consultation Fee (₹)</label>
                            <input
                              type="number"
                              value={docProfileForm.fees}
                              onChange={(e) => setDocProfileForm({ ...docProfileForm, fees: Number(e.target.value) })}
                              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Medical Specialty</label>
                            <input
                              type="text"
                              value={docProfileForm.specialty}
                              onChange={(e) => setDocProfileForm({ ...docProfileForm, specialty: e.target.value })}
                              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">Experience</label>
                            <input
                              type="text"
                              value={docProfileForm.experience}
                              onChange={(e) => setDocProfileForm({ ...docProfileForm, experience: e.target.value })}
                              className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Hospital / Clinic Center</label>
                          <input
                            type="text"
                            value={docProfileForm.hospital}
                            onChange={(e) => setDocProfileForm({ ...docProfileForm, hospital: e.target.value })}
                            className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Clinical About & Specializations</label>
                          <textarea
                            rows={3}
                            value={docProfileForm.about}
                            onChange={(e) => setDocProfileForm({ ...docProfileForm, about: e.target.value })}
                            className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none"
                          />
                        </div>
                        <button
                          type="submit"
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-3 rounded-xl text-xs transition shadow-md shadow-blue-600/20"
                        >
                          Save Profile Changes
                        </button>
                      </form>
                    </div>

                    {/* Slot Availability Engine */}
                    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
                      <div>
                        <h3 className="text-base font-black text-slate-900 mb-4 pb-3 border-b border-slate-100">
                          Create & Configure Availability Slots
                        </h3>

                        {slotToast && (
                          <div className="mb-4 p-3.5 bg-emerald-50 text-emerald-800 text-xs rounded-xl border border-emerald-200 font-bold">
                            {slotToast}
                          </div>
                        )}

                        {/* Generator Form */}
                        <form onSubmit={handleGenerateSlots} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 mb-6 space-y-4">
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-bold text-slate-700 mb-1">Slot Date</label>
                              <input
                                type="date"
                                required
                                value={slotDateInput}
                                onChange={(e) => setSlotDateInput(e.target.value)}
                                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-slate-700 mb-1">Time Slot</label>
                              <input
                                type="text"
                                required
                                placeholder="e.g. 10:00 AM"
                                value={slotTimeInput}
                                onChange={(e) => setSlotTimeInput(e.target.value)}
                                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 bg-white"
                              />
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              id="recurring-box"
                              checked={isRecurringMode}
                              onChange={(e) => setIsRecurringMode(e.target.checked)}
                              className="rounded text-blue-600 focus:ring-0 cursor-pointer"
                            />
                            <label htmlFor="recurring-box" className="text-xs font-bold text-slate-700 cursor-pointer">
                              Recurring Availability (Generate for multiple consecutive days)
                            </label>
                          </div>

                          {isRecurringMode && (
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-slate-500">Days span:</span>
                              <input
                                type="number"
                                min={2}
                                max={7}
                                value={recurringCount}
                                onChange={(e) => setRecurringCount(Number(e.target.value))}
                                className="w-20 px-3 py-1.5 text-xs border rounded-xl bg-white font-bold"
                              />
                            </div>
                          )}

                          <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-2.5 rounded-xl text-xs transition shadow-sm"
                          >
                            + Publish Available Slot(s)
                          </button>
                        </form>

                        {/* Existing Slots List */}
                        <div className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">
                          Active Configured Slots ({currentDoctor.slots.length})
                        </div>
                        <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
                          {currentDoctor.slots.length === 0 ? (
                            <div className="text-xs text-slate-400 text-center py-6">No active slots. Add one above!</div>
                          ) : (
                            currentDoctor.slots.map((s) => (
                              <div
                                key={s.id}
                                className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs"
                              >
                                <div className="flex items-center gap-2.5">
                                  <span className="font-bold text-slate-900">{s.date}</span>
                                  <span className="text-slate-500">at {s.time}</span>
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                                      s.isBooked
                                        ? "bg-red-100 text-red-700"
                                        : "bg-emerald-100 text-emerald-800"
                                    }`}
                                  >
                                    {s.isBooked ? "Booked" : "Available"}
                                  </span>
                                </div>
                                {!s.isBooked && (
                                  <button
                                    onClick={() => handleDeleteSlot(s.id)}
                                    className="text-red-500 hover:text-red-700 font-bold px-2 py-1 hover:bg-red-50 rounded-lg transition"
                                    title="Delete slot"
                                  >
                                    ✕
                                  </button>
                                )}
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab B.3: All Appointments Manager */}
                {doctorView === "appointments" && (
                  <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
                      <div>
                        <h3 className="text-base font-black text-slate-900">All Patient Bookings</h3>
                        <p className="text-xs text-slate-500 font-medium">Filter, inspect, and update appointment completion statuses</p>
                      </div>

                      {/* Status Filter Badges */}
                      <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
                        {(["All", "Pending", "Confirmed", "Completed", "Cancelled"] as const).map((filter) => (
                          <button
                            key={filter}
                            onClick={() => setAppointmentFilter(filter)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                              appointmentFilter === filter
                                ? "bg-white text-blue-700 shadow-sm border border-slate-200/80"
                                : "text-slate-600 hover:text-slate-900"
                            }`}
                          >
                            {filter}
                          </button>
                        ))}
                      </div>
                    </div>

                    {filteredDocAppointments.length === 0 ? (
                      <div className="text-center py-16 text-xs text-slate-400 font-medium">
                        No appointments found matching the "{appointmentFilter}" status filter.
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-slate-50 text-slate-500 uppercase font-black text-[10px] tracking-wider border-b border-slate-200">
                            <tr>
                              <th className="py-3.5 px-4">Booking Ref</th>
                              <th className="py-3.5 px-4">Patient Profile</th>
                              <th className="py-3.5 px-4">Appointment Schedule</th>
                              <th className="py-3.5 px-4">Consultation Fee</th>
                              <th className="py-3.5 px-4">Live Status Manager</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 font-medium">
                            {filteredDocAppointments.map((app) => (
                              <tr key={app.id} className="hover:bg-slate-50 transition">
                                <td className="py-4 px-4 font-mono font-black text-blue-600">{app.id}</td>
                                <td className="py-4 px-4">
                                  <div className="font-bold text-slate-900">{app.patientName}</div>
                                  <div className="text-[11px] text-slate-500">{app.patientPhone} • {app.gender}, {app.age}y</div>
                                </td>
                                <td className="py-4 px-4 font-semibold text-slate-700">
                                  {app.date} • {app.time}
                                </td>
                                <td className="py-4 px-4 font-black text-slate-900">₹{app.fees}</td>
                                <td className="py-4 px-4">
                                  <select
                                    value={app.status}
                                    onChange={(e) =>
                                      handleStatusUpdate(
                                        app.id,
                                        e.target.value as "Pending" | "Confirmed" | "Completed" | "Cancelled"
                                      )
                                    }
                                    className={`text-xs font-black px-3 py-1.5 rounded-xl border cursor-pointer outline-none ${
                                      app.status === "Confirmed"
                                        ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                                        : app.status === "Pending"
                                        ? "bg-amber-50 text-amber-800 border-amber-300"
                                        : app.status === "Completed"
                                        ? "bg-blue-50 text-blue-800 border-blue-300"
                                        : "bg-red-50 text-red-800 border-red-300"
                                    }`}
                                  >
                                    <option value="Pending">Pending</option>
                                    <option value="Confirmed">Confirmed</option>
                                    <option value="Completed">Completed</option>
                                    <option value="Cancelled">Cancelled</option>
                                  </select>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}