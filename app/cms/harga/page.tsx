"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { PriceProvider, usePrices } from "../../context/PriceContext";

function HargaForm() {
  const router = useRouter();
  const { prices, updatePrices } = usePrices();
  const [form, setForm] = useState({
    gold24k: prices.gold24k,
    gold23k: prices.gold23k,
    gold22k: prices.gold22k,
    buyback: prices.buyback,
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setForm({
      gold24k: prices.gold24k,
      gold23k: prices.gold23k,
      gold22k: prices.gold22k,
      buyback: prices.buyback,
    });
  }, [prices]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updatePrices(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#1A1A1A] px-4 py-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link href="/cms" className="text-sm text-[#A0A0A0] hover:text-white">
              ← Kembali
            </Link>
            <h1 className="mt-2 text-2xl font-bold text-white">
              Update Harga Emas
            </h1>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-6"
        >
          {saved && (
            <div className="mb-4 rounded-lg bg-[#4ADE80]/10 px-4 py-2 text-sm text-[#4ADE80]">
              Harga berhasil diupdate!
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Harga 24K (per gram)
              </label>
              <input
                type="number"
                value={form.gold24k}
                onChange={(e) =>
                  setForm({ ...form, gold24k: Number(e.target.value) })
                }
                className="w-full rounded-lg border border-[#D4AF37]/20 bg-[#1A1A1A] px-4 py-3 text-white focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Harga 23K (per gram)
              </label>
              <input
                type="number"
                value={form.gold23k}
                onChange={(e) =>
                  setForm({ ...form, gold23k: Number(e.target.value) })
                }
                className="w-full rounded-lg border border-[#D4AF37]/20 bg-[#1A1A1A] px-4 py-3 text-white focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Harga 22K (per gram)
              </label>
              <input
                type="number"
                value={form.gold22k}
                onChange={(e) =>
                  setForm({ ...form, gold22k: Number(e.target.value) })
                }
                className="w-full rounded-lg border border-[#D4AF37]/20 bg-[#1A1A1A] px-4 py-3 text-white focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-white">
                Harga Buyback (per gram)
              </label>
              <input
                type="number"
                value={form.buyback}
                onChange={(e) =>
                  setForm({ ...form, buyback: Number(e.target.value) })
                }
                className="w-full rounded-lg border border-[#D4AF37]/20 bg-[#1A1A1A] px-4 py-3 text-white focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-[#D4AF37] py-3 font-semibold text-[#1A1A1A] transition-all hover:bg-[#D4AF37]/90"
          >
            Update Harga
          </button>
        </form>

        <div className="mt-8 rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-6">
          <h2 className="mb-4 text-lg font-bold text-white">Preview WhatsApp</h2>
          <div className="rounded-lg bg-[#1A1A1A] p-4 font-mono text-sm text-white">
            {`Harga Emas Hari Ini
Toko Emas Intan Krueng Geukueh

Update: ${new Date().toLocaleString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}

24K : Rp ${form.gold24k.toLocaleString("id-ID")}
23K : Rp ${form.gold23k.toLocaleString("id-ID")}
22K : Rp ${form.gold22k.toLocaleString("id-ID")}

Buyback : Rp ${form.buyback.toLocaleString("id-ID")}

Alamat:
Jl. Ramai - Krueng Geukueh

Hubungi:
0823-7121-4400`}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CmsHargaPage() {
  return (
    <PriceProvider>
      <HargaForm />
    </PriceProvider>
  );
}