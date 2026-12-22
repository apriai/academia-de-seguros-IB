import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { TopNav } from "@/components/top-nav";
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
      <div className="flex min-h-screen items-center justify-center">
        <Skeleton className="h-8 w-40 rounded-full" />
      </div>
    );
  }

  if (!role) {
    return <LoginPage />;
  }

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <main>
        <Router />
      </main>
    </div>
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
