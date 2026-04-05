"use client";

import { useState } from "react";
import Link from "next/link";

const kategoriList = ["semua", "cincin", "kalung", "gelang", "anting"];

const produkDummy = [
  { id: 1, nama: "Cincin Kawin 24K", kategori: "cincin", berat: "4 gram", kadar: "999", harga: 4500000, stok: 10 },
  { id: 2, nama: "Cincin Sunat 24K", kategori: "cincin", berat: "3 gram", kadar: "999", harga: 3400000, stok: 15 },
  { id: 3, nama: "Kalung Singa 24K", kategori: "kalung", berat: "10 gram", kadar: "999", harga: 11000000, stok: 5 },
  { id: 4, nama: "Kalung Rantai 23K", kategori: "kalung", berat: "8 gram", kadar: "875", harga: 8500000, stok: 8 },
  { id: 5, nama: "Gelang Tennis 24K", kategori: "gelang", berat: "5 gram", kadar: "999", harga: 5500000, stok: 12 },
  { id: 6, nama: "Gelang Lokomotif 22K", kategori: "gelang", berat: "6 gram", kadar: "750", harga: 5800000, stok: 7 },
  { id: 7, nama: "Anting Kotak 24K", kategori: "anting", berat: "2 gram", kadar: "999", harga: 2200000, stok: 20 },
  { id: 8, nama: "Anting Bulat 23K", kategori: "anting", berat: "1.5 gram", kadar: "875", harga: 1600000, stok: 25 },
];

export default function KatalogPage() {
  const [filter, setFilter] = useState("semua");
  const [copied, setCopied] = useState(false);

  const filteredProduk = filter === "semua" 
    ? produkDummy 
    : produkDummy.filter(p => p.kategori === filter);

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const waLink = (produk: typeof produkDummy[0]) => 
    `https://wa.me/6282371214400?text=${encodeURIComponent(
      `Halo, saya interesados dengan:\n${produk.nama}\nBerat: ${produk.berat}\nKadar: ${produk.kadar}\nHarga: ${formatPrice(produk.harga)}\n\nMohon info lebih lanjut.`
    )}`;

  return (
    <div className="min-h-screen bg-[#1A1A1A] px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold text-white">
            Katalog Produk
          </h1>
          <p className="text-sm text-[#A0A0A0]">
            Koleksi perhiasan emas berkualitas
          </p>
        </div>

        {/* Filter */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {kategoriList.map((kat) => (
            <button
              key={kat}
              onClick={() => setFilter(kat)}
              className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition-all ${
                filter === kat
                  ? "bg-[#D4AF37] text-[#1A1A1A]"
                  : "border border-[#D4AF37]/30 text-[#A0A0A0] hover:border-[#D4AF37] hover:text-white"
              }`}
            >
              {kat}
            </button>
          ))}
        </div>

        {/* Grid Produk */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProduk.map((produk) => (
            <div
              key={produk.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#242424] transition-all hover:border-[#D4AF37]/50"
            >
              <div className="flex h-40 items-center justify-center bg-[#1A1A1A] text-6xl">
                {produk.kategori === "cincin" && "💍"}
                {produk.kategori === "kalung" && "📿"}
                {produk.kategori === "gelang" && "⭕"}
                {produk.kategori === "anting" && "✨"}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="mb-1 font-semibold text-white group-hover:text-[#D4AF37]">
                  {produk.nama}
                </h3>
                <div className="mb-2 flex gap-3 text-xs text-[#A0A0A0]">
                  <span>{produk.berat}</span>
                  <span>{produk.kadar}%</span>
                </div>
                <div className="mt-auto">
                  <div className="mb-2 text-lg font-bold text-[#D4AF37]">
                    {formatPrice(produk.harga)}
                  </div>
                  <div className="mb-3 flex items-center gap-2 text-xs text-[#4ADE80]">
                    <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
                    Stok: {produk.stok}
                  </div>
                  <a
                    href={waLink(produk)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#25D366]/10 px-4 py-2 text-sm font-medium text-[#25D366] transition-all hover:bg-[#25D366] hover:text-white"
                  >
                    Lihat di WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProduk.length === 0 && (
          <div className="py-12 text-center text-[#A0A0A0]">
            Tidak ada produk dalam kategori ini
          </div>
        )}
      </div>
    </div>
  );
}