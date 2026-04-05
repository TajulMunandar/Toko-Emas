"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Prices {
  gold24k: number;
  gold23k: number;
  gold22k: number;
  buyback: number;
  lastUpdate: string;
}

interface PriceContextType {
  prices: Prices;
  updatePrices: (newPrices: Partial<Prices>) => void;
  refreshPrices: () => void;
}

const defaultPrices: Prices = {
  gold24k: 1500000,
  gold23k: 1437500,
  gold22k: 1375000,
  buyback: 1400000,
  lastUpdate: new Date().toISOString(),
};

const PriceContext = createContext<PriceContextType | undefined>(undefined);

export function PriceProvider({ children }: { children: ReactNode }) {
  const [prices, setPrices] = useState<Prices>(defaultPrices);

  useEffect(() => {
    const stored = localStorage.getItem("gold-prices");
    if (stored) {
      setPrices(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("gold-prices", JSON.stringify(prices));
  }, [prices]);

  const updatePrices = (newPrices: Partial<Prices>) => {
    setPrices((prev) => ({
      ...prev,
      ...newPrices,
      lastUpdate: new Date().toISOString(),
    }));
  };

  const refreshPrices = () => {
    setPrices((prev) => ({
      ...prev,
      lastUpdate: new Date().toISOString(),
    }));
  };

  return (
    <PriceContext.Provider value={{ prices, updatePrices, refreshPrices }}>
      {children}
    </PriceContext.Provider>
  );
}

export function usePrices() {
  const context = useContext(PriceContext);
  if (!context) {
    throw new Error("usePrices must be used within PriceProvider");
  }
  return context;
}