"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const initialKategori = [
  { id: 1, nama: "Cincin", icon: "💍", jumlah: 15 },
  { id: 2, nama: "Kalung", icon: "📿", jumlah: 8 },
  { id: 3, nama: "Gelang", icon: "⭕", jumlah: 12 },
  { id: 4, nama: "Anting", icon: "✨", jumlah: 20 },
  { id: 5, nama: "Liontin", icon: "🔶", jumlah: 5 },
  { id: 6, nama: "Gigi", icon: "🦷", jumlah: 3 },
];

export default function CmsKategoriPage() {
  const router = useRouter();
  const [isAuth, setIsAuth] = useState(false);
  const [kategori, setKategori] = useState(initialKategori);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ nama: "", icon: "💍" });

  useEffect(() => {
    const cookies = document.cookie.split(";").reduce((acc, c) => {
      const [k, v] = c.trim().split("=");
      acc[k] = v;
      return acc;
    }, {} as Record<string, string>);
    
    if (cookies["cms_auth"] !== "1") {
      router.push("/cms/login");
    } else {
      setIsAuth(true);
    }
  }, [router]);

  if (!isAuth) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = Math.max(...kategori.map(k => k.id)) + 1;
    setKategori([...kategori, { ...form, id: newId, jumlah: 0 }]);
    setForm({ nama: "", icon: "💍" });
    setShowForm(false);
  };

  const handleDelete = (id: number) => {
    setKategori(kategori.filter(k => k.id !== id));
  };

  const totalProduk = kategori.reduce((acc, k) => acc + k.jumlah, 0);

  return (
    <div className="min-h-screen bg-[#1A1A1A] px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link href="/cms" className="text-sm text-[#A0A0A0] hover:text-white">
              ← Kembali
            </Link>
            <h1 className="mt-2 text-2xl font-bold text-white">Kelola Kategori</h1>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-gold rounded-lg px-6 py-2 font-semibold"
          >
            {showForm ? "Batal" : "+ Tambah Kategori"}
          </button>
        </div>

        <div className="mb-6 rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-4">
          <div className="text-xs text-[#A0A0A0]">Total Produk Semua Kategori</div>
          <div className="text-2xl font-bold text-[#D4AF37]">{totalProduk}</div>
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mb-6 rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-6"
          >
            <h2 className="mb-4 text-lg font-bold text-white">Tambah Kategori Baru</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-white">
                  Nama Kategori
                </label>
                <input
                  type="text"
                  value={form.nama}
                  onChange={(e) => setForm({ ...form, nama: e.target.value })}
                  className="w-full rounded-lg border border-[#D4AF37]/20 bg-[#1A1A1A] px-4 py-3 text-white focus:border-[#D4AF37] focus:outline-none"
                  placeholder="Contoh: Cincin"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-white">
                  Icon (Emoji)
                </label>
                <input
                  type="text"
                  value={form.icon}
                  onChange={(e) => setForm({ ...form, icon: e.target.value })}
                  className="w-full rounded-lg border border-[#D4AF37]/20 bg-[#1A1A1A] px-4 py-3 text-white focus:border-[#D4AF37] focus:outline-none text-2xl"
                  placeholder="💍"
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-6 w-full rounded-lg bg-[#D4AF37] py-3 font-semibold text-[#1A1A1A]"
            >
              Simpan Kategori
            </button>
          </form>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {kategori.map((k) => (
            <div
              key={k.id}
              className="flex items-center justify-between rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-4"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{k.icon}</span>
                <div>
                  <div className="font-medium text-white">{k.nama}</div>
                  <div className="text-sm text-[#A0A0A0]">{k.jumlah} produk</div>
                </div>
              </div>
              <button
                onClick={() => handleDelete(k.id)}
                className="text-sm text-red-400 hover:text-red-300"
              >
                Hapus
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}