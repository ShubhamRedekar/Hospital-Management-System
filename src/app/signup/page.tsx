"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function SignupPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    // Demo: immediately sign in with provided creds
    const res = await signIn("credentials", { redirect: false, username, password });
    if (res?.error) {
      setError(res.error);
      setLoading(false);
      return;
    }
    window.location.href = "/dashboard";
    setLoading(false);
  }

  return (
    <div className="max-w-md mx-auto mt-12 p-6 rounded-lg border border-black/10 dark:border-white/10">
      <h1 className="text-xl font-semibold mb-4">Sign up</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm mb-1">Username</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded border border-black/10 dark:border-white/10 bg-transparent px-3 py-2"
            required
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded border border-black/10 dark:border-white/10 bg-transparent px-3 py-2"
            required
          />
        </div>
        {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center rounded-md bg-foreground text-background px-5 py-2.5 text-sm font-medium hover:opacity-90 disabled:opacity-60"
        >
          {loading ? "Signing up..." : "Create account"}
        </button>
        <p className="text-xs text-black/60 dark:text-white/60">
          Already have an account? <Link href="/login" className="underline">Login</Link>
        </p>
      </form>
    </div>
  );
}


