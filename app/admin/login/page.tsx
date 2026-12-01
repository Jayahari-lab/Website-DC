"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setError(
        "Supabase is not configured. Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to sign in."
      );
      setLoading(false);
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setError(signInError.message);
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F8F3] px-4 py-12">
      <div className="w-full max-w-md space-y-6 rounded-3xl border border-[#DDE1D5] bg-white p-8 shadow-sm">
        <div className="space-y-2">
          <Badge tone="ink">DC Growth Staff</Badge>
          <h1 className="text-2xl font-bold text-[#0D1728]">Staff sign in</h1>
          <p className="text-sm text-[#4A5568]">
            Sign in with your invited DC Growth staff credentials.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-[#FECACA] bg-[#FEE2E2] p-3.5 text-sm text-[#991B1B]"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-sm font-semibold text-[#0D1728]"
            >
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#C2C8B8] px-3.5 py-2.5 text-sm text-[#0D1728]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-sm font-semibold text-[#0D1728]"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#C2C8B8] px-3.5 py-2.5 text-sm text-[#0D1728]"
            />
          </div>

          <Button
            type="submit"
            variant="ink"
            size="lg"
            disabled={loading}
            className="w-full"
          >
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </form>

        <div className="border-t border-[#ECEEE6] pt-4 text-center text-xs text-[#4A5568]">
          <Link href="/" className="underline hover:text-[#0D1728]">
            ← Return to public website
          </Link>
        </div>
      </div>
    </div>
  );
}
