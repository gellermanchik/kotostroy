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

export type ActiveModal =
  | null
  | { type: "product"; productId: ProductId }
  | { type: "quiz" }
  | { type: "certificates" }
  | { type: "showroom"; initialMode?: "showroom" | "callback" }
  | { type: "lightbox"; index: number };

export type CheckoutSource = "cart" | "configurator";

interface KotostroyState {
  unitId: UnitId;
  woodFinish: WoodFinishId;
  feltColor: FeltColorId;
  addons: AddonId[];

  cartItems: CartItem[];
  cartOpen: boolean;
  activeModal: ActiveModal;
  checkoutSource: CheckoutSource;

  setUnitId: (unitId: UnitId) => void;
  setWoodFinish: (woodFinish: WoodFinishId) => void;
  setFeltColor: (feltColor: FeltColorId) => void;
  toggleAddon: (addonId: AddonId) => void;
  setCheckoutSource: (source: CheckoutSource) => void;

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

function buildCartItemKey(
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
  woodFinish: "walnut",
  feltColor: "graphite",
  addons: [],

  cartItems: [],
  cartOpen: false,
  activeModal: null,
  checkoutSource: "configurator",

  setUnitId: (unitId) => set({ unitId }),
  setWoodFinish: (woodFinish) => set({ woodFinish }),
  setFeltColor: (feltColor) => set({ feltColor }),
  toggleAddon: (addonId) =>
    set((state) => ({
      addons: state.addons.includes(addonId)
        ? state.addons.filter((id) => id !== addonId)
        : [...state.addons, addonId],
    })),
  setCheckoutSource: (checkoutSource) => set({ checkoutSource }),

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
        checkoutSource: "cart",
        cartOpen: opts?.openDrawer ?? false,
        activeModal: opts?.openDrawer ? null : state.activeModal,
      };
    }),

  updateCartQuantity: (key, delta) =>
    set((state) => {
      const nextItems = state.cartItems
        .map((item) =>
          item.key === key ? { ...item, quantity: Math.min(10, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0);
      return {
        cartItems: nextItems,
        checkoutSource: nextItems.length === 0 ? "configurator" : state.checkoutSource,
      };
    }),

  removeFromCart: (key) =>
    set((state) => {
      const nextItems = state.cartItems.filter((item) => item.key !== key);
      return {
        cartItems: nextItems,
        checkoutSource: nextItems.length === 0 ? "configurator" : state.checkoutSource,
      };
    }),

  clearCart: () => set({ cartItems: [], checkoutSource: "configurator" }),
  setCartOpen: (cartOpen) =>
    set((state) => ({
      cartOpen,
      activeModal: cartOpen ? null : state.activeModal,
    })),

  openModal: (activeModal) => set({ activeModal, cartOpen: false }),
  closeModal: () => set({ activeModal: null }),
}));
