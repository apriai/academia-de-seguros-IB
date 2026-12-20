import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { QuizAttempt, Category } from "@shared/schema";

export default function ProgressPage() {
  const { data: stats, isLoading: statsLoading } = useQuery<{
    totalCards: number;
    totalStudied: number;
    totalQuizzes: number;
    knownCards: number;
  }>({
    queryKey: ["/api/stats"],
  });

  const { data: attempts, isLoading: attemptsLoading } = useQuery<QuizAttempt[]>({
    queryKey: ["/api/quiz-attempts"],
  });

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const isLoading = statsLoading || attemptsLoading;

  const getCategoryName = (catId: number) => {
    return categories?.find((c) => c.id === catId)?.name || "Categoría";
  };

  const averageScore = attempts && attempts.length > 0
    ? Math.round(
        attempts.reduce((sum, a) => sum + (a.correctAnswers / a.totalQuestions) * 100, 0) / attempts.length
      )
    : 0;

  return (
    <div className="h-full">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-semibold tracking-tight mb-1" data-testid="text-progress-title">Mi progreso</h1>
        <p className="text-sm text-muted-foreground mb-6" data-testid="text-progress-subtitle">Resumen de tu estudio y resultados de quizzes.</p>

        {isLoading ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="p-5"><Skeleton className="h-16 w-full" /></Card>
              ))}
            </div>
            <Card className="p-5"><Skeleton className="h-32 w-full" /></Card>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 mb-8">
              <Card className="p-5">
                <p className="text-2xl font-semibold tabular-nums" data-testid="text-progress-studied">{stats?.totalStudied || 0}</p>
                <p className="text-xs text-muted-foreground mt-1">Estudiadas</p>
              </Card>
              <Card className="p-5">
                <p className="text-2xl font-semibold tabular-nums" data-testid="text-progress-known">{stats?.knownCards || 0}</p>
                <p className="text-xs text-muted-foreground mt-1">Dominadas</p>
              </Card>
              <Card className="p-5">
                <p className="text-2xl font-semibold tabular-nums" data-testid="text-progress-quizzes">{stats?.totalQuizzes || 0}</p>
                <p className="text-xs text-muted-foreground mt-1">Quizzes</p>
              </Card>
              <Card className="p-5">
                <p className="text-2xl font-semibold tabular-nums" data-testid="text-progress-average">{averageScore}%</p>
                <p className="text-xs text-muted-foreground mt-1">Promedio</p>
              </Card>
            </div>

            <h2 className="font-semibold text-base mb-4" data-testid="text-quiz-history-heading">Historial de quizzes</h2>

            {!attempts || attempts.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-muted-foreground text-sm" data-testid="text-no-quizzes">
                  Aún no has completado ningún quiz.
                </p>
                <Link href="/quiz">
                  <Button variant="outline" size="sm" className="mt-4" data-testid="button-start-first-quiz">
                    Tomar tu primer quiz
                  </Button>
                </Link>
              </Card>
            ) : (
              <div className="space-y-2">
                {attempts.map((attempt) => {
                  const score = Math.round((attempt.correctAnswers / attempt.totalQuestions) * 100);
                  const passed = score >= 70;
                  return (
                    <Card key={attempt.id} className="p-4" data-testid={`card-attempt-${attempt.id}`}>
                      <div className="flex items-center justify-between gap-3 flex-wrap">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm" data-testid={`text-attempt-category-${attempt.id}`}>{getCategoryName(attempt.categoryId)}</p>
                          <p className="text-xs text-muted-foreground mt-0.5" data-testid={`text-attempt-detail-${attempt.id}`}>
                            {attempt.correctAnswers}/{attempt.totalQuestions} correctas
                            {attempt.completedAt && (
                              <> · {new Date(attempt.completedAt).toLocaleDateString("es-US", { month: "short", day: "numeric" })}</>
                            )}
                          </p>
                        </div>
                        <Badge variant={passed ? "default" : "secondary"} data-testid={`badge-attempt-score-${attempt.id}`}>
                          {score}%
                        </Badge>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
