"use client";

import React, { useState, useMemo } from "react";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  fees: number;
  rating: number;
  reviewsCount: number;
  hospital: string;
  about: string;
  image: string;
  availableSlots: string[];
}

const DOCTORS: Doctor[] = [
  {
    id: "doc-1",
    name: "Dr. Sarah Jenkins, MD",
    specialty: "Cardiologist",
    experience: "14+ Years Exp.",
    fees: 1500,
    rating: 4.9,
    reviewsCount: 128,
    hospital: "Apex Heart & Vascular Institute",
    about: "Specializes in preventive cardiology, echocardiography, and hypertension management with modern clinical protocols.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&auto=format&fit=crop&q=80",
    availableSlots: ["09:00 AM", "10:30 AM", "01:15 PM", "03:45 PM", "05:00 PM"],
  },
  {
    id: "doc-2",
    name: "Dr. Rajesh Kumar, MS",
    specialty: "Dermatologist",
    experience: "9 Years Exp.",
    fees: 800,
    rating: 4.8,
    reviewsCount: 94,
    hospital: "Skin & Aesthetic Care Clinic",
    about: "Expert in clinical dermatology, acne therapeutics, laser procedures, and advanced skin rejuvenation therapies.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&auto=format&fit=crop&q=80",
    availableSlots: ["10:00 AM", "11:30 AM", "02:00 PM", "04:15 PM", "06:00 PM"],
  },
  {
    id: "doc-3",
    name: "Dr. Emily Chen, MBBS",
    specialty: "Pediatrician",
    experience: "11 Years Exp.",
    fees: 1000,
    rating: 4.9,
    reviewsCount: 156,
    hospital: "Sunshine Children Wellness Clinic",
    about: "Dedicated pediatrician focusing on newborn health, developmental milestones, immunization, and childhood nutrition.",
    image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&auto=format&fit=crop&q=80",
    availableSlots: ["09:30 AM", "11:00 AM", "01:30 PM", "03:00 PM", "04:30 PM"],
  },
  {
    id: "doc-4",
    name: "Dr. Marcus Vance, MD",
    specialty: "Neurologist",
    experience: "16+ Years Exp.",
    fees: 2000,
    rating: 4.9,
    reviewsCount: 210,
    hospital: "Metropolitan Neuro Sciences",
    about: "Consultant Neurologist focusing on migraine management, stroke rehabilitation, and comprehensive neuropathic care.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&auto=format&fit=crop&q=80",
    availableSlots: ["08:30 AM", "10:00 AM", "02:30 PM", "05:15 PM"],
  },
];

export default function Home() {
  const [view, setView] = useState<"login" | "listing" | "booking" | "confirmation">("login");
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");

  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [patientReason, setPatientReason] = useState("");
  const [bookingId, setBookingId] = useState("");
  const [bookingError, setBookingError] = useState("");

  const filteredDoctors = useMemo(() => {
    return DOCTORS.filter((doc) => {
      const matchesSearch =
        doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.hospital.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSpecialty =
        selectedSpecialty === "All" || doc.specialty.toLowerCase() === selectedSpecialty.toLowerCase();
      return matchesSearch && matchesSpecialty;
    });
  }, [searchQuery, selectedSpecialty]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userEmail || !userPassword) {
      setLoginError("Please enter your email and password.");
      return;
    }
    if (userPassword.length < 6) {
      setLoginError("Password must be at least 6 characters.");
      return;
    }
    setLoginError("");
    setView("listing");
  };

  const handleSelectDoctor = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setSelectedSlot("");
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setSelectedDate(tomorrow.toISOString().split("T")[0]);
    setView("booking");
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) {
      setBookingError("Please provide the patient's full name.");
      return;
    }

    // Strict 10-digit Indian Mobile Validation
    const cleanPhone = patientPhone.replace(/[\s-]/g, "");
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(cleanPhone)) {
      setBookingError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!selectedSlot) {
      setBookingError("Please select a convenient time slot.");
      return;
    }
    setBookingError("");
    setBookingId("SCH-" + Math.floor(100000 + Math.random() * 900000));
    setView("confirmation");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-indigo-50/30 text-slate-800 font-sans antialiased pb-12">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white font-bold text-xl shadow-md shadow-blue-500/20">
              ✚
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-slate-900">Schedula</span>
              <span className="ml-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60">
                Patient Portal
              </span>
            </div>
          </div>

          {view !== "login" && (
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-indigo-100 text-indigo-700 font-semibold flex items-center justify-center text-xs">
                  {userEmail[0]?.toUpperCase() || "U"}
                </div>
                <span className="text-xs font-medium text-slate-600">{userEmail}</span>
              </div>
              <button
                onClick={() => {
                  setView("login");
                  setUserEmail("");
                  setUserPassword("");
                  setSelectedDoctor(null);
                }}
                className="text-xs font-semibold text-rose-600 hover:bg-rose-50 px-3 py-1.5 rounded-lg border border-rose-200 transition"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Content Area */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8">
        {/* VIEW 1: AUTHENTICATION */}
        {view === "login" && (
          <div className="max-w-md mx-auto mt-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xl shadow-slate-200/40">
              <div className="text-center mb-8">
                <div className="inline-flex p-3 rounded-2xl bg-blue-50 text-blue-600 mb-3 font-semibold text-sm">
                  🩺 Smart Health Appointments
                </div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Welcome Back</h2>
                <p className="text-sm text-slate-500 mt-1">Sign in to book and manage doctor consultations</p>
              </div>

              {loginError && (
                <div className="mb-5 p-3.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center gap-2">
                  <span>⚠️</span> {loginError}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. user@example.com"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition bg-slate-50/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={userPassword}
                    onChange={(e) => setUserPassword(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition bg-slate-50/50"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium py-3 rounded-xl shadow-lg shadow-blue-600/25 transition duration-150 active:scale-[0.99] text-sm"
                >
                  Continue to Booking Flow →
                </button>
              </form>
            </div>
          </div>
        )}

        {/* VIEW 2: DOCTOR DISCOVERY & LISTING */}
        {view === "listing" && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
              <div className="relative z-10 max-w-2xl">
                <span className="text-xs uppercase font-bold tracking-widest bg-white/20 px-3 py-1 rounded-full backdrop-blur-md">
                  Verified Medical Specialists
                </span>
                <h1 className="text-3xl font-extrabold tracking-tight mt-3">Book Your Specialist in Seconds</h1>
                <p className="text-blue-100 text-sm mt-2">
                  Browse top-rated doctors across leading clinical departments with immediate slot confirmation.
                </p>
              </div>
            </div>

            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-96">
                <input
                  type="text"
                  placeholder="Search doctor, specialty, or clinic..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                />
                <span className="absolute left-3 top-3 text-slate-400 text-sm">🔍</span>
              </div>

              <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-1">
                {["All", "Cardiologist", "Dermatologist", "Pediatrician", "Neurologist"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedSpecialty(cat)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl border transition shrink-0 ${
                      selectedSpecialty === cat
                        ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Doctor Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDoctors.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-white rounded-2xl border border-slate-200 hover:border-blue-400/80 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-200 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex gap-4 items-start">
                      <img
                        src={doc.image}
                        alt={doc.name}
                        className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-100 shadow-sm shrink-0"
                      />
                      <div>
                        <span className="inline-block text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-md">
                          {doc.specialty}
                        </span>
                        <h3 className="font-bold text-slate-900 text-base mt-1 leading-snug">{doc.name}</h3>
                        <p className="text-xs text-slate-500">{doc.hospital}</p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 mt-4 line-clamp-2 leading-relaxed">{doc.about}</p>

                    <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-100 text-center">
                      <div className="bg-slate-50 p-2 rounded-xl">
                        <span className="block text-[10px] text-slate-400 font-medium">Experience</span>
                        <span className="text-xs font-bold text-slate-700">{doc.experience}</span>
                      </div>
                      <div className="bg-slate-50 p-2 rounded-xl">
                        <span className="block text-[10px] text-slate-400 font-medium">Rating</span>
                        <span className="text-xs font-bold text-amber-600">★ {doc.rating}</span>
                      </div>
                      <div className="bg-slate-50 p-2 rounded-xl">
                        <span className="block text-[10px] text-slate-400 font-medium">Fee</span>
                        <span className="text-xs font-bold text-blue-600">₹{doc.fees}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleSelectDoctor(doc)}
                    className="w-full mt-5 bg-slate-900 hover:bg-blue-600 text-white font-medium text-xs sm:text-sm py-2.5 rounded-xl transition flex items-center justify-center gap-1.5"
                  >
                    <span>Schedule Appointment</span> →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 3: INTERACTIVE BOOKING FORM */}
        {view === "booking" && selectedDoctor && (
          <div className="max-w-3xl mx-auto space-y-6">
            <button
              onClick={() => setView("listing")}
              className="text-xs font-semibold text-slate-600 hover:text-blue-600 flex items-center gap-1.5 transition"
            >
              ← Back to Specialists Directory
            </button>

            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-lg p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-blue-50/60 border border-blue-100 mb-6">
                <div className="flex items-center gap-4">
                  <img
                    src={selectedDoctor.image}
                    alt={selectedDoctor.name}
                    className="w-14 h-14 rounded-2xl object-cover border"
                  />
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg leading-snug">{selectedDoctor.name}</h3>
                    <p className="text-xs text-blue-700 font-semibold">{selectedDoctor.specialty} • {selectedDoctor.hospital}</p>
                  </div>
                </div>
                <div className="text-right sm:border-l sm:border-blue-200/80 sm:pl-6">
                  <span className="text-[11px] text-slate-500 uppercase tracking-wide">Consultation Fee</span>
                  <p className="text-xl font-black text-blue-600">₹{selectedDoctor.fees}</p>
                </div>
              </div>

              {bookingError && (
                <div className="mb-5 p-3.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center gap-2">
                  <span>⚠️</span> {bookingError}
                </div>
              )}

              <form onSubmit={handleConfirmBooking} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Patient Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      10-Digit Mobile Number
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-slate-300 bg-slate-100 text-slate-600 text-xs font-semibold">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        placeholder="9876543210"
                        value={patientPhone}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, "");
                          if (val.length <= 10) setPatientPhone(val);
                        }}
                        className="w-full px-4 py-2.5 rounded-r-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Appointment Date
                  </label>
                  <input
                    type="date"
                    required
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                    Select Consultation Slot
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {selectedDoctor.availableSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition ${
                          selectedSlot === slot
                            ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-400"
                        }`}
                      >
                        ⏱ {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Reason for Consultation (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Briefly describe symptoms or purpose of checkup..."
                    value={patientReason}
                    onChange={(e) => setPatientReason(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-blue-600/25 transition text-sm flex items-center justify-center gap-2"
                >
                  Confirm & Finalize Booking (₹{selectedDoctor.fees})
                </button>
              </form>
            </div>
          </div>
        )}

        {/* VIEW 4: DIGITAL APPOINTMENT PASS */}
        {view === "confirmation" && selectedDoctor && (
          <div className="max-w-xl mx-auto space-y-6 text-center">
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden text-left">
              <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-6 text-white text-center">
                <div className="h-12 w-12 bg-white/20 rounded-full flex items-center justify-center mx-auto text-2xl mb-2 backdrop-blur-md">
                  ✓
                </div>
                <h2 className="text-xl font-extrabold tracking-tight">Appointment Scheduled!</h2>
                <p className="text-teal-100 text-xs mt-0.5">Booking Reference: <span className="font-mono font-bold text-white">{bookingId}</span></p>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex items-center gap-4 pb-5 border-b border-slate-100">
                  <img
                    src={selectedDoctor.image}
                    alt={selectedDoctor.name}
                    className="w-14 h-14 rounded-2xl object-cover border"
                  />
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">{selectedDoctor.name}</h3>
                    <p className="text-xs text-blue-600 font-semibold">{selectedDoctor.specialty}</p>
                    <p className="text-[11px] text-slate-400">{selectedDoctor.hospital}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-slate-400 block mb-0.5">Patient Name</span>
                    <span className="font-bold text-slate-800">{patientName}</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-slate-400 block mb-0.5">Contact</span>
                    <span className="font-bold text-slate-800">+91 {patientPhone}</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-slate-400 block mb-0.5">Scheduled Date</span>
                    <span className="font-bold text-slate-800">{selectedDate}</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-slate-400 block mb-0.5">Time Slot</span>
                    <span className="font-bold text-blue-700">{selectedSlot}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center bg-slate-900 text-white px-4 py-3 rounded-xl text-xs">
                  <span className="text-slate-300">Total Consultation Fee Paid:</span>
                  <span className="font-bold text-base text-emerald-400">₹{selectedDoctor.fees}.00</span>
                </div>

                <button
                  onClick={() => {
                    setSelectedDoctor(null);
                    setPatientName("");
                    setPatientPhone("");
                    setPatientReason("");
                    setSelectedSlot("");
                    setView("listing");
                  }}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-3 rounded-xl transition text-xs"
                >
                  ← Book Another Appointment
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}