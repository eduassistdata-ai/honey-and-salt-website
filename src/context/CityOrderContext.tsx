"use client";

import React, { createContext, useContext, useState } from "react";
import { BRANCHES, CityBranch, CityId } from "@/data/brand";
import { MenuItem } from "@/data/menu";

export interface BoxLineItem {
  item: MenuItem;
  quantity: number;
}

interface CityOrderContextValue {
  city: CityId;
  setCity: (city: CityId) => void;
  branch: CityBranch;
  boxItems: BoxLineItem[];
  addToBox: (item: MenuItem) => void;
  removeFromBox: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearBox: () => void;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;
  totalItems: number;
}

const CityOrderContext = createContext<CityOrderContextValue | undefined>(undefined);

export function CityOrderProvider({ children }: { children: React.ReactNode }) {
  const [city, setCity] = useState<CityId>("lahore");
  const [boxItems, setBoxItems] = useState<BoxLineItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const addToBox = (item: MenuItem) => {
    setBoxItems((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    setIsDrawerOpen(true);
  };

  const removeFromBox = (id: string) => {
    setBoxItems((prev) => prev.filter((entry) => entry.item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setBoxItems((prev) =>
      prev
        .map((entry) =>
          entry.item.id === id
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const clearBox = () => setBoxItems([]);

  const totalItems = boxItems.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <CityOrderContext.Provider
      value={{
        city,
        setCity,
        branch: BRANCHES[city],
        boxItems,
        addToBox,
        removeFromBox,
        updateQuantity,
        clearBox,
        isDrawerOpen,
        setIsDrawerOpen,
        totalItems,
      }}
    >
      {children}
    </CityOrderContext.Provider>
  );
}

export function useCityOrder() {
  const context = useContext(CityOrderContext);
  if (!context) {
    throw new Error("useCityOrder must be used within a CityOrderProvider");
  }
  return context;
}
