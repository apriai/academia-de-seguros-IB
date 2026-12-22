import { Link, useLocation } from "wouter";
import { useEffect, useState } from "react";
import { LogOut, Menu, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { SearchDialog } from "@/components/search-dialog";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const primaryNav = [
  { title: "Ruta", url: "/", testId: "link-nav-ruta" },
  { title: "Estudiar", url: "/study", testId: "link-nav-estudiar" },
  { title: "Quizzes", url: "/quiz", testId: "link-nav-quizzes" },
  { title: "Simulacro", url: "/simulacro", testId: "link-nav-simulacro" },
  { title: "Voz IA", url: "/practica-oral", testId: "link-nav-voz-ia" },
  { title: "Guías", url: "/documentacion", testId: "link-nav-guias" },
  { title: "Progreso", url: "/progress", testId: "link-nav-progreso" },
];

function isActive(location: string, url: string) {
  if (url === "/") return location === "/";
  return location === url || location.startsWith(`${url}/`);
}

function NavPill({
  href,
  active,
  testId,
  children,
  onClick,
  className,
}: {
  href: string;
  active: boolean;
  testId: string;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <Link href={href} onClick={onClick} className={cn(className?.includes("w-full") && "block w-full")}>
      <span
        data-testid={testId}
        className={cn(
          "inline-flex items-center rounded-full px-3 text-[13px] tracking-[-0.01em] transition-colors",
          active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground",
          className,
        )}
      >
        {children}
      </span>
    </Link>
  );
}

export function TopNav() {
  const [location, setLocation] = useLocation();
  const { role, authDisabled, logout } = useAuth();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  const secondary = [
    { title: "Ranking", url: "/ranking", testId: "link-nav-ranking" },
    ...(role === "admin"
      ? [{ title: "Base de conocimiento", url: "/knowledge-base", testId: "link-nav-knowledge-base" }]
      : []),
  ];

  return (
    <header className="sticky top-0 z-40 h-[58px] border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link href="/">
          <span className="flex items-center gap-2.5" data-testid="link-sidebar-home">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-primary text-[10px] font-semibold tracking-[-0.04em] text-primary-foreground">
              14
            </span>
            <span className="text-sm font-semibold tracking-[-0.03em]">Academia 2-14</span>
          </span>
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 lg:flex">
          {primaryNav.map((item) => (
            <NavPill
              key={item.url}
              href={item.url}
              active={isActive(location, item.url)}
              testId={item.testId}
              className="h-8"
            >
              {item.title}
            </NavPill>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <SearchDialog />
          <ThemeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="hidden h-8 w-8 lg:inline-flex"
                data-testid="button-nav-more"
                aria-label="Más"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 rounded-xl p-1.5">
              {secondary.map((item) => (
                <DropdownMenuItem
                  key={item.url}
                  className="rounded-lg px-3 py-2"
                  data-testid={item.testId}
                  onSelect={() => setLocation(item.url)}
                >
                  {item.title}
                </DropdownMenuItem>
              ))}
              {!authDisabled && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="rounded-lg px-3 py-2 text-muted-foreground"
                    onSelect={() => logout()}
                    data-testid="button-logout"
                  >
                    <LogOut className="mr-2 h-3.5 w-3.5" />
                    Cerrar sesión
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          <Sheet open={open} onOpenChange={setOpen}>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 lg:hidden"
              onClick={() => setOpen(true)}
              data-testid="button-sidebar-toggle"
              aria-label="Abrir menú"
            >
              <Menu className="h-4 w-4" />
            </Button>
            <SheetContent side="right" className="w-[min(100%,20rem)] border-l bg-background p-0">
              <SheetHeader className="border-b px-5 py-5 text-left">
                <SheetTitle className="text-base tracking-[-0.03em]">Academia 2-14</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-3 py-4">
                {primaryNav.map((item) => (
                  <NavPill
                    key={item.url}
                    href={item.url}
                    active={isActive(location, item.url)}
                    testId={`${item.testId}-mobile`}
                    onClick={() => setOpen(false)}
                    className="h-12 w-full justify-start px-4 text-base"
                  >
                    {item.title}
                  </NavPill>
                ))}
                <div className="my-2 h-px bg-border" />
                {secondary.map((item) => (
                  <NavPill
                    key={item.url}
                    href={item.url}
                    active={isActive(location, item.url)}
                    testId={`${item.testId}-mobile`}
                    onClick={() => setOpen(false)}
                    className="h-12 w-full justify-start px-4 text-base"
                  >
                    {item.title}
                  </NavPill>
                ))}
                {!authDisabled && (
                  <button
                    type="button"
                    className="mt-2 inline-flex h-12 items-center rounded-full px-4 text-base text-muted-foreground"
                    onClick={() => {
                      setOpen(false);
                      logout();
                    }}
                    data-testid="button-logout-mobile"
                  >
                    Cerrar sesión
                  </button>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
