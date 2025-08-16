"use client";
import { useState, useEffect } from "react";
import CrudTable from "@/components/CrudTable";
import SectionHeader from "@/components/ui/SectionHeader";

type Doctor = {
  id: string;
  name: string;
  specialty: string;
  createdAt?: Date;
};

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch doctors from API
  const fetchDoctors = async () => {
    try {
      const response = await fetch('/api/doctors');
      if (response.ok) {
        const data = await response.json();
        setDoctors(data);
      }
    } catch (error) {
      console.error('Error fetching doctors:', error);
    } finally {
      setLoading(false);
    }
  };

  // Create doctor
  const createDoctor = async (doctorData: Omit<Doctor, 'id'>) => {
    const response = await fetch('/api/doctors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(doctorData),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create doctor');
    }
    
    return response.json();
  };

  // Update doctor
  const updateDoctor = async (id: string, doctorData: Partial<Doctor>) => {
    const response = await fetch(`/api/doctors/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(doctorData),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to update doctor');
    }
    
    return response.json();
  };

  // Delete doctor
  const deleteDoctor = async (id: string) => {
    const response = await fetch(`/api/doctors/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to delete doctor');
    }
    
    return response.json();
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  if (loading) {
    return <div className="p-4">Loading doctors...</div>;
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="Doctors" subtitle="Manage your doctors and specialties" />
      <CrudTable<Doctor>
        rowLabel="Doctor"
        columns={[
          { key: "id", header: "ID" },
          { key: "name", header: "Name" },
          { key: "specialty", header: "Specialty" },
        ]}
        initialRows={doctors}
        emptyRow={{ name: "", specialty: "" }}
        actions={{
          create: createDoctor,
          update: updateDoctor,
          remove: deleteDoctor,
        }}
      />
    </div>
  );
}


