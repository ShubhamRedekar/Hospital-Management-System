import Link from "next/link";

export default function Home() {
  return (
    <section className="font-sans">
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
            Streamline your hospital operations
          </h1>
          <p className="text-black/70 dark:text-white/70 text-base sm:text-lg">
            Manage patients, doctors, appointments, and billing seamlessly in one
            place. 
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-md bg-foreground text-background px-5 py-2.5 text-sm font-medium hover:opacity-90"
            >
              Go to Dashboard
            </Link>
            <Link
              href="/patients"
              className="inline-flex items-center justify-center rounded-md border border-black/10 dark:border-white/10 px-5 py-2.5 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/5"
            >
              View Patients
            </Link>
          </div>
        </div>
          <div className="grid grid-cols-2 gap-4">
          <div className="rounded-lg border border-black/10 dark:border-white/10 p-4">
            <div className="text-sm text-black/60 dark:text-white/60">Total Patients</div>
            <div className="text-2xl font-semibold">128</div>
          </div>
          <div className="rounded-lg border border-black/10 dark:border-white/10 p-4">
            <div className="text-sm text-black/60 dark:text-white/60">Active Doctors</div>
            <div className="text-2xl font-semibold">24</div>
          </div>
          <div className="rounded-lg border border-black/10 dark:border-white/10 p-4">
            <div className="text-sm text-black/60 dark:text-white/60">Today Appointments</div>
            <div className="text-2xl font-semibold">37</div>
          </div>
          <div className="rounded-lg border border-black/10 dark:border-white/10 p-4">
            <div className="text-sm text-black/60 dark:text-white/60">Pending Bills</div>
            <div className="text-2xl font-semibold">12</div>
          </div>
        </div>
      </div>

      <div className="bg-black/[.03] dark:bg-white/[.04] border-t border-black/10 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-semibold mb-2">Patients</h3>
            <p className="text-sm text-black/70 dark:text-white/70 mb-3">
              Maintain records, medical history, and contact information.
            </p>
            <Link href="/patients" className="text-sm hover:underline">
              Manage patients →
            </Link>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Appointments</h3>
            <p className="text-sm text-black/70 dark:text-white/70 mb-3">
              Schedule and track consultations with reminders.
            </p>
            <Link href="/appointments" className="text-sm hover:underline">
              Manage appointments →
            </Link>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Billing</h3>
            <p className="text-sm text-black/70 dark:text-white/70 mb-3">
              Generate invoices and record payments securely.
            </p>
            <Link href="/billing" className="text-sm hover:underline">
              Manage billing →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
