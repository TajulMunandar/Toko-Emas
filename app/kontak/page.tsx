"use client";

import Link from "next/link";

export default function KontakPage() {
  const waLink = "https://wa.me/6282371214400?text=Halo, saya ingin bertanya";
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.9828!2d97.6!3d5.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1";

  return (
    <div className="min-h-screen bg-[#1A1A1A] px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <Link href="/" className="mb-2 inline-block text-sm text-[#A0A0A0] hover:text-white">
            ← Kembali
          </Link>
          <h1 className="mb-2 text-3xl font-bold text-white">
            Kontak Kami
          </h1>
          <p className="text-sm text-[#A0A0A0]">
            Toko Emas Intan Krueng Geukueh
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <div className="rounded-2xl border border-[#D4AF37]/20 bg-glass-card p-6">
              <h2 className="mb-6 text-lg font-bold text-white">Informasi Kontak</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4AF37]/10">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="mb-1 font-semibold text-white">Alamat</div>
                    <div className="text-sm text-[#A0A0A0]">
                      Jl. Ramai<br />
                      Krueng Geukueh<br />
                      Aceh Utara, Aceh
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#25D366]/10">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.149-.149.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51-.173-.008-.371-.01.57-.01.198 0 .52.074.792.372.272.297 1.04 1.016 1.04 2.583 0 1.568-1.065 2.875-1.213 3.077-.149.197-.449.699-.94.806-.499.099-1.062.119-1.523.119-.461 0-.902-.025-1.284-.075-.297-.074-.616-.149-.883-.297-.149-.074-.297-.124-.495-.099-.198.025-.38.124-.548.347-.149.223-.593.98-.643 1.054-.05.074-.099.149-.199.248-.095.099-.197.173-.297.297-.099.124-.05.372-.025.52z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="mb-1 font-semibold text-white">WhatsApp</div>
                    <a
                      href="https://wa.me/6282371214400"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#25D366] hover:underline"
                    >
                      0823-7121-4400
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F97316]/10">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#F97316]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="mb-1 font-semibold text-white">Jam Buka</div>
                    <div className="text-sm text-[#A0A0A0]">
                      Senin - Minggu: 09.00 - 20.00 WIT
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 font-semibold"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.149-.149.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51-.173-.008-.371-.01.57-.01.198 0 .52.074.792.372.272.297 1.04 1.016 1.04 2.583 0 1.568-1.065 2.875-1.213 3.077-.149.197-.449.699-.94.806-.499.099-1.062.119-1.523.119-.461 0-.902-.025-1.284-.075-.297-.074-.616-.149-.883-.297-.149-.074-.297-.124-.495-.099-.198.025-.38.124-.548.347-.149.223-.593.98-.643 1.054-.05.074-.099.149-.199.248-.095.099-.197.173-.297.297-.099.124-.05.372-.025.52z"/>
              </svg>
              Hubungi WhatsApp
            </a>
          </div>

          <div className="rounded-2xl border border-[#D4AF37]/20 bg-glass-card p-6">
            <h2 className="mb-4 text-lg font-bold text-white">Lokasi</h2>
            <div className="mb-4 overflow-hidden rounded-xl bg-[#1A1A1A]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.9828!2d97.6!3d5.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!5e0!4m-5!1m0!1l1!1m0!1l0!1"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              />
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=5.1,97.6"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[#D4AF37] px-6 py-3 font-semibold text-[#D4AF37] transition-all hover:bg-[#D4AF37] hover:text-[#1A1A1A]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              Buka di Google Maps
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}