import { Link, useParams } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft, Check, X, Trophy, RotateCcw, ClipboardCheck } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Category, Flashcard, QuizAttempt } from "@shared/schema";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { KeyboardHints } from "@/components/keyboard-hint";
import {
  celebrationsEnabled,
  saveLastActivity,
  shouldIgnoreShortcut,
  setCelebrationsEnabled,
} from "@/lib/study-path";

const successAudio = new Audio("/sounds/success.mp3");
successAudio.volume = 0.25;

function playSuccessSound() {
  if (!celebrationsEnabled()) return;
  successAudio.currentTime = 0;
  successAudio.play().catch(() => {});
}

function fireConfetti() {
  if (!celebrationsEnabled()) return;
  confetti({
    particleCount: 28,
    spread: 50,
    origin: { y: 0.75 },
    colors: ["#3b6fd8", "#94a3b8"],
  });
}

function CategorySelect() {
  const { data: categories, isLoading } = useQuery<(Category & { quizCount?: number })[]>({
    queryKey: ["/api/categories"],
  });

  return (
    <div className="h-full">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-semibold tracking-tight mb-1" data-testid="text-quiz-title">Quizzes</h1>
        <p className="text-sm text-muted-foreground mb-6" data-testid="text-quiz-subtitle">
          Practica por capítulo o toma el simulacro cronometrado.
        </p>

        <Link href="/simulacro">
          <Card className="p-5 mb-4 cursor-pointer hover:bg-accent/40 transition-colors" data-testid="card-quiz-simulacro">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-sm">Simulacro Real 2-14</h3>
                <p className="text-xs text-muted-foreground mt-0.5">50 o 100 preguntas, tiempo límite y umbral de 70%.</p>
              </div>
              <Button size="sm" data-testid="button-open-simulacro">Abrir</Button>
            </div>
          </Card>
        </Link>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-5"><Skeleton className="h-12 w-full" /></Card>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {categories?.map((cat) => (
              <Link key={cat.id} href={`/quiz/${cat.id}`}>
                <Card
                  className="p-4 sm:p-5 cursor-pointer hover:bg-accent/40 transition-colors"
                  data-testid={`card-quiz-category-${cat.id}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm" data-testid={`text-quiz-cat-name-${cat.id}`}>{cat.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{cat.quizCount ?? cat.cardCount} preguntas</p>
                    </div>
                    <Button variant="outline" size="sm" data-testid={`button-start-quiz-${cat.id}`}>
                      Iniciar
                    </Button>
                  </div>
                </Card>
              </Link>
            ))}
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
      setTimeout(onDone, 1200);
    },
  });

  const handleSubmitName = () => {
    if (playerName.trim()) {
      saveNameMutation.mutate(playerName.trim());
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
      <Card className="w-full max-w-sm p-6 text-center">
        <h2 className="text-xl font-semibold" data-testid="text-celebration-title">Nuevo récord</h2>
        <p className="text-sm text-muted-foreground mt-1 mb-4" data-testid="text-celebration-subtitle">
          Tu puntaje está entre los mejores 3
        </p>
        <p className="text-2xl font-semibold mb-1" data-testid="text-celebration-score">{score}%</p>
        <p className="text-xs text-muted-foreground mb-4">({correctCount}/{total})</p>
        {!saved ? (
          <div className="space-y-3">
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
              <Button variant="outline" className="flex-1" onClick={onDone} data-testid="button-skip-name">
                Saltar
              </Button>
              <Button
                className="flex-1"
                onClick={handleSubmitName}
                disabled={!playerName.trim() || saveNameMutation.isPending}
                data-testid="button-save-name"
              >
                Guardar
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2 text-sm">
            <Check className="w-4 h-4" />
            <span data-testid="text-name-saved">Guardado en el ranking</span>
          </div>
        )}
      </Card>
    </div>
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
  const [effectsOn, setEffectsOn] = useState(() => celebrationsEnabled());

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

  useEffect(() => {
    if (!category) return;
    saveLastActivity({
      href: `/quiz/${category.id}`,
      label: `Continuar ${category.name} · Quiz`,
      chapterName: category.name,
      kind: "quiz",
    });
  }, [category]);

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
    if (answered || !currentQuestion) return;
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

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (shouldIgnoreShortcut(event) || sessionLength === null || finished || showCelebration) return;
      const key = event.key.toLowerCase();
      if (!answered) {
        const optionIndex = ["1", "2", "3", "4"].includes(event.key)
          ? Number(event.key) - 1
          : ["a", "b", "c", "d"].includes(key)
            ? key.charCodeAt(0) - 97
            : -1;
        if (optionIndex >= 0 && currentQuestion && optionIndex < currentQuestion.options.length) {
          event.preventDefault();
          handleAnswer(optionIndex);
        }
      } else if (event.key === "Enter" || event.key === "ArrowRight") {
        event.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Skeleton className="w-80 h-96 rounded-xl" />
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
                  className="min-h-11"
                  onClick={() => setSessionLength(n)}
                  data-testid={`button-quiz-length-${n}`}
                >
                  {n} preguntas
                </Button>
              ))}
              <Button
                className={`${lengths.length % 2 === 0 ? "col-span-2" : ""} min-h-11`}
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
        <Skeleton className="w-80 h-96 rounded-xl" />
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
          <Card className="w-full max-w-sm p-8 text-center">
            <div className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center bg-muted">
              <Trophy className="w-6 h-6 text-foreground" />
            </div>
            <h2 className="text-2xl font-semibold mb-1" data-testid="text-quiz-score">{score}%</h2>
            <p className="text-muted-foreground text-sm mb-1" data-testid="text-quiz-detail">
              {correctCount} de {total} correctas
            </p>
            <Badge variant={passed ? "default" : "secondary"} className="mb-6" data-testid="badge-quiz-result">
              {passed ? "Aprobado" : "Sigue practicando"}
            </Badge>
            {isTopScore && (
              <div className="mb-4">
                <Badge variant="secondary" data-testid="badge-top-score">Top 3 del ranking</Badge>
              </div>
            )}
            <div className="space-y-2">
              <Button className="w-full min-h-11" onClick={handleRestart} data-testid="button-retry-quiz">
                <RotateCcw className="w-4 h-4" />
                Intentar de nuevo
              </Button>
              <Link href="/quiz">
                <Button variant="outline" className="w-full min-h-11" data-testid="button-other-quiz">
                  Otro quiz
                </Button>
              </Link>
              <Link href="/ranking">
                <Button variant="outline" className="w-full min-h-11" data-testid="button-view-ranking">
                  Ver ranking
                </Button>
              </Link>
            </div>
          </Card>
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
              <Button variant="ghost" size="icon" className="h-11 w-11" data-testid="button-exit-quiz">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div>
              <h1 className="font-semibold text-sm leading-tight" data-testid="text-quiz-category-name">{category?.name}</h1>
              <p className="text-xs text-muted-foreground" data-testid="text-quiz-position">Pregunta {currentIndex + 1} de {total}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <label className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
              Efectos
              <Switch
                checked={effectsOn}
                onCheckedChange={(checked) => {
                  setEffectsOn(checked);
                  setCelebrationsEnabled(checked);
                }}
                data-testid="switch-celebrations"
              />
            </label>
            <Badge variant="secondary" data-testid="text-correct-count">
              {correctCount}/{currentIndex + (answered ? 1 : 0)}
            </Badge>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 pt-3">
        <div className="max-w-3xl mx-auto">
          <Progress value={progress} className="h-1.5" data-testid="progress-quiz" />
        </div>
      </div>

      <div className="flex-1 px-4 sm:px-6 py-6">
        <div className="w-full max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16 }}
            >
              <Card className="p-5 sm:p-6 mb-4">
                <p className="text-xs text-muted-foreground mb-2">Pregunta</p>
                <p className="font-medium text-base sm:text-lg leading-relaxed" data-testid="text-quiz-question">
                  {currentQuestion.flashcard.question}
                </p>
              </Card>
            </motion.div>
          </AnimatePresence>

          <div className="space-y-2">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={answered}
                className={`w-full rounded-xl border px-4 py-3.5 text-left text-sm transition-colors disabled:cursor-default min-h-12 ${
                  answered
                    ? index === currentQuestion.correctIndex
                      ? "border-primary bg-primary/10"
                      : index === selectedAnswer
                      ? "border-destructive/40 bg-destructive/5"
                      : "opacity-50"
                    : "hover:bg-accent/50 cursor-pointer"
                }`}
                data-testid={`button-option-${index}`}
              >
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-md border flex items-center justify-center text-xs font-medium mt-0.5">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="leading-relaxed flex-1">{option}</span>
                  {answered && index === currentQuestion.correctIndex && (
                    <Check className="w-4 h-4 flex-shrink-0 ml-auto mt-0.5" />
                  )}
                  {answered && index === selectedAnswer && index !== currentQuestion.correctIndex && (
                    <X className="w-4 h-4 text-destructive flex-shrink-0 ml-auto mt-0.5" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {answered && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 space-y-3"
            >
              {currentQuestion.flashcard.explanation && (
                <div className="rounded-xl border bg-muted/40 p-4 text-sm leading-relaxed" data-testid="text-explanation">
                  <p className="font-medium text-foreground mb-1">Explicación</p>
                  <p className="text-muted-foreground">{currentQuestion.flashcard.explanation}</p>
                </div>
              )}
              {!currentQuestion.flashcard.explanation && currentQuestion.flashcard.answer && (
                <div className="rounded-xl border bg-muted/40 p-4 text-sm leading-relaxed" data-testid="text-explanation">
                  <p className="font-medium text-foreground mb-1">Respuesta</p>
                  <p className="text-muted-foreground">{currentQuestion.flashcard.answer}</p>
                </div>
              )}
              <Button className="w-full min-h-11" onClick={handleNext} data-testid="button-next-question">
                {currentIndex === total - 1 ? "Ver resultados" : "Siguiente pregunta"}
              </Button>
            </motion.div>
          )}

          <div className="mt-5">
            <KeyboardHints
              items={[
                { keys: "1–4 / A–D", label: "elegir" },
                { keys: "Enter / →", label: "siguiente" },
              ]}
            />
          </div>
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
