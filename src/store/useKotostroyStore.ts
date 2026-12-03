"use client";

import { create } from "zustand";
import type { AddonId, FeltColorId, UnitId, WoodFinishId } from "@/data/catalog";

interface KotostroyState {
  unitId: UnitId;
  woodFinish: WoodFinishId;
  feltColor: FeltColorId;
  addons: AddonId[];

  setUnitId: (unitId: UnitId) => void;
  setWoodFinish: (woodFinish: WoodFinishId) => void;
  setFeltColor: (feltColor: FeltColorId) => void;
  toggleAddon: (addonId: AddonId) => void;
}

export const useKotostroyStore = create<KotostroyState>((set) => ({
  unitId: "duplex-d2",
  woodFinish: "walnut",
  feltColor: "graphite",
  addons: [],

  setUnitId: (unitId) => set({ unitId }),
  setWoodFinish: (woodFinish) => set({ woodFinish }),
  setFeltColor: (feltColor) => set({ feltColor }),
  toggleAddon: (addonId) =>
    set((state) => ({
      addons: state.addons.includes(addonId)
        ? state.addons.filter((id) => id !== addonId)
        : [...state.addons, addonId],
    })),
}));
