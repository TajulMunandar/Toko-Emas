"use client";

import { useState } from "react";
import Link from "next/link";
import { PriceProvider, usePrices } from "../context/PriceContext";
import PriceCard from "../components/PriceCard";

const GemIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
);

const CopyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
  </svg>
);

function HargaContent() {
  const { prices, refreshPrices } = usePrices();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [copied, setCopied] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      refreshPrices();
      setIsRefreshing(false);
    }, 1000);
  };

  const message = `Harga Emas Hari Ini
Toko Emas Intan Krueng Geukueh

Update: ${formatDate(prices.lastUpdate)}

24K : Rp ${prices.gold24k.toLocaleString("id-ID")}
23K : Rp ${prices.gold23k.toLocaleString("id-ID")}
22K : Rp ${prices.gold22k.toLocaleString("id-ID")}

Buyback : Rp ${prices.buyback.toLocaleString("id-ID")}

Alamat:
Jl. Ramai - Krueng Geukueh

Hubungi:
0823-7121-4400`;

  const waLink = `https://wa.me/6282371214400?text=${encodeURIComponent(message)}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#1A1A1A] px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <Link href="/" className="mb-2 inline-block text-sm text-[#A0A0A0] hover:text-white">
            ← Kembali
          </Link>
          <h1 className="mb-2 text-3xl font-bold text-white">
            Harga Emas Hari Ini
          </h1>
          <div className="flex items-center justify-center gap-2">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-[#4ADE80]" />
            <span className="text-sm text-[#A0A0A0]">Realtime Update</span>
          </div>
          <p className="mt-2 text-xs text-[#A0A0A0]">
            Update terakhir: {formatDate(prices.lastUpdate)}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            onClick={handleCopy}
            className={`flex items-center gap-2 rounded-full border border-[#D4AF37] px-6 py-3 font-semibold transition-all ${
              copied 
                ? "border-[#4ADE80] bg-[#4ADE80] text-[#1A1A1A]" 
                : "text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1A1A1A]"
            }`}
          >
            <CopyIcon />
            {copied ? "Tersalin!" : "Copy"}
          </button>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white transition-all hover:bg-[#22c55e]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.149-.149.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51-.173-.008-.371-.01.57-.01.198 0 .52.074.792.372.272.297 1.04 1.016 1.04 2.583 0 1.568-1.065 2.875-1.213 3.077-.149.197-.449.699-.94.806-.499.099-1.062.119-1.523.119-.461 0-.902-.025-1.284-.075-.297-.074-.616-.149-.883-.297-.149-.074-.297-.124-.495-.099-.198.025-.38.124-.548.347-.149.223-.593.98-.643 1.054-.05.074-.099.149-.199.248-.095.099-.197.173-.297.297-.099.124-.05.372-.025.52z"/>
            </svg>
            WhatsApp
          </a>
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex items-center gap-2 rounded-full border border-[#A0A0A0] px-6 py-3 font-semibold text-[#A0A0A0] transition-all hover:border-white hover:text-white disabled:opacity-50"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${isRefreshing ? 'animate-spin' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9H20m-1.636-11a8 8 0 010 13.636M20 4l-3 3m0 0l-3-3m3 3V4" />
            </svg>
            Refresh
          </button>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#D4AF37]/20 bg-[#242424]/50 p-6">
            <h3 className="mb-4 text-lg font-bold text-white">Catatan Harga</h3>
            <ul className="space-y-2 text-sm text-[#A0A0A0]">
              <li>• Harga per gram emas murni</li>
              <li>• Harga bersifat inspirasi dan dapat berubah</li>
              <li>• Buyback dengan potongan sesuai kebijakan toko</li>
              <li>• Hubungi kami untuk harga pasti</li>
            </ul>
          </div>
          <div className="rounded-xl border border-[#D4AF37]/20 bg-[#242424]/50 p-6">
            <h3 className="mb-4 text-lg font-bold text-white">Hubungi Kami</h3>
            <ul className="space-y-2 text-sm text-[#A0A0A0]">
              <li>• WhatsApp: 0823-7121-4400</li>
              <li>• Buka: 09.00 - 20.00 WIT</li>
              <li>• Jl. Ramai, Krueng Geukueh</li>
              <li>• Aceh Utara, Aceh</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HargaPage() {
  return (
    <PriceProvider>
      <HargaContent />
    </PriceProvider>
  );
}