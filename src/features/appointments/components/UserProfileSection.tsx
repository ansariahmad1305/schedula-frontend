// src/features/profile/components/UserProfileSection.tsx
import { UserProfile } from "@/types/appointment";

interface ProfileViewProps {
  profile: UserProfile;
  stats: {
    totalPrescriptions: number;
    completedAppointments: number;
    testReports: number;
  };
}

export function UserProfileSection({ profile, stats }: ProfileViewProps) {
  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Prescriptions</p>
          <p className="text-2xl font-bold text-indigo-600">{stats.totalPrescriptions}</p>
        </div>
        <div className="p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Completed Appointments</p>
          <p className="text-2xl font-bold text-green-600">{stats.completedAppointments}</p>
        </div>
        <div className="p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Test Reports</p>
          <p className="text-2xl font-bold text-blue-600">{stats.testReports}</p>
        </div>
      </div>

      {/* Profile Details */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm space-y-6">
        <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Medical & Personal Profile</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Personal Information</h4>
            <p><span className="text-gray-500">Name:</span> {profile.personalInfo.name}</p>
            <p><span className="text-gray-500">Email:</span> {profile.personalInfo.email}</p>
            <p><span className="text-gray-500">Phone:</span> {profile.personalInfo.phone}</p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Physical Details</h4>
            <p><span className="text-gray-500">Height:</span> {profile.physicalDetails.height}</p>
            <p><span className="text-gray-500">Weight:</span> {profile.physicalDetails.weight}</p>
            <p><span className="text-gray-500">Blood Group:</span> {profile.physicalDetails.bloodGroup}</p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Conditions & Allergies</h4>
            <p><span className="text-gray-500">Conditions:</span> {profile.medicalConditions.join(", ")}</p>
            <p><span className="text-gray-500">Allergies:</span> {profile.allergies.join(", ")}</p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-700 mb-2">Emergency Contact</h4>
            <p><span className="text-gray-500">Name:</span> {profile.emergencyContact.name} ({profile.emergencyContact.relation})</p>
            <p><span className="text-gray-500">Phone:</span> {profile.emergencyContact.phone}</p>
          </div>
        </div>
      </div>
    </div>
  );
}