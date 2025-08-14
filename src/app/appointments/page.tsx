"use client";
import CrudTable from "@/components/CrudTable";

type Appointment = {
  id: string;
  patient: string;
  doctor: string;
  time: string;
  status: "Scheduled" | "Completed" | "Cancelled";
};

const initialAppointments: Appointment[] = [
  { id: "A-3001", patient: "John Doe", doctor: "Dr. Meera Sharma", time: "10:00", status: "Scheduled" },
  { id: "A-3002", patient: "Jane Smith", doctor: "Dr. Ravi Kumar", time: "11:30", status: "Completed" },
  { id: "A-3003", patient: "Aarav Patel", doctor: "Dr. Neha Gupta", time: "14:15", status: "Cancelled" },
];

export default function AppointmentsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Appointments</h1>
      <CrudTable<Appointment>
        rowLabel="Appointment"
        columns={[
          { key: "id", header: "ID" },
          { key: "patient", header: "Patient" },
          { key: "doctor", header: "Doctor" },
          { key: "time", header: "Time" },
          { key: "status", header: "Status" },
        ]}
        initialRows={initialAppointments}
        emptyRow={{ patient: "", doctor: "", time: "", status: "Scheduled" }}
      />
    </div>
  );
}


