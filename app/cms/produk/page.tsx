"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const initialProduk = [
  { id: 1, nama: "Cincin Kawin 24K", kategori: "cincin", berat: "4", kadar: "999", harga: 4500000, stok: 10 },
  { id: 2, nama: "Cincin Sunat 24K", kategori: "cincin", berat: "3", kadar: "999", harga: 3400000, stok: 15 },
  { id: 3, nama: "Kalung Singa 24K", kategori: "kalung", berat: "10", kadar: "999", harga: 11000000, stok: 5 },
  { id: 4, nama: "Kalung Rantai 23K", kategori: "kalung", berat: "8", kadar: "875", harga: 8500000, stok: 8 },
  { id: 5, nama: "Gelang Tennis 24K", kategori: "gelang", berat: "5", kadar: "999", harga: 5500000, stok: 12 },
  { id: 6, nama: "Gelang Lokomotif 22K", kategori: "gelang", berat: "6", kadar: "750", harga: 5800000, stok: 7 },
  { id: 7, nama: "Anting Kotak 24K", kategori: "anting", berat: "2", kadar: "999", harga: 2200000, stok: 20 },
  { id: 8, nama: "Anting Bulat 23K", kategori: "anting", berat: "1.5", kadar: "875", harga: 1600000, stok: 25 },
];

export default function CmsProdukPage() {
  const router = useRouter();
  const [isAuth, setIsAuth] = useState(false);
  const [products, setProducts] = useState(initialProduk);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    nama: "",
    kategori: "cincin",
    berat: "",
    kadar: "999",
    harga: 0,
    stok: 0,
  });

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
    const newId = Math.max(...products.map(p => p.id)) + 1;
    setProducts([...products, { ...form, id: newId }]);
    setForm({
      nama: "",
      kategori: "cincin",
      berat: "",
      kadar: "999",
      harga: 0,
      stok: 0,
    });
    setShowForm(false);
  };

  const handleDelete = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#1A1A1A] px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link href="/cms" className="text-sm text-[#A0A0A0] hover:text-white">
              ← Kembali
            </Link>
            <h1 className="mt-2 text-2xl font-bold text-white">Kelola Produk</h1>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="rounded-lg bg-[#D4AF37] px-6 py-2 font-semibold text-[#1A1A1A]"
          >
            {showForm ? "Batal" : "+ Tambah Produk"}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mb-8 rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-6"
          >
            <h2 className="mb-4 text-lg font-bold text-white">Tambah Produk Baru</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-white">
                  Nama Produk
                </label>
                <input
                  type="text"
                  value={form.nama}
                  onChange={(e) => setForm({ ...form, nama: e.target.value })}
                  className="w-full rounded-lg border border-[#D4AF37]/20 bg-[#1A1A1A] px-4 py-3 text-white focus:border-[#D4AF37] focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-white">
                  Kategori
                </label>
                <select
                  value={form.kategori}
                  onChange={(e) => setForm({ ...form, kategori: e.target.value })}
                  className="w-full rounded-lg border border-[#D4AF37]/20 bg-[#1A1A1A] px-4 py-3 text-white focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="cincin">Cincin</option>
                  <option value="kalung">Kalung</option>
                  <option value="gelang">Gelang</option>
                  <option value="anting">Anting</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-white">
                  Berat (gram)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={form.berat}
                  onChange={(e) => setForm({ ...form, berat: e.target.value })}
                  className="w-full rounded-lg border border-[#D4AF37]/20 bg-[#1A1A1A] px-4 py-3 text-white focus:border-[#D4AF37] focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-white">
                  Kadar
                </label>
                <select
                  value={form.kadar}
                  onChange={(e) => setForm({ ...form, kadar: e.target.value })}
                  className="w-full rounded-lg border border-[#D4AF37]/20 bg-[#1A1A1A] px-4 py-3 text-white focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="999">24K (999)</option>
                  <option value="875">23K (875)</option>
                  <option value="750">22K (750)</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-white">
                  Harga (Rp)
                </label>
                <input
                  type="number"
                  value={form.harga}
                  onChange={(e) => setForm({ ...form, harga: Number(e.target.value) })}
                  className="w-full rounded-lg border border-[#D4AF37]/20 bg-[#1A1A1A] px-4 py-3 text-white focus:border-[#D4AF37] focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-white">
                  Stok
                </label>
                <input
                  type="number"
                  value={form.stok}
                  onChange={(e) => setForm({ ...form, stok: Number(e.target.value) })}
                  className="w-full rounded-lg border border-[#D4AF37]/20 bg-[#1A1A1A] px-4 py-3 text-white focus:border-[#D4AF37] focus:outline-none"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="mt-6 w-full rounded-lg bg-[#D4AF37] py-3 font-semibold text-[#1A1A1A]"
            >
              Simpan Produk
            </button>
          </form>
        )}

        <div className="overflow-x-auto rounded-xl border border-[#D4AF37]/20 bg-[#242424]">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#D4AF37]/20 text-sm text-[#A0A0A0]">
                <th className="px-4 py-3 font-medium">Nama</th>
                <th className="px-4 py-3 font-medium">Kategori</th>
                <th className="px-4 py-3 font-medium">Berat</th>
                <th className="px-4 py-3 font-medium">Kadar</th>
                <th className="px-4 py-3 font-medium">Harga</th>
                <th className="px-4 py-3 font-medium">Stok</th>
                <th className="px-4 py-3 font-medium">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-[#D4AF37]/10 text-sm text-white"
                >
                  <td className="px-4 py-3 font-medium">{p.nama}</td>
                  <td className="px-4 py-3 capitalize">{p.kategori}</td>
                  <td className="px-4 py-3">{p.berat}g</td>
                  <td className="px-4 py-3">{p.kadar}</td>
                  <td className="px-4 py-3">
                    Rp {p.harga.toLocaleString("id-ID")}
                  </td>
                  <td className="px-4 py-3">{p.stok}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}