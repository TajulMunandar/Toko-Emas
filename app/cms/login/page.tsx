"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    await new Promise((r) => setTimeout(r, 500));

    if (username === "admin" && password === "admin") {
      document.cookie = "cms_auth=1; path=/; max-age=86400";
      router.push("/cms");
    } else {
      setError("Username atau password salah");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1A1A1A] px-4">
      <div className="absolute inset-0 gold-gradient opacity-[0.02]" />
      
      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="text-2xl font-bold text-[#D4AF37]">
            Toko Emas Intan
          </Link>
          <p className="mt-2 text-sm text-[#A0A0A0]">CMS Admin</p>
          <p className="mt-1 text-xs text-[#A0A0A0]/60">Demo: admin / admin</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#D4AF37]/20 bg-glass-card p-8"
        >
          <h1 className="mb-6 text-xl font-bold text-white">Login</h1>

          {error && (
            <div className="mb-4 animate-shake rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-400">
              {error}
            </div>
          )}

          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-white">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg border border-[#D4AF37]/20 bg-[#1A1A1A] px-4 py-3 text-white placeholder-[#A0A0A0]/50 focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/30"
              placeholder="Masukkan username"
              autoComplete="username"
            />
          </div>

          <div className="mb-6">
            <label className="mb-2 block text-sm font-medium text-white">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-[#D4AF37]/20 bg-[#1A1A1A] px-4 py-3 text-white placeholder-[#A0A0A0]/50 focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/30"
              placeholder="Masukkan password"
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-gold w-full rounded-lg py-3 font-semibold transition-all hover:scale-[1.02] disabled:opacity-50"
          >
            {loading ? "Loading..." : "Login"}
          </button>
        </form>

        <p className="mt-4 text-center text-xs text-[#A0A0A0]">
          <Link href="/" className="hover:text-white">
            ← Kembali ke Website
          </Link>
        </p>
      </div>
    </div>
  );
}