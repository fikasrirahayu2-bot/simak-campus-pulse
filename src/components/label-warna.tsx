import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const WARNA = {
  netral: "bg-muted text-muted-foreground",
  biru: "bg-secondary text-sky-strong",
  navy: "bg-primary text-primary-foreground",
  hijau: "bg-success/10 text-success",
  kuning: "bg-warning/12 text-warning",
  merah: "bg-destructive/10 text-destructive",
} as const;

export type Warna = keyof typeof WARNA;

export function LabelWarna({
  warna,
  children,
  className,
}: {
  warna: Warna;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        WARNA[warna],
        className,
      )}
    >
      {children}
    </span>
  );
}
