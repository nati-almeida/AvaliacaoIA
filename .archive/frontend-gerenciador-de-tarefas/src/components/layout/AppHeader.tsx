import { useRouterState } from "@tanstack/react-router";
import { FlaskConical } from "lucide-react";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { APP_NAME, DEMO_NOTICE } from "@/lib/brand";

import { NAV_ITEMS } from "./AppSidebar";

export function AppHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const current = NAV_ITEMS.find((i) => (i.to === "/" ? pathname === "/" : pathname.startsWith(i.to)));

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-2 border-b bg-background/90 px-3 backdrop-blur sm:px-4">
      <SidebarTrigger className="size-10" aria-label="Abrir ou recolher o menu" />
      <div className="h-5 w-px bg-border" aria-hidden="true" />
      <p className="truncate text-sm">
        <span className="font-semibold md:hidden">{APP_NAME}</span>
        <span className="hidden text-muted-foreground md:inline">{APP_NAME} /</span>{" "}
        <span className="hidden font-medium md:inline">{current?.title}</span>
      </p>
      <p
        className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-dashed bg-card px-2.5 py-1 text-xs text-muted-foreground"
        title={DEMO_NOTICE}
      >
        <FlaskConical className="size-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">{DEMO_NOTICE}</span>
        <span className="sm:hidden">Protótipo · dados demonstrativos</span>
      </p>
    </header>
  );
}
