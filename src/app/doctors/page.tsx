"use client";
import CrudTable from "@/components/CrudTable";
import SectionHeader from "@/components/ui/SectionHeader";

type Doctor = {
  id: string;
  name: string;
  specialty: string;
};

const initialDoctors: Doctor[] = [
  { id: "D-2001", name: "Dr. Meera Sharma", specialty: "Cardiology" },
  { id: "D-2002", name: "Dr. Ravi Kumar", specialty: "Orthopedics" },
  { id: "D-2003", name: "Dr. Neha Gupta", specialty: "Dermatology" },
];

export default function DoctorsPage() {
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
        initialRows={initialDoctors}
        emptyRow={{ name: "", specialty: "" }}
      />
    </div>
  );
}


