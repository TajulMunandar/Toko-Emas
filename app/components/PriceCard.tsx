"use client";

import { useEffect, useState } from "react";

interface PriceCardProps {
  label: string;
  price: number;
  isBuyback?: boolean;
  icon?: React.ReactNode;
  showChange?: boolean;
}

export default function PriceCard({ label, price, isBuyback, icon, showChange }: PriceCardProps) {
  const [displayPrice, setDisplayPrice] = useState(price);
  const [isAnimating, setIsAnimating] = useState(false);
  const [prevPrice, setPrevPrice] = useState(price);

  useEffect(() => {
    if (price !== prevPrice) {
      setIsAnimating(true);
      const diff = price - prevPrice;
      const steps = 20;
      const stepValue = diff / steps;
      let currentStep = 0;

      const interval = setInterval(() => {
        currentStep++;
        setDisplayPrice(prevPrice + stepValue * currentStep);
        if (currentStep >= steps) {
          clearInterval(interval);
          setDisplayPrice(price);
          setIsAnimating(false);
        }
      }, 30);

      setPrevPrice(price);
      return () => clearInterval(interval);
    }
  }, [price, prevPrice]);

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const priceChange = showChange ? price - prevPrice : 0;
  const isUp = priceChange > 0;
  const isDown = priceChange < 0;

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-glass-card p-6 transition-all duration-300 hover:scale-[1.02] hover:border-[#D4AF37]/50 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)] ${
        isBuyback ? "border-[#4ADE80]/20" : ""
      }`}
    >
      <div className="absolute inset-0 gold-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-5" />
      
      <div className="absolute -right-12 -top-12 h-24 w-24 rounded-full bg-[#D4AF37]/5 transition-transform duration-300 group-hover:scale-150" />
      
      <div className="relative">
        <div className="mb-4 flex items-center justify-between">
          <span
            className={`text-sm font-semibold tracking-wider uppercase ${
              isBuyback ? "text-[#4ADE80]" : "text-gold-gradient"
            }`}
          >
            {label}
          </span>
          {icon && (
            <span className={`transition-transform duration-300 group-hover:scale-110 ${
              isBuyback ? "text-[#4ADE80]" : "text-[#D4AF37]"
            }`}>
              {icon}
            </span>
          )}
        </div>
        
        <div
          className={`mb-2 text-2xl font-bold tracking-tight transition-all duration-300 ${
            isAnimating ? "animate-price-change" : ""
          } ${
            isBuyback ? "text-[#4ADE80]" : "text-white"
          }`}
        >
          {formatPrice(displayPrice)}
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-[#A0A0A0]">per gram</span>
          
          {showChange && priceChange !== 0 && (
            <span className={`flex items-center gap-1 text-xs font-medium ${
              isUp ? "text-[#4ADE80]" : "text-red-400"
            }`}>
              {isUp ? "↑" : "↓"} {formatPrice(Math.abs(priceChange))}
            </span>
          )}
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#D4AF37]/0 via-[#D4AF37] to-[#D4AF37]/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  );
}