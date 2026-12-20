import { Link, useLocation } from "wouter";
import { useEffect } from "react";
import { BookOpen, Brain, Home, Shield, FolderOpen, Trophy, FileText, LogOut, Mic, Target, ClipboardCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { title: "Inicio", url: "/", icon: Home },
  { title: "Estudiar", url: "/study", icon: BookOpen },
  { title: "Quizzes", url: "/quiz", icon: Brain },
  { title: "Simulacro", url: "/simulacro", icon: ClipboardCheck },
  { title: "Documentación", url: "/documentacion", icon: FileText },
  { title: "Práctica oral", url: "/practica-oral", icon: Mic },
  { title: "Progreso", url: "/progress", icon: Target },
  { title: "Ranking", url: "/ranking", icon: Trophy },
];

export function AppSidebar() {
  const [location] = useLocation();
  const { role, authDisabled, logout } = useAuth();
  const { isMobile, setOpenMobile } = useSidebar();

  useEffect(() => {
    if (isMobile) setOpenMobile(false);
  }, [location, isMobile, setOpenMobile]);

  return (
    <Sidebar>
      <SidebarHeader className="px-4 py-4">
        <Link href="/">
          <div className="flex items-center gap-2.5 cursor-pointer" data-testid="link-sidebar-home">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Shield className="w-4 h-4 text-primary-foreground" />
            </div>
            <div>
              <span className="font-semibold text-sm tracking-tight">Academia 2-14</span>
              <p className="text-xs text-muted-foreground">Seguros de vida</p>
            </div>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = location === item.url || (item.url !== "/" && location.startsWith(item.url));
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      size="lg"
                      isActive={isActive}
                      data-testid={`link-nav-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <Link href={item.url}>
                        <item.icon className="w-4 h-4" />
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
      <SidebarFooter className="p-3 space-y-2">
        {role === "admin" && (
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                size="lg"
                isActive={location === "/knowledge-base" || location.startsWith("/knowledge-base")}
                data-testid="link-nav-knowledge-base"
              >
                <Link href="/knowledge-base">
                  <FolderOpen className="w-4 h-4" />
                  <span>Base de conocimiento</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        )}
        <div className="flex items-center justify-between gap-2 px-1">
          <span className="text-xs text-muted-foreground">Tema</span>
          <ThemeToggle />
        </div>
        {!authDisabled && (
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start text-muted-foreground"
            onClick={logout}
            data-testid="button-logout"
          >
            <LogOut className="w-3.5 h-3.5 mr-2" />
            Cerrar sesión
          </Button>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
