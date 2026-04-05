"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const statCards = [
  { label: "Harga Hari Ini", nilai: "1.500.000", unit: "24K", color: "text-[#D4AF37]" },
  { label: "Jumlah Produk", nilai: "24", unit: "item", color: "text-white" },
  { label: "Total Stok", nilai: "156", unit: "gram", color: "text-white" },
  { label: "Update Terakhir", nilai: "16.10", unit: "WIT", color: "text-[#4ADE80]" },
];

const menuItems = [
  { href: "/cms/harga", icon: "💰", label: "Kelola Harga" },
  { href: "/cms/produk", icon: "💍", label: "Kelola Produk" },
  { href: "/cms/stok", icon: "📦", label: "Kelola Stok" },
  { href: "/cms/kategori", icon: "📂", label: "Kategori" },
  { href: "/cms/whatsapp", icon: "💬", label: "WhatsApp" },
];

export default function CmsDashboard() {
  const router = useRouter();
  const [isAuth, setIsAuth] = useState(false);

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

  const handleLogout = () => {
    document.cookie = "cms_auth=; path=/; max-age=0";
    router.push("/cms/login");
  };

  if (!isAuth) return null;

  return (
    <div className="min-h-screen bg-[#1A1A1A] px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            <p className="text-sm text-[#A0A0A0]">CMS Admin - Toko Emas Intan</p>
          </div>
          <div className="flex gap-4">
            <Link
              href="/"
              className="text-sm text-[#A0A0A0] hover:text-white"
            >
              Lihat Website
            </Link>
            <button
              onClick={handleLogout}
              className="text-sm text-red-400 hover:text-red-300"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((stat, i) => (
            <div
              key={i}
              className="rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-4"
            >
              <div className="text-xs text-[#A0A0A0]">{stat.label}</div>
              <div className={`text-2xl font-bold ${stat.color}`}>
                {stat.nilai}
                <span className="ml-1 text-sm font-normal text-[#A0A0A0]">
                  {stat.unit}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Menu */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {menuItems.map((menu, i) => (
            <Link
              key={i}
              href={menu.href}
              className="group flex items-center gap-4 rounded-xl border border-[#D4AF37]/20 bg-[#242424] p-6 transition-all hover:border-[#D4AF37]/50"
            >
              <span className="text-3xl">{menu.icon}</span>
              <span className="font-medium text-white group-hover:text-[#D4AF37]">
                {menu.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}