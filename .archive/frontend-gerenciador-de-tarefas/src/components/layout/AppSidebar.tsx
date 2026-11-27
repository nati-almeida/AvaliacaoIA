import { Link, useRouterState } from "@tanstack/react-router";
import { CalendarDays, CircleCheckBig, LayoutDashboard, ListTodo, Plus } from "lucide-react";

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
  useSidebar,
} from "@/components/ui/sidebar";
import { APP_NAME, APP_TAGLINE, DEMO_NOTICE } from "@/lib/brand";
import { useTasks } from "@/lib/tasks/store";

export const NAV_ITEMS = [
  { title: "Visão geral", to: "/", icon: LayoutDashboard },
  { title: "Minhas tarefas", to: "/tarefas", icon: ListTodo },
  { title: "Calendário", to: "/calendario", icon: CalendarDays },
] as const;

export function AppSidebar() {
  const { setOpenMobile, isMobile } = useSidebar();
  const { openCreate } = useTasks();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const closeOnMobile = () => isMobile && setOpenMobile(false);

  return (
    <Sidebar collapsible="icon" aria-label="Menu principal">
      <SidebarHeader className="gap-3 p-3">
        <div className="flex items-center gap-2.5 px-1 py-1 group-data-[collapsible=icon]:px-0">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <CircleCheckBig className="size-[18px]" aria-hidden="true" />
          </span>
          <div className="min-w-0 group-data-[collapsible=icon]:hidden">
            <p className="truncate text-[15px] font-semibold leading-tight text-foreground">{APP_NAME}</p>
            <p className="truncate text-xs text-muted-foreground">{APP_TAGLINE}</p>
          </div>
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Nova tarefa"
              onClick={() => {
                closeOnMobile();
                openCreate();
              }}
              className="h-10 justify-center bg-primary font-medium text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground group-data-[collapsible=icon]:justify-center"
            >
              <Plus aria-hidden="true" />
              <span>Nova tarefa</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navegação</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {NAV_ITEMS.map((item) => {
                const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
                return (
                  <SidebarMenuItem key={item.to}>
                    <SidebarMenuButton asChild isActive={active} tooltip={item.title} className="h-10">
                      <Link to={item.to} onClick={closeOnMobile} aria-current={active ? "page" : undefined}>
                        <item.icon aria-hidden="true" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3 group-data-[collapsible=icon]:hidden">
        <p className="rounded-lg border border-dashed bg-card px-3 py-2 text-xs leading-relaxed text-muted-foreground">
          {DEMO_NOTICE}
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
