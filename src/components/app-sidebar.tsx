import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowLeftRight,
  CalendarDays,
  CalendarRange,
  ClipboardList,
  GraduationCap,
  LayoutDashboard,
  Megaphone,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { mahasiswa } from "@/data/simak";

const menu = [
  { judul: "Dashboard", url: "/", ikon: LayoutDashboard },
  { judul: "Jadwal Perkuliahan", url: "/jadwal", ikon: CalendarDays },
  { judul: "Pengumuman Dosen", url: "/pengumuman", ikon: Megaphone },
  { judul: "Perubahan Jadwal", url: "/perubahan-jadwal", ikon: ArrowLeftRight },
  { judul: "Daftar Tugas", url: "/tugas", ikon: ClipboardList },
  { judul: "Kalender Akademik", url: "/kalender", ikon: CalendarRange },
] as const;

export function AppSidebar() {
  const { setOpenMobile } = useSidebar();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-3">
        <Link
          to="/"
          onClick={() => setOpenMobile(false)}
          className="flex items-center gap-3 rounded-lg p-1 outline-hidden focus-visible:ring-2 focus-visible:ring-sidebar-ring"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <GraduationCap className="size-5" />
          </span>
          <span className="min-w-0 group-data-[collapsible=icon]:hidden">
            <span className="block text-base font-bold leading-tight tracking-wide text-sidebar-accent-foreground">
              SIMAK
            </span>
            <span className="block truncate text-[11px] leading-tight text-sidebar-foreground/70">
              Sistem Informasi Akademik
            </span>
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/60">Menu utama</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {menu.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.url}
                    tooltip={item.judul}
                    className="h-10 data-[active=true]:bg-sidebar-primary data-[active=true]:font-semibold data-[active=true]:text-sidebar-primary-foreground"
                  >
                    <Link to={item.url} onClick={() => setOpenMobile(false)}>
                      <item.ikon />
                      <span>{item.judul}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3">
        <div className="flex items-center gap-3 rounded-lg bg-sidebar-accent p-2.5 group-data-[collapsible=icon]:hidden">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sidebar-primary text-xs font-bold text-sidebar-primary-foreground">
            {mahasiswa.inisial}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-sidebar-accent-foreground">
              {mahasiswa.nama}
            </p>
            <p className="truncate text-xs text-sidebar-foreground/70">NIM {mahasiswa.nim}</p>
          </div>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
