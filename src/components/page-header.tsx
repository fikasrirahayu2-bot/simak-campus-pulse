import type { ReactNode } from "react";

export function PageHeader({
  judul,
  deskripsi,
  aksi,
}: {
  judul: string;
  deskripsi: string;
  aksi?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{judul}</h1>
        <p className="mt-1 text-sm text-muted-foreground sm:text-base">{deskripsi}</p>
      </div>
      {aksi ? <div className="shrink-0">{aksi}</div> : null}
    </div>
  );
}
