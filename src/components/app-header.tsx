import { Link } from "@tanstack/react-router";
import { Bell } from "lucide-react";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { mahasiswa, pengumuman, SEMESTER_AKTIF } from "@/data/simak";

export function AppHeader() {
  const adaPenting = pengumuman.some((p) => p.penting);

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b bg-background/85 px-3 backdrop-blur-md sm:px-6">
      <SidebarTrigger aria-label="Buka atau tutup menu" className="shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-muted-foreground">{SEMESTER_AKTIF}</p>
      </div>
      <Link
        to="/pengumuman"
        aria-label="Lihat pengumuman"
        className="relative flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
      >
        <Bell className="size-[18px]" />
        {adaPenting ? (
          <span className="absolute right-2 top-2 size-2 rounded-full bg-destructive ring-2 ring-background" />
        ) : null}
      </Link>
      <div className="flex shrink-0 items-center gap-2.5">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold leading-tight">{mahasiswa.nama}</p>
          <p className="text-xs leading-tight text-muted-foreground">{mahasiswa.prodi}</p>
        </div>
        <span className="flex size-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
          {mahasiswa.inisial}
        </span>
      </div>
    </header>
  );
}
