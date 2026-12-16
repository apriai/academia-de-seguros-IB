import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Trophy, Crown, Medal, Award, Shield, BookOpen, Brain, Layers, GraduationCap, BarChart3 } from "lucide-react";
import type { Category, QuizAttempt } from "@shared/schema";
import { motion } from "framer-motion";

const ICON_MAP: Record<string, typeof Shield> = { Shield, BookOpen, Brain, Layers, GraduationCap, BarChart3 };
function getIcon(iconName: string) { return ICON_MAP[iconName] || BookOpen; }

const COLOR_MAP: Record<string, string> = {
  blue: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  violet: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  amber: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  rose: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  cyan: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
};

const RANK_ICONS = [Crown, Medal, Award];
const RANK_BG = [
  "bg-gradient-to-br from-yellow-400 to-amber-500",
  "bg-gradient-to-br from-slate-300 to-slate-400",
  "bg-gradient-to-br from-amber-600 to-amber-700",
];

function RankEntry({ attempt, rank, categoryId }: { attempt: QuizAttempt; rank: number; categoryId: number }) {
  const RIcon = RANK_ICONS[rank];
  const score = Math.round((attempt.correctAnswers / attempt.totalQuestions) * 100);

  return (
    <div
      className="flex items-center gap-2 py-1.5"
      data-testid={`rank-entry-${categoryId}-${rank}`}
    >
      <div className={`w-6 h-6 rounded-full ${RANK_BG[rank]} flex items-center justify-center flex-shrink-0`}>
        <RIcon className="w-3 h-3 text-white" />
      </div>
      <span className="text-sm truncate flex-1" data-testid={`text-rank-name-${categoryId}-${rank}`}>
        {attempt.playerName || "Anonimo"}
      </span>
      <span className="text-sm font-semibold flex-shrink-0" data-testid={`text-rank-score-${categoryId}-${rank}`}>{score}%</span>
      <span className="text-xs text-muted-foreground flex-shrink-0">{attempt.correctAnswers}/{attempt.totalQuestions}</span>
    </div>
  );
}

function CategoryLeaderboard({ category, attempts, index }: { category: Category; attempts: QuizAttempt[]; index: number }) {
  const Icon = getIcon(category.icon);
  const colorClasses = COLOR_MAP[category.color] || COLOR_MAP.blue;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Card className="p-3" data-testid={`card-leaderboard-${category.id}`}>
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <div className={`w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 ${colorClasses}`}>
            <Icon className="w-3.5 h-3.5" />
          </div>
          <h3 className="font-medium text-sm flex-1" data-testid={`text-leaderboard-cat-${category.id}`}>{category.name}</h3>
        </div>

        {attempts.length === 0 ? (
          <p className="text-xs text-muted-foreground py-2 text-center" data-testid={`text-no-records-${category.id}`}>
            Sin records aun
          </p>
        ) : (
          <div className="divide-y">
            {attempts.map((attempt, i) => (
              <RankEntry key={attempt.id} attempt={attempt} rank={i} categoryId={category.id} />
            ))}
          </div>
        )}
      </Card>
    </motion.div>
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
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center gap-2 mb-1">
          <Trophy className="w-5 h-5 text-yellow-500" />
          <h1 className="text-lg font-semibold tracking-tight" data-testid="text-ranking-title">Ranking</h1>
        </div>
        <p className="text-xs text-muted-foreground mb-4" data-testid="text-ranking-subtitle">
          Los 3 mejores puntajes de cada categoria.
        </p>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-3">
                <Skeleton className="h-6 w-40 mb-2" />
                <Skeleton className="h-8 w-full" />
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {categories?.map((cat, index) => (
              <CategoryLeaderboard
                key={cat.id}
                category={cat}
                attempts={leaderboard?.[cat.id] || []}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
