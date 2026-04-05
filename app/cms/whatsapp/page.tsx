"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { PriceProvider, usePrices } from "../../context/PriceContext";

const defaultTemplate = `MINGGU
16.SYAWAL.1447
05.APRIL.2026

● Harga Beli Emas Murni AA Rp. 7.450.000  Per Mayam

● Harga Jual Emas Murni AA Rp.7.300.000 Per Mayam

● Harga Beli Emas London A Rp.7.150.000 Per Mayam

● Harga Jual Emas London A Rp.7.000.000 Per Mayam

Instagram
https://www.instagram.com/toko.emas.intan_kr.geuukueh?igsh=MXJzczdsMmNvdXVwcQ==

TIK TOK
https://www.tiktok.com/@tokoemasintan_kr.geukueh?_t=ZS-8vPImHxhKpc&_r=1

YOUTUBE
https://youtube.com/@tokoemasintankruenggeukueh2121?si=8sqGtjUN6WsVt1us

WHATSApp
Kirim pesan ke TOKO EMAS INTAN KRUENG GEUKUEH di WhatsApp.
https://wa.me/6282371214400

NOMOR REKENING INI SEMUA ATAS NAMA ZAMAKH SYARI

BANK ACEH  03502432121212

BSI    6321212121

BCA   7780135861

MANDIRI  1050020307751

BRI     557901008995508

BCA SYARIAH 8881113065

SEABANK  901993153486

⛔HATI² PENIPUAN⛔

MENG ATAS NAMA KAN TOKO EMAS INTAN KRUENG GEUKUEH●

💡INGAT !!!
RAKENING BANK TOKO EMAS INTAN KRUENG GEUKUEH HANYA ATAS NAMA : ZAMAKH SYARI

📳 Nomor Hp & WhatsApp Yang Resmi Toko Emas Intan 📞 082371214400
Selain Nomor ini Di Luar Tanggung Jawab Kami 🙏

📍TOKO EMAS INTAN
KRUENG GEUKUEH●
Jalan Ramai Keude Krueng Geukueh
➡️https://maps.app.goo.gl/Bjcsu9TPNcBbQY9c8

▶️Note : Harga ini khusus untuk toko kami.
Jangan sampai terjadi kesalapahaman.
Bisa Jadi Beda toko Beda Harga.
Di kerenakan Ongkos Untuk Tukang Buat Emas Nya Beda².
Sekian Dan Terimbursilah 🫰

JAM OPERASIONAL TOKO EMAS INTAN KRUENG GEUKUEH.
BUKA SETIAP HARI,
●● BUKA 09.00 WIB  ●●TUTUP 17.30 WIB`;

const variables = [
  { key: "{tanggal}", label: "Tanggal Update" },
  { key: "{harga24k}", label: "Harga 24K" },
  { key: "{harga23k}", label: "Harga 23K" },
  { key: "{harga22k}", label: "Harga 22K" },
  { key: "{hargabuyback}", label: "Harga Buyback" },
  { key: "{hargabeli}", label: "Harga Beli" },
  { key: "{hargajual}", label: "Harga Jual" },
  { key: "{namatoko}", label: "Nama Toko" },
  { key: "{alamat}", label: "Alamat" },
  { key: "{phone}", label: "Nomor WA" },
  { key: "{maplink}", label: "Link Maps" },
];

function CmsWhatsAppContent() {
  const router = useRouter();
  const { prices } = usePrices();
  const [isAuth, setIsAuth] = useState(false);
  const [copied, setCopied] = useState(false);
  const [template, setTemplate] = useState(defaultTemplate);
  const [previewMode, setPreviewMode] = useState(true);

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

  useEffect(() => {
    const saved = localStorage.getItem("wa_template");
    if (saved) setTemplate(saved);
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatPrice = (value: number) => {
    return value.toLocaleString("id-ID");
  };

  const generateMessage = (tmpl: string) => {
    return tmpl
      .replace(/{tanggal}/g, formatDate(prices.lastUpdate))
      .replace(/{harga24k}/g, formatPrice(prices.gold24k))
      .replace(/{harga23k}/g, formatPrice(prices.gold23k))
      .replace(/{harga22k}/g, formatPrice(prices.gold22k))
      .replace(/{hargabuyback}/g, formatPrice(prices.buyback))
      .replace(/{hargabeli}/g, formatPrice(prices.gold24k))
      .replace(/{hargajual}/g, formatPrice(prices.buyback))
      .replace(/{namatoko}/g, "Toko Emas Intan Krueng Geukueh")
      .replace(/{alamat}/g, "Jl. Ramai - Krueng Geukueh")
      .replace(/{phone}/g, "0823-7121-4400")
      .replace(/{maplink}/g, "https://maps.app.goo.gl/Bjcsu9TPNcBbQY9c8");
  };

  const message = generateMessage(template);
  const waLink = `https://wa.me/6282371214400?text=${encodeURIComponent(message)}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveTemplate = () => {
    localStorage.setItem("wa_template", template);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInsertVar = (varKey: string) => {
    setTemplate(template + varKey);
  };

  const handleReset = () => {
    setTemplate(defaultTemplate);
    localStorage.removeItem("wa_template");
  };

  return (
    <div className="min-h-screen bg-[#1A1A1A] px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link href="/cms" className="text-sm text-[#A0A0A0] hover:text-white">
              ← Kembali
            </Link>
            <h1 className="mt-2 text-2xl font-bold text-white">WhatsApp Generator</h1>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-3">
          <button
            onClick={handleCopy}
            className={`flex items-center gap-2 rounded-lg border border-[#D4AF37] px-6 py-3 font-semibold transition-all ${
              copied 
                ? "border-[#4ADE80] bg-[#4ADE80] text-[#1A1A1A]" 
                : "text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1A1A1A]"
            }`}
          >
            {copied ? "Tersalin!" : "Copy Pesan"}
          </button>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 font-semibold text-white transition-all hover:bg-[#22c55e]"
          >
            Kirim WhatsApp
          </a>
          <button
            onClick={() => setPreviewMode(!previewMode)}
            className="flex items-center gap-2 rounded-lg border border-[#A0A0A0] px-6 py-3 font-semibold text-[#A0A0A0] transition-all hover:border-white hover:text-white"
          >
            {previewMode ? "Edit Template" : "Lihat Preview"}
          </button>
        </div>

        {previewMode ? (
          <div className="rounded-2xl border border-[#D4AF37]/20 bg-glass-card p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-[#A0A0A0]">Preview Pesan</span>
              <span className="flex items-center gap-1 rounded-full bg-[#4ADE80]/10 px-2 py-1 text-xs text-[#4ADE80]">
                <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-[#4ADE80]" />
                Live
              </span>
            </div>
            <div className="overflow-hidden rounded-xl bg-[#1A1A1A] p-4">
              <pre className="whitespace-pre-wrap font-mono text-sm text-white">{message}</pre>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm text-[#A0A0A0]">Pilih Variabel</span>
                <button
                  onClick={handleReset}
                  className="text-xs text-red-400 hover:text-red-300"
                >
                  Reset
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {variables.map((v) => (
                  <button
                    key={v.key}
                    onClick={() => handleInsertVar(v.key)}
                    className="rounded-lg bg-[#1A1A1A] px-3 py-1.5 text-xs text-[#D4AF37] hover:bg-[#D4AF37]/20 transition-colors"
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-[#A0A0A0]">Template Pesan</span>
                <button
                  onClick={handleSaveTemplate}
                  className="text-xs text-[#4ADE80] hover:text-[#4ADE80]/80"
                >
                  Simpan Template
                </button>
              </div>
              <textarea
                value={template}
                onChange={(e) => setTemplate(e.target.value)}
                className="w-full rounded-lg border border-[#D4AF37]/20 bg-[#1A1A1A] px-4 py-3 font-mono text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                rows={12}
                placeholder="Template pesan WhatsApp..."
              />
              <p className="mt-2 text-xs text-[#A0A0A0]">
                Gunakan variabel seperti {"{harga24k}"}, {"{tanggal}"} untuk nilai dinamis
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CmsWhatsAppPage() {
  return (
    <PriceProvider>
      <CmsWhatsAppContent />
    </PriceProvider>
  );
}