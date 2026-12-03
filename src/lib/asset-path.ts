const RAW_BASE = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").trim().replace(/\/+$/, "");
export const BASE_PATH = RAW_BASE && RAW_BASE !== "/" ? RAW_BASE : "";

export function withBasePath(path: string): string {
  if (!path) return path;
  if (/^https?:\/\//.test(path) || path.startsWith("data:") || path.startsWith("blob:")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (BASE_PATH && (normalized === BASE_PATH || normalized.startsWith(`${BASE_PATH}/`))) {
    return normalized;
  }
  return `${BASE_PATH}${normalized}`;
}
