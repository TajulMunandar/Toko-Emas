"use client";

import { usePrices } from "../context/PriceContext";

const mockHistory = [
  { day: "Sen", price: 1480000 },
  { day: "Sel", price: 1490000 },
  { day: "Rab", price: 1495000 },
  { day: "Kam", price: 1500000 },
  { day: "Jum", price: 1510000 },
  { day: "Sab", price: 1515000 },
  { day: "Min", price: 1500000 },
];

export default function PriceChart() {
  const { prices } = usePrices();
  const currentPrice = prices.gold24k;

  return (
    <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#242424] p-6">
      <h3 className="mb-4 text-sm font-medium text-[#A0A0A0]">
        Tren Harga 24K (7 Hari Terakhir)
      </h3>
      <div className="flex h-32 items-end justify-between gap-2">
        {mockHistory.map((data, index) => {
          const height = (data.price / 1550000) * 100;
          const isToday = index === mockHistory.length - 1;
          return (
            <div key={data.day} className="flex flex-1 flex-col items-center gap-2">
              <div
                className={`w-full rounded-t transition-all duration-500 ${
                  isToday
                    ? "bg-[#D4AF37] gold-glow"
                    : "bg-[#D4AF37]/30"
                }`}
                style={{ height: `${height}%`, minHeight: "8px" }}
              />
              <span className="text-xs text-[#A0A0A0]">{data.day}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-between text-xs">
        <span className="text-[#A0A0A0]">
          Harga saat ini:{" "}
          <span className="font-semibold text-white">
            Rp {currentPrice.toLocaleString("id-ID")}
          </span>
        </span>
        <span className="rounded-full bg-[#F97316]/20 px-2 py-1 text-[#F97316]">
          Demo Data
        </span>
      </div>
    </div>
  );
}