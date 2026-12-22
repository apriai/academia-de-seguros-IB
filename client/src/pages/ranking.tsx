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
      <span className="w-6 font-mono text-xs tabular-nums text-muted-foreground">{String(rank + 1).padStart(2, "0")}</span>
      <span className="flex-1 truncate text-sm" data-testid={`text-rank-name-${categoryId}-${rank}`}>
        {attempt.playerName || "Anónimo"}
      </span>
      <span className="flex-shrink-0 font-mono text-sm tabular-nums" data-testid={`text-rank-score-${categoryId}-${rank}`}>{score}%</span>
      <span className="flex-shrink-0 font-mono text-xs tabular-nums text-muted-foreground">{attempt.correctAnswers}/{attempt.totalQuestions}</span>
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
    <div>
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <h1 className="text-4xl font-semibold tracking-[-0.04em]" data-testid="text-ranking-title">Ranking</h1>
        <p className="mb-8 mt-3 max-w-lg text-sm text-muted-foreground sm:text-base" data-testid="text-ranking-subtitle">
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
