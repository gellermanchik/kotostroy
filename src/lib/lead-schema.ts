import { z } from "zod";
import { computeConfigPrice, type AddonId, type FeltColorId, type UnitId, type WoodFinishId } from "@/data/catalog";

export const LEAD_STATUSES = ["new", "confirmed", "workshop", "settled"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  new: "Новый",
  confirmed: "Подтверждён",
  workshop: "В цеху",
  settled: "Заселён",
};

const CONTACT_TG_REGEX = /^@[a-zA-Z0-9_]{4,32}$/;
const CONTACT_PHONE_REGEX = /^(\+7|7|8)?[\s\-()]*\d{3}[\s\-()]*\d{3}[\s\-()]*\d{2}[\s\-()]*\d{2}$/;
const UTM_SAFE_REGEX = /^[a-zA-Z0-9._-]{0,64}$/;
const NO_CONTROL_CHARS = /^[^\x00-\x1F\x7F]+$/;

export const createLeadSchema = z.object({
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
  unitId: z.enum(["studio-m1", "duplex-d2", "penthouse-p3"]),
  woodFinish: z.enum(["birch", "walnut", "oak"]),
  feltColor: z.enum(["oat", "graphite", "terracotta"]),
  addons: z.array(z.enum(["brass-plate", "sisal-refill", "apt-engraving"])).max(3).default([]),
  utmSource: z.string().trim().regex(UTM_SAFE_REGEX).optional().default("direct"),
  utmMedium: z.string().trim().regex(UTM_SAFE_REGEX).optional().default("none"),
  utmCampaign: z.string().trim().regex(UTM_SAFE_REGEX).optional().default("party04"),
  website: z.string().max(0, "Недопустимое поле").optional().default(""),
});

export const patchLeadSchema = z.object({
  status: z.enum(LEAD_STATUSES),
});

export type CreateLeadInput = z.infer<typeof createLeadSchema>;

export interface LeadRecord {
  id: string;
  lotCode: string;
  contractNumber: string;
  createdAt: string;
  ownerName: string;
  catName: string;
  contact: string;
  unitId: UnitId;
  woodFinish: WoodFinishId;
  feltColor: FeltColorId;
  addons: AddonId[];
  totalPrice: number;
  status: LeadStatus;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
}

export interface LeadsSummary {
  totalCount: number;
  totalRevenue: number;
  byStatus: Record<LeadStatus, number>;
}

export function calculateAuthoritativeTotal(unitId: UnitId, addons: AddonId[]): number {
  return computeConfigPrice(unitId, addons);
}
