"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@kalamediacreative.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const json = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(json.error || "Login gagal.");
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#03040C] px-5">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl">
        <div className="mb-8 flex flex-col items-center text-center">
          <img
            src="/images/2026_05_main-navbar_logo-kmc-login_1.webp"
            alt="Kala Media Creative"
            className="h-10 w-auto object-contain"
          />
          <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#998058]/40 bg-[#998058]/15 text-[#998058]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-4 font-heading text-2xl font-bold text-white">CMS Admin Login</h1>
          <p className="mt-1 text-sm text-[#ADADAD]">
            Masuk untuk mengelola konten Kala Media Creative.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-400">
              {error}
            </div>
          )}

          <div>
            <label className="mb-1.5 block font-ui text-xs font-semibold uppercase tracking-wider text-[#998058]">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white outline-none focus:border-[#998058]"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-ui text-xs font-semibold uppercase tracking-wider text-[#998058]">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password admin"
              className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white outline-none focus:border-[#998058]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-full bg-[#998058] py-3.5 font-ui text-sm font-bold text-white transition hover:bg-[#b89c6f] disabled:opacity-60"
          >
            {loading ? "Memproses..." : "Masuk ke Dashboard"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#ADADAD]">
          Default: <code className="text-white/80">admin@kalamediacreative.com</code> /{" "}
          <code className="text-white/80">kalaadmin2026</code>
        </p>
      </div>
    </div>
  );
}
