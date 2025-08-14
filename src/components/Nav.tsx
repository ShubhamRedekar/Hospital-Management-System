"use client";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Nav() {
  const { data: session } = useSession();
  return (
    <nav className="w-full border-b border-black/10 dark:border-white/10 bg-background text-foreground">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg">
          Hospital Management System
        </Link>
        <div className="flex items-center gap-4 sm:gap-6 text-sm">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <Link href="/dashboard" className="hover:underline">
            Dashboard
          </Link>
          <Link href="/patients" className="hover:underline">
            Patients
          </Link>
          <Link href="/doctors" className="hover:underline">
            Doctors
          </Link>
          <Link href="/appointments" className="hover:underline">
            Appointments
          </Link>
          <Link href="/billing" className="hover:underline">
            Billing
          </Link>
          {session ? (
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="rounded border border-black/10 dark:border-white/10 px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/5"
            >
              Sign out
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/login" className="rounded border border-black/10 dark:border-white/10 px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/5">
                Login
              </Link>
              <Link href="/signup" className="rounded border border-black/10 dark:border-white/10 px-3 py-1.5 text-sm hover:bg-black/5 dark:hover:bg-white/5">
                Sign up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}


