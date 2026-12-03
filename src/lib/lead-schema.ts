import { z } from "zod";
import {
  computeBundleTotals,
  computeConfigPrice,
  computeDeliveryCost,
  isFreeDeliveryCart,
  type AddonId,
  type DeliveryMode,
  type FeltColorId,
  type ProductId,
  type UnitId,
  type WoodFinishId,
} from "@/data/catalog";

export const LEAD_STATUSES = ["new", "confirmed", "workshop", "settled"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const REQUEST_TYPES = ["order", "showroom", "callback"] as const;
export type RequestType = (typeof REQUEST_TYPES)[number];

const PRODUCT_ID_VALUES = [
  "studio-m1",
  "duplex-d2",
  "penthouse-p3",
  "wall-viaduct",
  "wall-loggia",
  "wall-prospekt",
  "floor-nisha",
  "window-lounger",
  "care-sisal",
  "care-felt",
  "care-subscription",
] as const;

const ADDON_VALUES = ["brass-plate", "sisal-refill", "apt-engraving"] as const;

const CONTACT_TG_REGEX = /^@[a-zA-Z0-9_]{4,32}$/;
const CONTACT_PHONE_REGEX = /^(\+7|7|8)?[\s\-()]*\d{3}[\s\-()]*\d{3}[\s\-()]*\d{2}[\s\-()]*\d{2}$/;
const NO_CONTROL_CHARS = /^[^\x00-\x1F\x7F]+$/;

function utmField(fallback: string) {
  return z
    .string()
    .transform((val) => val.replace(/[\x00-\x1F\x7F]/g, "").trim().slice(0, 64) || fallback)
    .catch(fallback);
}

const cartItemSchema = z.object({
  productId: z.enum(PRODUCT_ID_VALUES),
  woodFinish: z.enum(["birch", "walnut", "oak"]),
  feltColor: z.enum(["oat", "graphite", "terracotta"]),
  addons: z.array(z.enum(ADDON_VALUES)).max(3).optional().default([]),
  quantity: z.number().int().min(1).max(10),
});

export const createLeadSchema = z.object({
  requestType: z.enum(REQUEST_TYPES).optional().default("order"),
  ownerName: z
    .string()
    .trim()
    .min(2, "Укажите имя от 2 символов")
    .max(80, "Имя слишком длинное")
    .regex(NO_CONTROL_CHARS, "Имя содержит недопустимые символы"),
  catName: z
    .string()
    .trim()
    .min(1, "Укажите кличку главного жильца")
    .max(60, "Кличка слишком длинная")
    .regex(NO_CONTROL_CHARS, "Кличка содержит недопустимые символы"),
  contact: z
    .string()
    .trim()
    .min(4, "Укажите телефон или Telegram @username")
    .max(80, "Контакт слишком длинный")
    .refine(
      (val) => CONTACT_TG_REGEX.test(val) || CONTACT_PHONE_REGEX.test(val),
      "Формат: +7 (999) 000-00-00 или @username"
    ),
  deliveryMode: z.enum(["moscow", "sdek", "showroom"]).optional().default("moscow"),
  comment: z
    .string()
    .trim()
    .max(300, "Комментарий до 300 символов")
    .optional()
    .default("")
    .transform((val) => val.replace(/[\x00-\x1F\x7F]/g, " ").trim()),
  unitId: z.enum(["studio-m1", "duplex-d2", "penthouse-p3"]).optional().default("duplex-d2"),
  woodFinish: z.enum(["birch", "walnut", "oak"]).optional().default("walnut"),
  feltColor: z.enum(["oat", "graphite", "terracotta"]).optional().default("graphite"),
  addons: z.array(z.enum(ADDON_VALUES)).max(3).default([]),
  items: z.array(cartItemSchema).max(20).optional().default([]),
  utmSource: utmField("direct"),
  utmMedium: utmField("none"),
  utmCampaign: utmField("party04"),
  website: z.string().max(0, "Недопустимое поле").optional().default(""),
});

export type CreateLeadInput = z.infer<typeof createLeadSchema>;

export interface LeadItemSnapshot {
  productId: ProductId;
  woodFinish: WoodFinishId;
  feltColor: FeltColorId;
  addons: AddonId[];
  quantity: number;
}

export interface LeadRecord {
  id: string;
  requestType: RequestType;
  lotCode: string;
  contractNumber: string;
  createdAt: string;
  ownerName: string;
  catName: string;
  contact: string;
  deliveryMode: DeliveryMode;
  comment: string;
  unitId: UnitId;
  woodFinish: WoodFinishId;
  feltColor: FeltColorId;
  addons: AddonId[];
  items: LeadItemSnapshot[];
  itemsSubtotal: number;
  discountRub: number;
  deliveryCostRub: number;
  totalPrice: number;
  status: LeadStatus;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
}

export function calculateAuthoritativeOrder(input: CreateLeadInput): {
  itemsSubtotal: number;
  discountRub: number;
  deliveryCostRub: number;
  totalPrice: number;
} {
  if (input.requestType !== "order") {
    return { itemsSubtotal: 0, discountRub: 0, deliveryCostRub: 0, totalPrice: 0 };
  }
  if (input.items.length > 0) {
    const totals = computeBundleTotals(input.items);
    const deliveryCostRub = computeDeliveryCost(
      input.deliveryMode,
      totals.finalTotal,
      isFreeDeliveryCart(input.items)
    );
    return {
      itemsSubtotal: totals.finalTotal,
      discountRub: totals.discountRub,
      deliveryCostRub,
      totalPrice: totals.finalTotal + deliveryCostRub,
    };
  }
  const itemsSubtotal = computeConfigPrice(input.unitId, input.addons);
  const deliveryCostRub = computeDeliveryCost(input.deliveryMode, itemsSubtotal);
  return {
    itemsSubtotal,
    discountRub: 0,
    deliveryCostRub,
    totalPrice: itemsSubtotal + deliveryCostRub,
  };
}
