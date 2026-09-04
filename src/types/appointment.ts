export interface Prescription {
  id: string;
  appointmentId: string;
  diagnosis: string;
  medicines: {
    name: string;
    dosage: string;
    duration: string;
  }[];
  instructions: string;
  createdAt: string;
}

export type AppointmentStatus = 'confirmed' | 'pending' | 'cancelled' | 'completed';

export interface Appointment {
  id: string;
  status: AppointmentStatus;
  patient: {
    name: string;
    initials: string;
    age: number;
  };
  startsAt: string;
  durationMinutes: number;
  reason: string;
  clinician: string;
  specialty?: string;
  room?: string;
  prescription?: Prescription;
  [key: string]: any;
}

export interface UserProfile {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    dob: string;
  };
  physicalDetails: {
    height: string;
    weight: string;
    bloodGroup: string;
  };
  medicalConditions: string[];
  allergies: string[];
  currentMedications: string[];
  insuranceDetails: {
    provider: string;
    policyNumber: string;
  };
  emergencyContact: {
    name: string;
    relation: string;
    phone: string;
  };
}