"use client";

import { create } from "zustand";
import type { AddonId, FeltColorId, UnitId, WoodFinishId } from "@/data/catalog";
import type { LeadRecord } from "@/lib/lead-schema";

export type DefenseTab = "xray" | "crm" | "mediaplan";

interface UtmContext {
  source: string;
  medium: string;
  campaign: string;
}

interface KotostroyState {
  unitId: UnitId;
  woodFinish: WoodFinishId;
  feltColor: FeltColorId;
  addons: AddonId[];
  viewMode: "photo" | "cad";
  lastCreatedLead: LeadRecord | null;
  defenseOpen: boolean;
  defenseTab: DefenseTab;
  xrayEnabled: boolean;
  crmRefreshNonce: number;
  utm: UtmContext;

  setUnitId: (unitId: UnitId) => void;
  setWoodFinish: (woodFinish: WoodFinishId) => void;
  setFeltColor: (feltColor: FeltColorId) => void;
  toggleAddon: (addonId: AddonId) => void;
  setViewMode: (mode: "photo" | "cad") => void;
  setLastCreatedLead: (lead: LeadRecord | null) => void;
  openDefense: (tab?: DefenseTab) => void;
  closeDefense: () => void;
  toggleDefense: () => void;
  setDefenseTab: (tab: DefenseTab) => void;
  setXrayEnabled: (enabled: boolean) => void;
  toggleXray: () => void;
  bumpCrmRefresh: () => void;
  setUtm: (utm: UtmContext) => void;
}

export const useKotostroyStore = create<KotostroyState>((set) => ({
  unitId: "duplex-d2",
  woodFinish: "walnut",
  feltColor: "graphite",
  addons: ["brass-plate"],
  viewMode: "photo",
  lastCreatedLead: null,
  defenseOpen: false,
  defenseTab: "xray",
  xrayEnabled: false,
  crmRefreshNonce: 0,
  utm: { source: "direct", medium: "none", campaign: "party04" },

  setUnitId: (unitId) => set({ unitId, lastCreatedLead: null }),
  setWoodFinish: (woodFinish) => set({ woodFinish, lastCreatedLead: null }),
  setFeltColor: (feltColor) => set({ feltColor, lastCreatedLead: null }),
  toggleAddon: (addonId) =>
    set((state) => ({
      lastCreatedLead: null,
      addons: state.addons.includes(addonId)
        ? state.addons.filter((id) => id !== addonId)
        : [...state.addons, addonId],
    })),
  setViewMode: (viewMode) => set({ viewMode }),
  setLastCreatedLead: (lastCreatedLead) => set({ lastCreatedLead }),
  openDefense: (tab) =>
    set((state) => ({
      defenseOpen: true,
      defenseTab: tab ?? state.defenseTab,
    })),
  closeDefense: () => set({ defenseOpen: false }),
  toggleDefense: () => set((state) => ({ defenseOpen: !state.defenseOpen })),
  setDefenseTab: (defenseTab) => set({ defenseTab }),
  setXrayEnabled: (xrayEnabled) => set({ xrayEnabled }),
  toggleXray: () => set((state) => ({ xrayEnabled: !state.xrayEnabled })),
  bumpCrmRefresh: () => set((state) => ({ crmRefreshNonce: state.crmRefreshNonce + 1 })),
  setUtm: (utm) => set({ utm }),
}));
