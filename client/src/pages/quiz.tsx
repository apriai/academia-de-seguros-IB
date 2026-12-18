import { Link, useParams } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Check, X, Trophy, RotateCcw, Shield, BookOpen, Brain, Layers, GraduationCap, BarChart3, Star, Crown, Sparkles } from "lucide-react";
import { useState, useMemo, useCallback, useEffect } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Category, Flashcard, QuizAttempt } from "@shared/schema";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const successAudio = new Audio("/sounds/success.mp3");
successAudio.volume = 0.4;

function playSuccessSound() {
  successAudio.currentTime = 0;
  successAudio.play().catch(() => {});
}

function fireConfetti() {
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.7 },
    colors: ["#38bdf8", "#818cf8", "#34d399", "#fbbf24", "#f472b6"],
  });
}

function fireGrandConfetti() {
  const duration = 3000;
  const end = Date.now() + duration;
  const colors = ["#FFD700", "#FFA500", "#FF6347", "#38bdf8", "#818cf8", "#34d399"];

  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors,
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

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

const CARD_GRADIENT_MAP: Record<string, { card: string; icon: string; glow1: string; glow2: string; shadow: string }> = {
  blue: {
    card: "border-blue-400/50 dark:border-blue-400/30 bg-gradient-to-br from-blue-400/20 via-sky-300/15 to-blue-500/20 dark:from-blue-400/25 dark:via-sky-300/20 dark:to-blue-500/25",
    icon: "bg-blue-500/15 text-blue-600 dark:text-blue-400 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15),0_2px_8px_-2px_rgba(59,130,246,0.2)]",
    glow1: "bg-blue-400/10",
    glow2: "bg-sky-400/8",
    shadow: "shadow-[0_4px_24px_-4px_rgba(59,130,246,0.2),inset_0_1px_0_0_rgba(255,255,255,0.25)] dark:shadow-[0_4px_24px_-4px_rgba(59,130,246,0.25),inset_0_1px_0_0_rgba(255,255,255,0.08)]",
  },
  emerald: {
    card: "border-emerald-400/50 dark:border-emerald-400/30 bg-gradient-to-br from-emerald-400/20 via-green-300/15 to-emerald-500/20 dark:from-emerald-400/25 dark:via-green-300/20 dark:to-emerald-500/25",
    icon: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15),0_2px_8px_-2px_rgba(16,185,129,0.2)]",
    glow1: "bg-emerald-400/10",
    glow2: "bg-green-400/8",
    shadow: "shadow-[0_4px_24px_-4px_rgba(16,185,129,0.2),inset_0_1px_0_0_rgba(255,255,255,0.25)] dark:shadow-[0_4px_24px_-4px_rgba(16,185,129,0.25),inset_0_1px_0_0_rgba(255,255,255,0.08)]",
  },
  violet: {
    card: "border-violet-400/50 dark:border-violet-400/30 bg-gradient-to-br from-violet-400/20 via-purple-300/15 to-violet-500/20 dark:from-violet-400/25 dark:via-purple-300/20 dark:to-violet-500/25",
    icon: "bg-violet-500/15 text-violet-600 dark:text-violet-400 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15),0_2px_8px_-2px_rgba(139,92,246,0.2)]",
    glow1: "bg-violet-400/10",
    glow2: "bg-purple-400/8",
    shadow: "shadow-[0_4px_24px_-4px_rgba(139,92,246,0.2),inset_0_1px_0_0_rgba(255,255,255,0.25)] dark:shadow-[0_4px_24px_-4px_rgba(139,92,246,0.25),inset_0_1px_0_0_rgba(255,255,255,0.08)]",
  },
  amber: {
    card: "border-amber-400/50 dark:border-amber-400/30 bg-gradient-to-br from-amber-400/20 via-orange-300/15 to-amber-500/20 dark:from-amber-400/25 dark:via-orange-300/20 dark:to-amber-500/25",
    icon: "bg-amber-500/15 text-amber-600 dark:text-amber-400 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15),0_2px_8px_-2px_rgba(245,158,11,0.2)]",
    glow1: "bg-amber-400/10",
    glow2: "bg-orange-400/8",
    shadow: "shadow-[0_4px_24px_-4px_rgba(245,158,11,0.2),inset_0_1px_0_0_rgba(255,255,255,0.25)] dark:shadow-[0_4px_24px_-4px_rgba(245,158,11,0.25),inset_0_1px_0_0_rgba(255,255,255,0.08)]",
  },
  rose: {
    card: "border-rose-400/50 dark:border-rose-400/30 bg-gradient-to-br from-rose-400/20 via-pink-300/15 to-rose-500/20 dark:from-rose-400/25 dark:via-pink-300/20 dark:to-rose-500/25",
    icon: "bg-rose-500/15 text-rose-600 dark:text-rose-400 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15),0_2px_8px_-2px_rgba(244,63,94,0.2)]",
    glow1: "bg-rose-400/10",
    glow2: "bg-pink-400/8",
    shadow: "shadow-[0_4px_24px_-4px_rgba(244,63,94,0.2),inset_0_1px_0_0_rgba(255,255,255,0.25)] dark:shadow-[0_4px_24px_-4px_rgba(244,63,94,0.25),inset_0_1px_0_0_rgba(255,255,255,0.08)]",
  },
  cyan: {
    card: "border-cyan-400/50 dark:border-cyan-400/30 bg-gradient-to-br from-cyan-400/20 via-sky-300/15 to-cyan-500/20 dark:from-cyan-400/25 dark:via-sky-300/20 dark:to-cyan-500/25",
    icon: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15),0_2px_8px_-2px_rgba(6,182,212,0.2)]",
    glow1: "bg-cyan-400/10",
    glow2: "bg-sky-400/8",
    shadow: "shadow-[0_4px_24px_-4px_rgba(6,182,212,0.2),inset_0_1px_0_0_rgba(255,255,255,0.25)] dark:shadow-[0_4px_24px_-4px_rgba(6,182,212,0.25),inset_0_1px_0_0_rgba(255,255,255,0.08)]",
  },
};

function CategorySelect() {
  const { data: categories, isLoading } = useQuery<(Category & { quizCount?: number })[]>({
    queryKey: ["/api/categories"],
  });

  return (
    <div className="h-full">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-xl font-semibold tracking-tight mb-1" data-testid="text-quiz-title">Seleccionar quiz</h1>
        <p className="text-sm text-muted-foreground mb-6" data-testid="text-quiz-subtitle">Elige una categoría para comenzar tu quiz de práctica.</p>
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-5"><Skeleton className="h-12 w-full" /></Card>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {categories?.filter((c) => c.name !== "Práctica General del Examen").map((cat) => {
              const Icon = getIcon(cat.icon);
              const gradient = CARD_GRADIENT_MAP[cat.color] || CARD_GRADIENT_MAP.blue;
              return (
                <Link key={cat.id} href={`/quiz/${cat.id}`}>
                  <div
                    className={`relative overflow-hidden rounded-md p-5 cursor-pointer hover-elevate active-elevate-2 border backdrop-blur-xl ${gradient.card} ${gradient.shadow}`}
                    data-testid={`card-quiz-category-${cat.id}`}
                  >
                    <div className="pointer-events-none absolute inset-0 rounded-md bg-gradient-to-b from-white/30 via-transparent to-transparent dark:from-white/[0.06]" />
                    <div className={`pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full ${gradient.glow1} blur-3xl`} />
                    <div className={`pointer-events-none absolute -bottom-10 -left-10 w-28 h-28 rounded-full ${gradient.glow2} blur-3xl`} />
                    <div className="flex items-center gap-3 flex-wrap relative z-10">
                      <div className={`w-12 h-12 rounded-md flex items-center justify-center flex-shrink-0 ${gradient.icon}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-sm" data-testid={`text-quiz-cat-name-${cat.id}`}>{cat.name}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">{cat.quizCount ?? cat.cardCount} preguntas</p>
                      </div>
                      <Button variant="outline" size="sm" data-testid={`button-start-quiz-${cat.id}`}>
                        Iniciar
                      </Button>
                    </div>
                  </div>
                </Link>
              );
            })}

            {categories?.filter((c) => c.name === "Práctica General del Examen").map((cat) => {
              const Icon = getIcon(cat.icon);
              return (
                <Link key={cat.id} href={`/quiz/${cat.id}`}>
                  <div
                    className="relative overflow-hidden rounded-md p-5 cursor-pointer hover-elevate active-elevate-2 border border-yellow-500/40 dark:border-yellow-400/30 bg-gradient-to-br from-yellow-500/20 via-amber-400/15 to-yellow-600/20 dark:from-yellow-500/25 dark:via-amber-400/20 dark:to-yellow-600/25 backdrop-blur-xl shadow-[0_4px_24px_-4px_rgba(234,179,8,0.25),inset_0_1px_0_0_rgba(255,255,255,0.25)] dark:shadow-[0_4px_24px_-4px_rgba(234,179,8,0.3),inset_0_1px_0_0_rgba(255,255,255,0.08)]"
                    data-testid={`card-quiz-category-${cat.id}`}
                  >
                    <div className="pointer-events-none absolute inset-0 rounded-md bg-gradient-to-b from-white/30 via-transparent to-transparent dark:from-white/[0.06]" />
                    <div className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-yellow-400/10 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-10 -left-10 w-28 h-28 rounded-full bg-yellow-500/8 blur-3xl" />
                    <div className="flex items-center gap-3 flex-wrap relative z-10">
                      <div className="w-12 h-12 rounded-md flex items-center justify-center flex-shrink-0 bg-yellow-500/15 text-yellow-600 dark:text-yellow-400 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15),0_2px_8px_-2px_rgba(234,179,8,0.2)]">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-sm" data-testid={`text-quiz-cat-name-${cat.id}`}>{cat.name}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">{cat.quizCount ?? cat.cardCount} preguntas</p>
                      </div>
                      <Button size="sm" className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold border-0" data-testid={`button-start-quiz-${cat.id}`}>
                        Iniciar
                      </Button>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

interface QuizQuestion {
  flashcard: Flashcard;
  options: string[];
  correctIndex: number;
}

function TopScoreCelebration({
  score,
  correctCount,
  total,
  attemptId,
  onDone,
}: {
  score: number;
  correctCount: number;
  total: number;
  attemptId: number;
  onDone: () => void;
}) {
  const [playerName, setPlayerName] = useState("");
  const [saved, setSaved] = useState(false);

  const saveNameMutation = useMutation({
    mutationFn: (name: string) =>
      apiRequest("POST", `/api/quiz-attempts/${attemptId}/player-name`, { playerName: name }),
    onSuccess: () => {
      setSaved(true);
      queryClient.invalidateQueries({ queryKey: ["/api/leaderboard"] });
      fireGrandConfetti();
      setTimeout(onDone, 2000);
    },
  });

  useEffect(() => {
    fireGrandConfetti();
    playSuccessSound();
  }, []);

  const handleSubmitName = () => {
    if (playerName.trim()) {
      saveNameMutation.mutate(playerName.trim());
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.7)" }}
    >
      <motion.div
        initial={{ scale: 0.3, opacity: 0, rotateY: -180 }}
        animate={{ scale: 1, opacity: 1, rotateY: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, duration: 0.8 }}
        className="w-full max-w-sm"
      >
        <Card className="p-8 text-center relative overflow-visible">
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="absolute -top-8 left-1/2 -translate-x-1/2"
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
              <Crown className="w-8 h-8 text-white" />
            </div>
          </motion.div>

          <div className="mt-6 mb-2">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
              className="flex items-center justify-center gap-1 mb-3"
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.15 }}
                >
                  <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                </motion.div>
              ))}
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl font-bold bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-500 bg-clip-text text-transparent"
              data-testid="text-celebration-title"
            >
              ¡Nuevo récord!
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-muted-foreground text-sm mt-1 mb-2"
              data-testid="text-celebration-subtitle"
            >
              Tu puntaje está entre los mejores 3
            </motion.p>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7, type: "spring" }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gradient-to-r from-yellow-500/10 to-amber-500/10 border border-yellow-500/20 mb-4"
            >
              <Trophy className="w-5 h-5 text-yellow-500" />
              <span className="text-2xl font-bold" data-testid="text-celebration-score">{score}%</span>
              <span className="text-sm text-muted-foreground">({correctCount}/{total})</span>
            </motion.div>
          </div>

          <AnimatePresence mode="wait">
            {!saved ? (
              <motion.div
                key="input"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: 0.9 }}
                className="space-y-3"
              >
                <p className="text-sm font-medium" data-testid="text-enter-name-prompt">
                  Ingresa tu nombre para el ranking
                </p>
                <Input
                  placeholder="Tu nombre o apodo..."
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSubmitName()}
                  maxLength={20}
                  className="text-center"
                  autoFocus
                  data-testid="input-player-name"
                />
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={onDone}
                    data-testid="button-skip-name"
                  >
                    Saltar
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={handleSubmitName}
                    disabled={!playerName.trim() || saveNameMutation.isPending}
                    data-testid="button-save-name"
                  >
                    <Sparkles className="w-4 h-4 mr-1" />
                    Guardar
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="saved"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-3"
              >
                <div className="flex items-center justify-center gap-2 text-emerald-500">
                  <Check className="w-5 h-5" />
                  <span className="font-medium" data-testid="text-name-saved">¡Guardado en el ranking!</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>
      </motion.div>
    </motion.div>
  );
}

function hasRealOptions(fc: Flashcard) {
  return (
    Array.isArray(fc.options) &&
    fc.options.length >= 2 &&
    typeof fc.correctIndex === "number" &&
    fc.correctIndex >= 0 &&
    fc.correctIndex < fc.options.length
  );
}

function QuizSession({ categoryId }: { categoryId: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [savedAttemptId, setSavedAttemptId] = useState<number | null>(null);
  const [isTopScore, setIsTopScore] = useState(false);
  const [sessionLength, setSessionLength] = useState<number | "all" | null>(null);
  const [sessionSeed, setSessionSeed] = useState(0);

  const { data: category } = useQuery<Category>({
    queryKey: ["/api/categories", categoryId],
  });

  const { data: flashcards, isLoading } = useQuery<Flashcard[]>({
    queryKey: ["/api/categories", categoryId, "flashcards"],
  });

  const saveAttempt = useMutation({
    mutationFn: async (data: { categoryId: number; totalQuestions: number; correctAnswers: number }) => {
      const res = await apiRequest("POST", "/api/quiz-attempts", data);
      return res.json();
    },
    onSuccess: (data: QuizAttempt & { isTopScore: boolean }) => {
      setSavedAttemptId(data.id);
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/quiz-attempts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/leaderboard", categoryId] });

      if (data.isTopScore) {
        setIsTopScore(true);
        setShowCelebration(true);
      }
    },
  });

  const quizPool = useMemo(() => {
    if (!flashcards) return [];
    const withOptions = flashcards.filter(hasRealOptions);
    return withOptions.length > 0 ? withOptions : flashcards;
  }, [flashcards]);

  const questions: QuizQuestion[] = useMemo(() => {
    if (!quizPool.length || sessionLength === null) return [];
    const shuffled = [...quizPool].sort(() => Math.random() - 0.5);
    const selected = sessionLength === "all" ? shuffled : shuffled.slice(0, Math.min(sessionLength, shuffled.length));
    return selected.map((fc) => {
      if (hasRealOptions(fc) && fc.options && typeof fc.correctIndex === "number") {
        return {
          flashcard: fc,
          options: fc.options,
          correctIndex: fc.correctIndex,
        };
      }
      const shortAnswers = quizPool
        .filter((f) => f.id !== fc.id)
        .map((f) => f.hint || f.answer)
        .filter((text) => text && text.length <= 80);
      const fallbackPool = shortAnswers.length >= 3
        ? shortAnswers
        : quizPool.filter((f) => f.id !== fc.id).map((f) => f.hint || f.answer);
      const wrongAnswers = [...fallbackPool].sort(() => Math.random() - 0.5).slice(0, 3);
      const correctText = fc.hint && fc.hint.length <= 80 ? fc.hint : fc.answer;
      const allOptions = [correctText, ...wrongAnswers].sort(() => Math.random() - 0.5);
      return {
        flashcard: fc,
        options: allOptions,
        correctIndex: allOptions.indexOf(correctText),
      };
    });
  }, [quizPool, sessionLength, sessionSeed]);

  const currentQuestion = questions[currentIndex];
  const total = questions.length;
  const progress = total > 0 ? ((currentIndex + (answered ? 1 : 0)) / total) * 100 : 0;

  const handleAnswer = (index: number) => {
    if (answered) return;
    setSelectedAnswer(index);
    setAnswered(true);
    if (index === currentQuestion.correctIndex) {
      setCorrectCount((prev) => prev + 1);
      fireConfetti();
      playSuccessSound();
    }
  };

  const handleNext = () => {
    if (currentIndex === total - 1) {
      setFinished(true);
      saveAttempt.mutate({
        categoryId: parseInt(categoryId),
        totalQuestions: total,
        correctAnswers: correctCount,
      });
    } else {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setCorrectCount(0);
    setAnswered(false);
    setFinished(false);
    setShowCelebration(false);
    setSavedAttemptId(null);
    setIsTopScore(false);
    setSessionSeed((n) => n + 1);
  };

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Skeleton className="w-80 h-96 rounded-md" />
      </div>
    );
  }

  if (!flashcards || quizPool.length === 0) {
    return (
      <div className="h-full">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex items-center gap-3 mb-6">
            <Link href="/quiz">
              <Button variant="ghost" size="icon" data-testid="button-back-quiz-empty">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <h1 className="font-semibold text-base" data-testid="text-quiz-empty-title">Quiz</h1>
          </div>
          <div className="flex items-center justify-center h-[50vh]">
            <p className="text-muted-foreground text-sm" data-testid="text-quiz-min-cards">Se necesitan al menos 2 tarjetas para crear un quiz.</p>
          </div>
        </div>
      </div>
    );
  }

  if (sessionLength === null) {
    const lengths = [10, 20, 50].filter((n) => n < quizPool.length);
    return (
      <div className="h-full">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center gap-3 mb-6">
            <Link href="/quiz">
              <Button variant="ghost" size="icon" data-testid="button-back-quiz-setup">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div>
              <h1 className="font-semibold text-base" data-testid="text-quiz-setup-title">{category?.name || "Quiz"}</h1>
              <p className="text-xs text-muted-foreground" data-testid="text-quiz-setup-count">
                {quizPool.length} preguntas de opción múltiple disponibles
              </p>
            </div>
          </div>
          <Card className="p-6">
            <h2 className="font-semibold text-sm mb-1">Elige la duración del quiz</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Puedes practicar un bloque corto o usar el banco completo.
            </p>
            <div className="grid grid-cols-2 gap-2">
              {lengths.map((n) => (
                <Button
                  key={n}
                  variant="outline"
                  onClick={() => setSessionLength(n)}
                  data-testid={`button-quiz-length-${n}`}
                >
                  {n} preguntas
                </Button>
              ))}
              <Button
                className={lengths.length % 2 === 0 ? "col-span-2" : ""}
                onClick={() => setSessionLength("all")}
                data-testid="button-quiz-length-all"
              >
                Todas ({quizPool.length})
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="h-full flex items-center justify-center">
        <Skeleton className="w-80 h-96 rounded-md" />
      </div>
    );
  }

  if (finished) {
    const score = Math.round((correctCount / total) * 100);
    const passed = score >= 70;
    return (
      <>
        {showCelebration && savedAttemptId && (
          <TopScoreCelebration
            score={score}
            correctCount={correctCount}
            total={total}
            attemptId={savedAttemptId}
            onDone={() => setShowCelebration(false)}
          />
        )}
        <div className="h-full flex items-center justify-center px-4 sm:px-6">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-sm"
          >
            <Card className="p-8 text-center">
              <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${
                passed ? "bg-emerald-500/10" : "bg-amber-500/10"
              }`}>
                <Trophy className={`w-8 h-8 ${passed ? "text-emerald-500" : "text-amber-500"}`} />
              </div>
              <h2 className="text-2xl font-bold mb-1" data-testid="text-quiz-score">{score}%</h2>
              <p className="text-muted-foreground text-sm mb-1" data-testid="text-quiz-detail">
                {correctCount} de {total} correctas
              </p>
              <Badge variant={passed ? "default" : "secondary"} className="mb-6" data-testid="badge-quiz-result">
                {passed ? "Aprobado" : "Necesitas repasar"}
              </Badge>
              {isTopScore && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4"
                >
                  <Badge className="bg-gradient-to-r from-yellow-500 to-amber-500 text-white border-0" data-testid="badge-top-score">
                    <Crown className="w-3 h-3 mr-1" /> Top 3 récord
                  </Badge>
                </motion.div>
              )}
              <div className="space-y-2">
                <Button className="w-full" onClick={handleRestart} data-testid="button-retry-quiz">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Intentar de nuevo
                </Button>
                <Link href="/quiz">
                  <Button variant="outline" className="w-full" data-testid="button-other-quiz">
                    Otro quiz
                  </Button>
                </Link>
                <Link href="/ranking">
                  <Button variant="outline" className="w-full" data-testid="button-view-ranking">
                    <Trophy className="w-4 h-4 mr-2" />
                    Ver ranking
                  </Button>
                </Link>
              </div>
            </Card>
          </motion.div>
        </div>
      </>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 sm:px-6 py-4 border-b flex-shrink-0">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <Link href="/quiz">
              <Button variant="ghost" size="icon" data-testid="button-exit-quiz">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div>
              <h1 className="font-semibold text-sm leading-tight" data-testid="text-quiz-category-name">{category?.name}</h1>
              <p className="text-xs text-muted-foreground" data-testid="text-quiz-position">Pregunta {currentIndex + 1} de {total}</p>
            </div>
          </div>
          <Badge variant="secondary" data-testid="text-correct-count">
            {correctCount}/{currentIndex + (answered ? 1 : 0)}
          </Badge>
        </div>
      </div>

      <div className="px-4 sm:px-6 pt-3">
        <div className="max-w-3xl mx-auto">
          <Progress value={progress} className="h-1.5" data-testid="progress-quiz" />
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-6">
        <div className="w-full max-w-lg">
          <div style={{ perspective: "1200px" }} className="mb-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ rotateY: 90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: -90, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div
                  className="relative overflow-hidden p-6 sm:p-8 min-h-[180px] flex flex-col items-center justify-center text-center rounded-2xl border bg-gradient-to-br from-sky-200/80 via-blue-100/70 to-sky-100/60 border-sky-300/70 dark:from-sky-200/90 dark:via-sky-100/85 dark:to-blue-50/80 dark:border-sky-300/40 shadow-xl shadow-sky-500/[0.12] dark:shadow-sky-400/10 backdrop-blur-2xl dark:text-gray-900"
                >
                  <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/50 via-transparent to-transparent dark:from-white/[0.08]" />
                  <div className="pointer-events-none absolute -top-24 -right-24 w-48 h-48 rounded-full bg-sky-400/15 blur-3xl dark:bg-sky-400/10" />
                  <div className="pointer-events-none absolute -bottom-16 -left-16 w-40 h-40 rounded-full bg-blue-400/10 blur-3xl dark:bg-blue-400/[0.08]" />
                  <Badge variant="secondary" className="relative z-10 mb-3">Pregunta</Badge>
                  <p className="relative z-10 font-bold text-base sm:text-lg leading-relaxed" data-testid="text-quiz-question">
                    {currentQuestion.flashcard.question}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="space-y-2.5">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={answered}
                className={`w-full rounded-md border px-4 py-3 text-left text-sm transition-colors disabled:cursor-default ${
                  answered
                    ? index === currentQuestion.correctIndex
                      ? "border-emerald-500/50 bg-emerald-500/10"
                      : index === selectedAnswer
                      ? "border-rose-500/50 bg-rose-500/10"
                      : "opacity-50"
                    : "hover-elevate active-elevate-2 cursor-pointer"
                }`}
                data-testid={`button-option-${index}`}
              >
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center text-xs font-medium mt-0.5">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="leading-relaxed flex-1">{option}</span>
                  {answered && index === currentQuestion.correctIndex && (
                    <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 ml-auto mt-0.5" />
                  )}
                  {answered && index === selectedAnswer && index !== currentQuestion.correctIndex && (
                    <X className="w-4 h-4 text-rose-500 flex-shrink-0 ml-auto mt-0.5" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {answered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 space-y-3"
            >
              {currentQuestion.flashcard.explanation && (
                <div className="rounded-md border bg-muted/50 p-3.5 text-sm leading-relaxed" data-testid="text-explanation">
                  <span className="font-semibold text-foreground">Explicación: </span>
                  <span className="text-muted-foreground">{currentQuestion.flashcard.explanation}</span>
                </div>
              )}
              <Button className="w-full" onClick={handleNext} data-testid="button-next-question">
                {currentIndex === total - 1 ? "Ver resultados" : "Siguiente pregunta"}
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function QuizPage() {
  const params = useParams<{ id?: string }>();
  if (params.id) return <QuizSession categoryId={params.id} />;
  return <CategorySelect />;
}
