"use client";

import Link from "next/link";
import { PriceProvider, usePrices } from "./context/PriceContext";
import PriceCard from "./components/PriceCard";

const GemIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
);

const ArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const produkItems = [
  { nama: "Cincin", icon: "💍", href: "/katalog?kategori=cincin" },
  { nama: "Kalung", icon: "📿", href: "/katalog?kategori=kalung" },
  { nama: "Gelang", icon: "⭕", href: "/katalog?kategori=gelang" },
  { nama: "Anting", icon: "✨", href: "/katalog?kategori=anting" },
];

const keunggulanItems = [
  { icon: "⚡", title: "Harga Update Harian", desc: "Harga emas diupdate setiap pagi kerja" },
  { icon: "📱", title: "Cek Harga Online", desc: "Tak perlu tanya WhatsApp, cek sendiri" },
  { icon: "💬", title: "Chat Langsung", desc: "Respons cepat via WhatsApp" },
  { icon: "📍", title: "Lokasi Jelas", desc: "Jl. Ramai Krueng Geukueh" },
];

function HomeContent() {
  const { prices } = usePrices();

  const waLink = `https://wa.me/6282371214400?text=${encodeURIComponent(
    "Halo Toko Emas Intan, saya ingin bertanya tentang harga emas"
  )}`;

  return (
    <div className="min-h-screen bg-[#1A1A1A]">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="absolute inset-0 gold-gradient opacity-[0.03]" />
        <div className="absolute -left-32 -top-32 h-64 w-64 rounded-full bg-[#D4AF37]/10 blur-3xl" />
        <div className="absolute -right-32 -bottom-32 h-64 w-64 rounded-full bg-[#D4AF37]/5 blur-3xl" />
        
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 flex items-center justify-center gap-2">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-[#4ADE80]" />
            <span className="text-sm font-medium tracking-wider text-[#A0A0A0]">
              KRUENG GEUKUEH, ACEH UTARA
            </span>
          </div>
          
          <h1 className="mb-4 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            Toko Emas Intan
          </h1>
          
          <p className="mb-8 animate-float text-xl text-[#A0A0A0] md:text-2xl">
            Harga Emas Realtime Krueng Geukueh
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/cms/harga"
              className="btn-gold group flex items-center gap-2 rounded-full px-8 py-3 font-semibold"
            >
              Lihat Harga
              <ArrowIcon />
            </Link>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 px-8 py-3 font-semibold text-[#D4AF37] transition-all hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform group-hover:scale-110" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.149-.149.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51-.173-.008-.371-.01.57-.01.198 0 .52.074.792.372.272.297 1.04 1.016 1.04 2.583 0 1.568-1.065 2.875-1.213 3.077-.149.197-.449.699-.94.806-.499.099-1.062.119-1.523.119-.461 0-.902-.025-1.284-.075-.297-.074-.616-.149-.883-.297-.149-.074-.297-.124-.495-.099-.198.025-.38.124-.548.347-.149.223-.593.98-.643 1.054-.05.074-.099.149-.199.248-.095.099-.197.173-.297.297-.099.124-.05.372-.025.52z"/>
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-[#D4AF37]/10 bg-[#242424]/30 px-4 py-8">
        <div className="mx-auto max-w-4xl">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4ADE80]/10">
                <span className="text-xl">✓</span>
              </div>
              <span className="text-sm font-medium text-white">Harga Realtime</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4ADE80]/10">
                <span className="text-xl">✓</span>
              </div>
              <span className="text-sm font-medium text-white">Buyback Langsung</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4ADE80]/10">
                <span className="text-xl">✓</span>
              </div>
              <span className="text-sm font-medium text-white">Terima Perbaikan</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4ADE80]/10">
                <span className="text-xl">✓</span>
              </div>
              <span className="text-sm font-medium text-white">Emas Asli Terpercaya</span>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <h2 className="mb-3 text-2xl font-bold text-white md:text-3xl">
              Harga Emas Hari Ini
            </h2>
            <div className="flex items-center justify-center gap-2">
              <span className="h-2 w-2 animate-pulse-dot rounded-full bg-[#4ADE80]" />
              <span className="text-sm text-[#A0A0A0]">Update Otomatis</span>
            </div>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2">
            <PriceCard label="24K" price={prices.gold24k} />
            <PriceCard label="23K" price={prices.gold23k} />
            <PriceCard label="22K" price={prices.gold22k} />
            <PriceCard label="Buyback" price={prices.buyback} isBuyback />
          </div>
          
          <div className="mt-12 rounded-2xl border border-[#D4AF37]/20 bg-[#242424]/50 p-6">
            <h3 className="mb-4 text-sm font-medium text-[#A0A0A0]">
              Tren Harga 24K (7 Hari Terakhir)
            </h3>
            <div className="flex h-24 items-end justify-between gap-2">
              {[
                { day: "Sen", price: 1480000 },
                { day: "Sel", price: 1490000 },
                { day: "Rab", price: 1495000 },
                { day: "Kam", price: 1500000 },
                { day: "Jum", price: 1510000 },
                { day: "Sab", price: 1515000 },
                { day: "Min", price: prices.gold24k },
              ].map((data, index) => {
                const height = (data.price / 1550000) * 100;
                const isToday = index === 6;
                return (
                  <div key={data.day} className="flex flex-1 flex-col items-center gap-2">
                    <div
                      className={`w-full rounded-t transition-all duration-500 ${
                        isToday ? "bg-[#D4AF37]" : "bg-[#D4AF37]/30"
                      }`}
                      style={{ height: `${height}%`, minHeight: "4px" }}
                    />
                    <span className="text-xs text-[#A0A0A0]">{data.day}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#D4AF37]/10 bg-[#242424]/20 px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-10 text-center text-2xl font-bold text-white md:text-3xl">
            Keunggulan Kami
          </h2>
          
          <div className="grid gap-4 md:grid-cols-2">
            {keunggulanItems.map((item, i) => (
              <div
                key={i}
                className="card-hover group flex items-start gap-4 rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-5"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <span className="text-2xl transition-transform duration-300 group-hover:scale-110">
                  {item.icon}
                </span>
                <div>
                  <h3 className="mb-1 text-base font-semibold text-white group-hover:text-[#D4AF37]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A0A0A0]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-center text-2xl font-bold text-white md:text-3xl">
            Katalog Produk
          </h2>
          <p className="mb-10 text-center text-[#A0A0A0]">
            Koleksi perhiasan emas berkualitas
          </p>
          
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {produkItems.map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className="card-hover group flex flex-col items-center rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-6"
              >
                <span className="mb-4 text-5xl transition-transform duration-300 group-hover:scale-110">
                  {item.icon}
                </span>
                <span className="font-semibold text-white group-hover:text-[#D4AF37]">
                  {item.nama}
                </span>
              </Link>
            ))}
          </div>
          
          <div className="mt-10 text-center">
            <Link
              href="/katalog"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37] px-6 py-2 text-sm font-medium text-[#D4AF37] transition-all hover:bg-[#D4AF37] hover:text-[#1A1A1A]"
            >
              Lihat Semua Produk
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[#D4AF37]/10 bg-gradient-to-b from-[#242424]/30 to-transparent px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-2xl font-bold text-white">
            Butuh Informasi Lebih?
          </h2>
          <p className="mb-8 text-[#A0A0A0]">
            Hubungi kami via WhatsApp untuk pertanyaan tentang harga emas atau produk
          </p>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center gap-2 rounded-full px-8 py-3 font-semibold"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.149-.149.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51-.173-.008-.371-.01.57-.01.198 0 .52.074.792.372.272.297 1.04 1.016 1.04 2.583 0 1.568-1.065 2.875-1.213 3.077-.149.197-.449.699-.94.806-.499.099-1.062.119-1.523.119-.461 0-.902-.025-1.284-.075-.297-.074-.616-.149-.883-.297-.149-.074-.297-.124-.495-.099-.198.025-.38.124-.548.347-.149.223-.593.98-.643 1.054-.05.074-.099.149-.199.248-.095.099-.197.173-.297.297-.099.124-.05.372-.025.52z"/>
            </svg>
            Hubungi Kami
          </a>
        </div>
      </section>
    </div>
  );
}

export default function Home() {
  return (
    <PriceProvider>
      <HomeContent />
    </PriceProvider>
  );
}