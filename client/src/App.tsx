import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { SearchDialog } from "@/components/search-dialog";
import { ThemeToggle } from "@/components/theme-toggle";
import { AuthProvider, useAuth } from "@/lib/auth";
import Home from "@/pages/home";
import StudyPage from "@/pages/study";
import QuizPage from "@/pages/quiz";
import SimulacroPage from "@/pages/simulacro";
import ProgressPage from "@/pages/progress";
import KnowledgeBasePage from "@/pages/knowledge-base";
import RankingPage from "@/pages/ranking";
import DocumentacionPage from "@/pages/documentacion";
import PracticaOralPage from "@/pages/practica-oral";
import LoginPage from "@/pages/login";
import NotFound from "@/pages/not-found";
import { Skeleton } from "@/components/ui/skeleton";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/study" component={StudyPage} />
      <Route path="/study/:id" component={StudyPage} />
      <Route path="/quiz" component={QuizPage} />
      <Route path="/quiz/:id" component={QuizPage} />
      <Route path="/simulacro" component={SimulacroPage} />
      <Route path="/progress" component={ProgressPage} />
      <Route path="/knowledge-base" component={KnowledgeBasePage} />
      <Route path="/ranking" component={RankingPage} />
      <Route path="/documentacion" component={DocumentacionPage} />
      <Route path="/practica-oral" component={PracticaOralPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AuthenticatedApp() {
  const { role, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Skeleton className="w-40 h-8" />
      </div>
    );
  }

  if (!role) {
    return <LoginPage />;
  }

  const style = {
    "--sidebar-width": "15.5rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between gap-3 px-3 sm:px-4 border-b h-14 flex-shrink-0 bg-background/90 backdrop-blur">
            <div className="flex items-center gap-2 min-w-0">
              <SidebarTrigger className="h-11 w-11" data-testid="button-sidebar-toggle" />
              <span className="hidden sm:inline text-sm text-muted-foreground truncate">
                Licencia 2-14 · Florida
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <SearchDialog />
              <ThemeToggle />
            </div>
          </header>
          <main className="flex-1 overflow-auto">
            <Router />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <AuthProvider>
            <AuthenticatedApp />
          </AuthProvider>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
