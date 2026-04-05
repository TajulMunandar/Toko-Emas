"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const initialStok = [
  { id: 1, nama: "Cincin Kawin 24K", masuk: 5, keluar: 2, total: 10 },
  { id: 2, nama: "Cincin Sunat 24K", masuk: 0, keluar: 1, total: 15 },
  { id: 3, nama: "Kalung Singa 24K", masuk: 2, keluar: 0, total: 5 },
  { id: 4, nama: "Kalung Rantai 23K", masuk: 0, keluar: 0, total: 8 },
  { id: 5, nama: "Gelang Tennis 24K", masuk: 3, keluar: 1, total: 12 },
  { id: 6, nama: "Gelang Lokomotif 22K", masuk: 0, keluar: 0, total: 7 },
  { id: 7, nama: "Anting Kotak 24K", masuk: 0, keluar: 5, total: 20 },
  { id: 8, nama: "Anting Bulat 23K", masuk: 10, keluar: 2, total: 25 },
];

export default function CmsStokPage() {
  const router = useRouter();
  const [isAuth, setIsAuth] = useState(false);
  const [stok, setStok] = useState(initialStok);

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

  const totalMasuk = stok.reduce((acc, s) => acc + s.masuk, 0);
  const totalKeluar = stok.reduce((acc, s) => acc + s.keluar, 0);
  const totalStok = stok.reduce((acc, s) => acc + s.total, 0);

  return (
    <div className="min-h-screen bg-[#1A1A1A] px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link href="/cms" className="text-sm text-[#A0A0A0] hover:text-white">
              ← Kembali
            </Link>
            <h1 className="mt-2 text-2xl font-bold text-white">Kelola Stok</h1>
          </div>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[#4ADE80]/20 bg-[#242424] p-4">
            <div className="text-xs text-[#A0A0A0]">Stok Masuk</div>
            <div className="text-2xl font-bold text-[#4ADE80]">{totalMasuk}</div>
          </div>
          <div className="rounded-xl border border-[#F97316]/20 bg-[#242424] p-4">
            <div className="text-xs text-[#A0A0A0]">Stok Keluar</div>
            <div className="text-2xl font-bold text-[#F97316]">{totalKeluar}</div>
          </div>
          <div className="rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-4">
            <div className="text-xs text-[#A0A0A0]">Total Stok</div>
            <div className="text-2xl font-bold text-[#D4AF37]">{totalStok}</div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#D4AF37]/20 bg-[#242424]">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#D4AF37]/20 text-sm text-[#A0A0A0]">
                <th className="px-4 py-3 font-medium">Produk</th>
                <th className="px-4 py-3 font-medium">Masuk</th>
                <th className="px-4 py-3 font-medium">Keluar</th>
                <th className="px-4 py-3 font-medium">Total</th>
              </tr>
            </thead>
            <tbody>
              {stok.map((s) => (
                <tr
                  key={s.id}
                  className="border-b border-[#D4AF37]/10 text-sm text-white"
                >
                  <td className="px-4 py-3 font-medium">{s.nama}</td>
                  <td className="px-4 py-3 text-[#4ADE80]">+{s.masuk}</td>
                  <td className="px-4 py-3 text-[#F97316]">-{s.keluar}</td>
                  <td className="px-4 py-3 text-[#D4AF37]">{s.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}