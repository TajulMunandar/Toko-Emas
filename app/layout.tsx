import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navigation from "./components/Navigation";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Toko Emas Intan Krueng Geukueh - Harga Emas Realtime",
  description: "Toko Emas Intan Krueng Geukueh - Harga Emas Hari Ini, Jual Beli Emas, Perhiasan 24K 23K 22K, Buyback, Repair, Custom - Aceh Utara",
  keywords: ["toko emas", "harga emas", "perhiasan", "krueng geukueh", "aceh", "buyback", "emas 24k"],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={outfit.variable}>
      <body className="min-h-screen flex flex-col bg-[#1A1A1A]">
        <Navigation />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-[#D4AF37]/10 bg-[#1A1A1A] py-8">
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid gap-8 md:grid-cols-3">
              <div>
                <h3 className="mb-3 text-lg font-bold text-[#D4AF37]">Toko Emas Intan</h3>
                <p className="text-sm text-[#A0A0A0]">
                  Toko perhiasan emas terpercaya di Krueng Geukueh, Aceh Utara. 
                  Menyediakan emas 24K, 23K, 22K dengan harga update harian.
                </p>
              </div>
              <div>
                <h3 className="mb-3 font-semibold text-white">Tautan Cepat</h3>
                <div className="flex flex-col gap-2 text-sm text-[#A0A0A0]">
                  <a href="/harga" className="hover:text-[#D4AF37]">Harga Emas</a>
                  <a href="/katalog" className="hover:text-[#D4AF37]">Katalog</a>
                  <a href="/tentang" className="hover:text-[#D4AF37]">Tentang Kami</a>
                  <a href="/layanan" className="hover:text-[#D4AF37]">Layanan</a>
                </div>
              </div>
              <div>
                <h3 className="mb-3 font-semibold text-white">Kontak</h3>
                <div className="space-y-2 text-sm text-[#A0A0A0]">
                  <p>Jl. Ramai, Krueng Geukueh</p>
                  <p>Aceh Utara, Aceh</p>
                  <a href="https://wa.me/6282371214400" className="text-[#25D366] hover:underline">
                    0823-7121-4400
                  </a>
                  <p>Buka: 09.00 - 20.00 WIT</p>
                </div>
              </div>
            </div>
            <div className="mt-8 border-t border-[#D4AF37]/10 pt-6 text-center text-xs text-[#A0A0A0]">
              © 2026 Toko Emas Intan Krueng Geukueh. All rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}