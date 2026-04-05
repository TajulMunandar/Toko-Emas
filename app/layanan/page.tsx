"use client";

export default function LayananPage() {
  const layanan = [
    {
      icon: "💵",
      title: "Buyback",
      deskripsi: "Kami membeli kembali emas dengan harga kompetitif. Proses cepat dan transparan.",
    },
    {
      icon: "💰",
      title: "Jual Emas",
      deskripsi: "Jual beli emas dengan harga pasar terkini. Emas murni 24K, 23K, 22K.",
    },
    {
      icon: "🔧",
      title: "Repair Emas",
      deskripsi: "Perbaikan perhiasan emas seperti solder, poles, dan restorasi.",
    },
    {
      icon: "✨",
      title: "Custom Emas",
      deskripsi: "Buat perhiasan sesuai keinginan. Desain custom sesuai request.",
    },
    {
      icon: "🧼",
      title: "Cuci Emas",
      deskripsi: "Membersihkan perhiasan emas agar kembali kinclong seperti baru.",
    },
    {
      icon: "🔄",
      title: "Tukar Tambah",
      deskripsi: "Tukar emas lama dengan emas baru dengan tambah biaya sesuai harga pasar.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#1A1A1A] px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="mb-2 text-3xl font-bold text-white">
            Layanan Kami
          </h1>
          <p className="text-sm text-[#A0A0A0]">
            Berbagai layanan untuk kebutuhan perhiasan emas Anda
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {layanan.map((item, index) => (
            <div
              key={index}
              className="group flex flex-col rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-6 transition-all hover:border-[#D4AF37]/50"
            >
              <div className="mb-4 text-4xl">{item.icon}</div>
              <h3 className="mb-2 text-lg font-semibold text-white group-hover:text-[#D4AF37]">
                {item.title}
              </h3>
              <p className="text-sm text-[#A0A0A0]">{item.deskripsi}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-6">
          <h2 className="mb-4 text-xl font-bold text-white">Catatan</h2>
          <ul className="space-y-2 text-sm text-[#A0A0A0]">
            <li>• Harga buyback dan jual emas mengikuti harga pasar harian</li>
            <li>• Repair dan custom memerlukan waktu 3-7 hari kerja</li>
            <li>• Semua transaksi dilayani dengan jelas dan transparan</li>
            <li>• Hubungi kami via WhatsApp untuk info lebih lanjut</li>
          </ul>
        </div>
      </div>
    </div>
  );
}