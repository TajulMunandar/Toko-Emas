"use client";

import Link from "next/link";

export default function TentangPage() {
  const waLink = "https://wa.me/6282371214400?text=Halo, saya ingin bertanya tentang toko emas";

  return (
    <div className="min-h-screen bg-[#1A1A1A] px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="mb-2 text-3xl font-bold text-white">
            Tentang Kami
          </h1>
          <p className="text-sm text-[#A0A0A0]">
            Toko Emas Intan Krueng Geukueh
          </p>
        </div>

        <div className="space-y-8">
          {/* Tentang */}
          <section className="rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-6">
            <h2 className="mb-4 text-xl font-bold text-white">Tentang Toko</h2>
            <p className="text-sm leading-relaxed text-[#A0A0A0]">
              Toko Emas Intan Krueng Geukueh merupakan toko perhiasan emas terpercaya yang berlokasi di Krueng Geukueh, Aceh Utara. Kami menyediakan berbagai jenis emas berkualitas dengan harga update harian yang transparan. Dengan pengalaman bertahun-tahun, kami berkomitmen untuk memberikan pelayanan terbaik kepada setiap pelanggan.
            </p>
          </section>

          {/* Visi Misi */}
          <section className="rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-6">
            <h2 className="mb-4 text-xl font-bold text-white">Visi & Misi</h2>
            <div className="space-y-4">
              <div>
                <h3 className="mb-2 font-semibold text-[#D4AF37]">Visi</h3>
                <p className="text-sm text-[#A0A0A0]">
                  Menjadi toko emas terpercaya di Aceh Utara dengan harga transparan dan pelayanan terbaik.
                </p>
              </div>
              <div>
                <h3 className="mb-2 font-semibold text-[#D4AF37]">Misi</h3>
                <p className="text-sm text-[#A0A0A0]">
                  Memberikan harga emas yang kompetitif, menjaga kualitas produk, dan memberikan pelayanan yang memuaskan kepada setiap pelanggan.
                </p>
              </div>
            </div>
          </section>

          {/* Layanan */}
          <section className="rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-6">
            <h2 className="mb-4 text-xl font-bold text-white">Layanan</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-lg bg-[#1A1A1A] p-4">
                <span className="text-2xl">💰</span>
                <span className="text-sm font-medium text-white">Jual Emas</span>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-[#1A1A1A] p-4">
                <span className="text-2xl">🔄</span>
                <span className="text-sm font-medium text-white">Tukar Tambah</span>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-[#1A1A1A] p-4">
                <span className="text-2xl">💵</span>
                <span className="text-sm font-medium text-white">Beli Kembali</span>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-[#1A1A1A] p-4">
                <span className="text-2xl">🔧</span>
                <span className="text-sm font-medium text-white">Perbaikan</span>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-[#1A1A1A] p-4">
                <span className="text-2xl">✨</span>
                <span className="text-sm font-medium text-white">Custom Perhiasan</span>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-[#1A1A1A] p-4">
                <span className="text-2xl">🧼</span>
                <span className="text-sm font-medium text-white">Cuci Emas</span>
              </div>
            </div>
          </section>

          {/* Keunggulan */}
          <section className="rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-6">
            <h2 className="mb-4 text-xl font-bold text-white">Keunggulan</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-[#4ADE80]">✓</span>
                <span className="text-sm text-white">Harga realtime selalu update</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#4ADE80]">✓</span>
                <span className="text-sm text-white">Transparan dalam perhitungan</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#4ADE80]">✓</span>
                <span className="text-sm text-white">Emas murni berkualitas</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#4ADE80]">✓</span>
                <span className="text-sm text-white">Lokasi strategis di pusat kota</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#4ADE80]">✓</span>
                <span className="text-sm text-white">Pelayanan Ramah & Profesional</span>
              </div>
            </div>
          </section>

          {/* CTA */}
          <div className="text-center">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-3 font-semibold text-white transition-all hover:bg-[#22c55e]"
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}