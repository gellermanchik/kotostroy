"use client";

import { create } from "zustand";
import {
  getProductById,
  type AddonId,
  type FeltColorId,
  type ProductId,
  type UnitId,
  type WoodFinishId,
} from "@/data/catalog";

export interface CartItem {
  key: string;
  productId: ProductId;
  woodFinish: WoodFinishId;
  feltColor: FeltColorId;
  addons: AddonId[];
  quantity: number;
}

export type InfoModalTab = "showroom" | "callback" | "certificates" | "team";

export type ActiveModal =
  | null
  | { type: "product"; productId: ProductId }
  | { type: "quiz" }
  | { type: "info"; tab: InfoModalTab };

interface KotostroyState {
  unitId: UnitId;
  woodFinish: WoodFinishId;
  feltColor: FeltColorId;
  addons: AddonId[];
  catNameDraft: string;

  cartItems: CartItem[];
  cartOpen: boolean;
  activeModal: ActiveModal;

  setUnitId: (unitId: UnitId) => void;
  setWoodFinish: (woodFinish: WoodFinishId) => void;
  setFeltColor: (feltColor: FeltColorId) => void;
  setFinishPair: (woodFinish: WoodFinishId, feltColor: FeltColorId) => void;
  toggleAddon: (addonId: AddonId) => void;
  setCatNameDraft: (name: string) => void;

  addToCart: (
    productId: ProductId,
    opts?: {
      woodFinish?: WoodFinishId;
      feltColor?: FeltColorId;
      addons?: AddonId[];
      openDrawer?: boolean;
    }
  ) => void;
  updateCartQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  setCartOpen: (open: boolean) => void;

  openModal: (modal: Exclude<ActiveModal, null>) => void;
  closeModal: () => void;
}

export function buildCartItemKey(
  productId: ProductId,
  wood: WoodFinishId,
  felt: FeltColorId,
  addons: AddonId[]
): string {
  const product = getProductById(productId);
  const sortedAddons = Array.from(new Set(addons)).sort().join("+");
  if (product.finishMode === "none") {
    return sortedAddons ? `${productId}__${sortedAddons}` : productId;
  }
  if (product.finishMode === "felt") {
    return sortedAddons ? `${productId}__${felt}__${sortedAddons}` : `${productId}__${felt}`;
  }
  return sortedAddons
    ? `${productId}__${wood}__${felt}__${sortedAddons}`
    : `${productId}__${wood}__${felt}`;
}

export const useKotostroyStore = create<KotostroyState>((set) => ({
  unitId: "duplex-d2",
  woodFinish: "birch",
  feltColor: "oat",
  addons: [],
  catNameDraft: "",

  cartItems: [],
  cartOpen: false,
  activeModal: null,

  setUnitId: (unitId) => set({ unitId }),
  setWoodFinish: (woodFinish) => set({ woodFinish }),
  setFeltColor: (feltColor) => set({ feltColor }),
  setFinishPair: (woodFinish, feltColor) => set({ woodFinish, feltColor }),
  toggleAddon: (addonId) =>
    set((state) => ({
      addons: state.addons.includes(addonId)
        ? state.addons.filter((id) => id !== addonId)
        : [...state.addons, addonId],
    })),
  setCatNameDraft: (catNameDraft) => set({ catNameDraft }),

  addToCart: (productId, opts) =>
    set((state) => {
      const wood = opts?.woodFinish ?? state.woodFinish;
      const felt = opts?.feltColor ?? state.feltColor;
      const itemAddons = Array.from(new Set(opts?.addons ?? []));
      const key = buildCartItemKey(productId, wood, felt, itemAddons);
      const existing = state.cartItems.find((item) => item.key === key);

      const nextItems = existing
        ? state.cartItems.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.min(10, item.quantity + 1) }
              : item
          )
        : [
            ...state.cartItems,
            { key, productId, woodFinish: wood, feltColor: felt, addons: itemAddons, quantity: 1 },
          ];

      return {
        cartItems: nextItems,
        cartOpen: opts?.openDrawer ?? false,
        activeModal: opts?.openDrawer ? null : state.activeModal,
      };
    }),

  updateCartQuantity: (key, delta) =>
    set((state) => ({
      cartItems: state.cartItems
        .map((item) =>
          item.key === key ? { ...item, quantity: Math.min(10, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0),
    })),

  removeFromCart: (key) =>
    set((state) => ({
      cartItems: state.cartItems.filter((item) => item.key !== key),
    })),

  clearCart: () => set({ cartItems: [] }),
  setCartOpen: (cartOpen) =>
    set((state) => ({
      cartOpen,
      activeModal: cartOpen ? null : state.activeModal,
    })),

  openModal: (activeModal) => set({ activeModal, cartOpen: false }),
  closeModal: () => set({ activeModal: null }),
}));
