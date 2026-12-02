"use client";

import { useState } from "react";

export const PAY_METHODS = [
  { id: "bkash", label: "বিকাশ", logo: "/bkash.png" },
  { id: "nagad", label: "নগদ", logo: "/nagad.png" },
  { id: "rocket", label: "রকেট", logo: "/rocket.png" },
] as const;

export type PayMethod = (typeof PAY_METHODS)[number]["id"];

type WalletNumbers = { bkash_number?: string; nagad_number?: string; rocket_number?: string };

export function payMethodLabel(method?: string) {
  return PAY_METHODS.find((item) => item.id === method)?.label || "";
}

export function payNumber(event: WalletNumbers, method: string) {
  if (method === "bkash") return (event.bkash_number || "").trim();
  if (method === "nagad") return (event.nagad_number || "").trim();
  if (method === "rocket") return (event.rocket_number || "").trim();
  return "";
}

/** Wallets the organizer gave a number for; all of them if none was given yet. */
export function offeredMethods(event: WalletNumbers) {
  const offered = PAY_METHODS.filter((item) => payNumber(event, item.id));
  return offered.length > 0 ? offered : PAY_METHODS;
}

/** The wallet's logo, or its name when the logo file is missing. */
export function WalletLogo({ method }: { method: (typeof PAY_METHODS)[number] }) {
  const [broken, setBroken] = useState(false);
  if (broken) return <span className="text-base font-bold">{method.label}</span>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={method.logo} alt={method.label} className="h-9 w-auto max-w-full object-contain" onError={() => setBroken(true)} />;
}
