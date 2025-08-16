"use client";
import { useState, useEffect } from "react";
import CrudTable from "@/components/CrudTable";
import SectionHeader from "@/components/ui/SectionHeader";

type Patient = {
  id: string;
  name: string;
};

type Doctor = {
  id: string;
  name: string;
  specialty: string;
};

type Appointment = {
  id: string;
  patientId: string;
  doctorId: string;
  time: string;
  status: "Scheduled" | "Completed" | "Cancelled";
  patient?: Patient;
  doctor?: Doctor;
};

type AppointmentDisplay = {
  id: string;
  patient: string;
  doctor: string;
  time: string;
  status: "Scheduled" | "Completed" | "Cancelled";
  patientId?: string;
  doctorId?: string;
};

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<AppointmentDisplay[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch data from APIs
  const fetchData = async () => {
    try {
      const [appointmentsRes, patientsRes, doctorsRes] = await Promise.all([
        fetch('/api/appointments'),
        fetch('/api/patients'),
        fetch('/api/doctors'),
      ]);

      const [appointmentsData, patientsData, doctorsData] = await Promise.all([
        appointmentsRes.json(),
        patientsRes.json(),
        doctorsRes.json(),
      ]);

      setPatients(patientsData);
      setDoctors(doctorsData);

      // Transform appointments for display
      const displayAppointments = appointmentsData.map((apt: Appointment) => ({
        id: apt.id,
        patient: apt.patient?.name || `Patient ID: ${apt.patientId}`,
        doctor: apt.doctor?.name || `Doctor ID: ${apt.doctorId}`,
        time: new Date(apt.time).toLocaleString(),
        status: apt.status,
        patientId: apt.patientId,
        doctorId: apt.doctorId,
      }));

      setAppointments(displayAppointments);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Create appointment
  const createAppointment = async (appointmentData: Omit<AppointmentDisplay, 'id'>) => {
    // Find patient and doctor IDs from names
    const patient = patients.find(p => p.name === appointmentData.patient);
    const doctor = doctors.find(d => d.name === appointmentData.doctor);

    if (!patient || !doctor) {
      throw new Error('Invalid patient or doctor name');
    }

    const response = await fetch('/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        patientId: patient.id,
        doctorId: doctor.id,
        time: new Date(appointmentData.time).toISOString(),
        status: appointmentData.status,
      }),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create appointment');
    }
    
    return response.json();
  };

  // Update appointment
  const updateAppointment = async (id: string, appointmentData: Partial<AppointmentDisplay>) => {
    const updateData: any = {};
    
    if (appointmentData.patient) {
      const patient = patients.find(p => p.name === appointmentData.patient);
      if (patient) updateData.patientId = patient.id;
    }
    
    if (appointmentData.doctor) {
      const doctor = doctors.find(d => d.name === appointmentData.doctor);
      if (doctor) updateData.doctorId = doctor.id;
    }
    
    if (appointmentData.time) {
      updateData.time = new Date(appointmentData.time).toISOString();
    }
    
    if (appointmentData.status) {
      updateData.status = appointmentData.status;
    }

    const response = await fetch(`/api/appointments/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updateData),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to update appointment');
    }
    
    return response.json();
  };

  // Delete appointment
  const deleteAppointment = async (id: string) => {
    const response = await fetch(`/api/appointments/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to delete appointment');
    }
    
    return response.json();
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return <div className="p-4">Loading appointments...</div>;
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="Appointments" subtitle="Manage patient appointments and scheduling" />
      <div className="mb-4 p-4 bg-gray-800 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">Available Patients & Doctors</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <strong>Patients:</strong> {patients.map(p => p.name).join(', ') || 'None'}
          </div>
          <div>
            <strong>Doctors:</strong> {doctors.map(d => d.name).join(', ') || 'None'}
          </div>
        </div>
      </div>
      <CrudTable<AppointmentDisplay>
        rowLabel="Appointment"
        columns={[
          { key: "id", header: "ID" },
          { key: "patient", header: "Patient" },
          { key: "doctor", header: "Doctor" },
          { key: "time", header: "Date & Time" },
          { key: "status", header: "Status" },
        ]}
        initialRows={appointments}
        emptyRow={{ 
          patient: "", 
          doctor: "", 
          time: new Date().toISOString().slice(0, 16), 
          status: "Scheduled" 
        }}
        actions={{
          create: createAppointment,
          update: updateAppointment,
          remove: deleteAppointment,
        }}
      />
    </div>
  );
}


