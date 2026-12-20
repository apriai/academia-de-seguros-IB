import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Category, QuizAttempt } from "@shared/schema";

function RankEntry({ attempt, rank, categoryId }: { attempt: QuizAttempt; rank: number; categoryId: number }) {
  const score = Math.round((attempt.correctAnswers / attempt.totalQuestions) * 100);

  return (
    <div
      className="flex items-center gap-3 py-2"
      data-testid={`rank-entry-${categoryId}-${rank}`}
    >
      <span className="w-5 text-xs text-muted-foreground tabular-nums">{rank + 1}</span>
      <span className="text-sm truncate flex-1" data-testid={`text-rank-name-${categoryId}-${rank}`}>
        {attempt.playerName || "Anónimo"}
      </span>
      <span className="text-sm font-medium flex-shrink-0" data-testid={`text-rank-score-${categoryId}-${rank}`}>{score}%</span>
      <span className="text-xs text-muted-foreground flex-shrink-0">{attempt.correctAnswers}/{attempt.totalQuestions}</span>
    </div>
  );
}

function CategoryLeaderboard({ category, attempts }: { category: Category; attempts: QuizAttempt[] }) {
  return (
    <Card className="p-4" data-testid={`card-leaderboard-${category.id}`}>
      <h3 className="font-medium text-sm mb-2" data-testid={`text-leaderboard-cat-${category.id}`}>{category.name}</h3>
      {attempts.length === 0 ? (
        <p className="text-xs text-muted-foreground py-2" data-testid={`text-no-records-${category.id}`}>
          Sin récords aún
        </p>
      ) : (
        <div className="divide-y">
          {attempts.map((attempt, i) => (
            <RankEntry key={attempt.id} attempt={attempt} rank={i} categoryId={category.id} />
          ))}
        </div>
      )}
    </Card>
  );
}

export default function RankingPage() {
  const { data: categories, isLoading: catsLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: leaderboard, isLoading: lbLoading } = useQuery<Record<number, QuizAttempt[]>>({
    queryKey: ["/api/leaderboard"],
  });

  const isLoading = catsLoading || lbLoading;

  return (
    <div className="h-full overflow-auto">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-semibold tracking-tight" data-testid="text-ranking-title">Ranking</h1>
        <p className="text-sm text-muted-foreground mt-1 mb-6" data-testid="text-ranking-subtitle">
          Los 3 mejores puntajes de cada categoría.
        </p>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-4">
                <Skeleton className="h-6 w-40 mb-2" />
                <Skeleton className="h-8 w-full" />
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {categories?.map((cat) => (
              <CategoryLeaderboard
                key={cat.id}
                category={cat}
                attempts={leaderboard?.[cat.id] || []}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
