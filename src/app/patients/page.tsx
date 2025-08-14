"use client";
import CrudTable from "@/components/CrudTable";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

type Patient = {
  id: string;
  name: string;
  age: string;
  condition: string;
};

const initialPatients: Patient[] = [];

import { useEffect, useState } from "react";

export default function PatientsPage() {
  const [data, setData] = useState<Patient[]>(initialPatients);

  // Load from API on mount
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/patients");
        if (res.ok) {
          const json = (await res.json()) as Array<{ id: string; name: string; age: number; condition: string | null }>;
          setData(
            json.map((p) => ({ id: p.id, name: p.name, age: String(p.age), condition: p.condition ?? "" }))
          );
        }
      } catch {}
    })();
  }, []);
  async function createPatient(row: Omit<Patient, "id">): Promise<Patient> {
    if (!row.name.trim() || !row.age.trim()) throw new Error("Name and Age are required");
    const res = await fetch("/api/patients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: row.name, age: Number(row.age), condition: row.condition }),
    });
    if (!res.ok) {
      const msg = await res.text().catch(() => "");
      throw new Error(msg || "Failed to create patient");
    }
    const created = (await res.json()) as { id: string; name: string; age: number; condition: string | null };
    const mapped: Patient = { id: created.id, name: created.name, age: String(created.age), condition: created.condition ?? "" };
    setData((prev) => [mapped, ...prev]);
    return mapped;
  }

  async function updatePatient(id: string, patch: Partial<Patient>): Promise<Patient> {
    const res = await fetch(`/api/patients/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...patch, age: patch.age ? Number(patch.age) : undefined }),
    });
    if (!res.ok) {
      const msg = await res.text().catch(() => "");
      throw new Error(msg || "Failed to update patient");
    }
    const updated = (await res.json()) as { id: string; name: string; age: number; condition: string | null };
    const mapped: Patient = { id: updated.id, name: updated.name, age: String(updated.age), condition: updated.condition ?? "" };
    setData((prev) => prev.map((p) => (p.id === id ? mapped : p)));
    return mapped;
  }

  async function deletePatient(id: string): Promise<void> {
    const res = await fetch(`/api/patients/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const msg = await res.text().catch(() => "");
      throw new Error(msg || "Failed to delete patient");
    }
    setData((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="space-y-6">
      <SectionHeader title="Patients" subtitle="Manage patient records and details" />
      <CrudTable<Patient>
        rowLabel="Patient"
        columns={[
          { key: "id", header: "ID" },
          { key: "name", header: "Name" },
          { key: "age", header: "Age" },
          { key: "condition", header: "Condition" },
        ]}
        initialRows={data}
        emptyRow={{ name: "", age: "", condition: "" }}
        actions={{ create: createPatient, update: updatePatient, remove: deletePatient }}
      />
    </div>
  );
}


