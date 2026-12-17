import { Link, useParams } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, ChevronLeft, ChevronRight, RotateCcw, Check, X, Shuffle, Shield, BookOpen, Brain, Layers, GraduationCap, BarChart3 } from "lucide-react";
import { useState, useCallback } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Category, Flashcard } from "@shared/schema";
import { motion, AnimatePresence } from "framer-motion";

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

function CategoryList() {
  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  return (
    <div className="h-full">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-xl font-semibold tracking-tight mb-1" data-testid="text-study-title">Estudiar con FLASHCARDS</h1>
        <p className="text-sm text-muted-foreground mb-6" data-testid="text-study-subtitle">Selecciona una categoria para comenzar con las flashcards.</p>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="p-5">
                <div className="flex items-center gap-3">
                  <Skeleton className="w-10 h-10 rounded-md flex-shrink-0" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-3 w-3/4" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {categories?.filter((c) => c.name !== "Práctica General del Examen").map((cat) => {
              const Icon = getIcon(cat.icon);
              const gradient = CARD_GRADIENT_MAP[cat.color] || CARD_GRADIENT_MAP.blue;
              return (
                <Link key={cat.id} href={`/study/${cat.id}`}>
                  <div
                    className={`relative overflow-hidden rounded-md p-5 cursor-pointer hover-elevate active-elevate-2 border backdrop-blur-xl ${gradient.card} ${gradient.shadow}`}
                    data-testid={`card-study-category-${cat.id}`}
                  >
                    <div className="pointer-events-none absolute inset-0 rounded-md bg-gradient-to-b from-white/30 via-transparent to-transparent dark:from-white/[0.06]" />
                    <div className={`pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full ${gradient.glow1} blur-3xl`} />
                    <div className={`pointer-events-none absolute -bottom-10 -left-10 w-28 h-28 rounded-full ${gradient.glow2} blur-3xl`} />
                    <div className="flex items-center gap-3 flex-wrap relative z-10">
                      <div className={`w-12 h-12 rounded-md flex items-center justify-center flex-shrink-0 ${gradient.icon}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-sm" data-testid={`text-study-cat-name-${cat.id}`}>{cat.name}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">{cat.description}</p>
                      </div>
                      <Badge variant="secondary" className="flex-shrink-0" data-testid={`badge-card-count-${cat.id}`}>
                        {cat.cardCount}
                      </Badge>
                    </div>
                  </div>
                </Link>
              );
            })}

            {categories?.filter((c) => c.name === "Práctica General del Examen").map((cat) => {
              const Icon = getIcon(cat.icon);
              return (
                <Link key={cat.id} href={`/study/${cat.id}`}>
                  <div
                    className="relative overflow-hidden rounded-md p-5 cursor-pointer hover-elevate active-elevate-2 border border-yellow-500/40 dark:border-yellow-400/30 bg-gradient-to-br from-yellow-500/20 via-amber-400/15 to-yellow-600/20 dark:from-yellow-500/25 dark:via-amber-400/20 dark:to-yellow-600/25 backdrop-blur-xl shadow-[0_4px_24px_-4px_rgba(234,179,8,0.25),inset_0_1px_0_0_rgba(255,255,255,0.25)] dark:shadow-[0_4px_24px_-4px_rgba(234,179,8,0.3),inset_0_1px_0_0_rgba(255,255,255,0.08)]"
                    data-testid={`card-study-category-${cat.id}`}
                  >
                    <div className="pointer-events-none absolute inset-0 rounded-md bg-gradient-to-b from-white/30 via-transparent to-transparent dark:from-white/[0.06]" />
                    <div className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full bg-yellow-400/10 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-10 -left-10 w-28 h-28 rounded-full bg-yellow-500/8 blur-3xl" />
                    <div className="flex items-center gap-3 flex-wrap relative z-10">
                      <div className="w-12 h-12 rounded-md flex items-center justify-center flex-shrink-0 bg-yellow-500/15 text-yellow-600 dark:text-yellow-400 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.15),0_2px_8px_-2px_rgba(234,179,8,0.2)]">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-sm" data-testid={`text-study-cat-name-${cat.id}`}>{cat.name}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">{cat.description}</p>
                      </div>
                      <Badge variant="secondary" className="flex-shrink-0" data-testid={`badge-card-count-${cat.id}`}>
                        {cat.cardCount}
                      </Badge>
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

function FlashcardStudy({ categoryId }: { categoryId: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownCards, setKnownCards] = useState<Set<number>>(new Set());
  const [unknownCards, setUnknownCards] = useState<Set<number>>(new Set());
  const [shuffled, setShuffled] = useState(false);
  const [cardOrder, setCardOrder] = useState<number[]>([]);

  const { data: category } = useQuery<Category>({
    queryKey: ["/api/categories", categoryId],
  });

  const { data: flashcards, isLoading } = useQuery<Flashcard[]>({
    queryKey: ["/api/categories", categoryId, "flashcards"],
  });

  const markProgress = useMutation({
    mutationFn: (data: { flashcardId: number; known: boolean }) =>
      apiRequest("POST", "/api/progress", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
    },
  });

  const getOrderedCards = useCallback(() => {
    if (!flashcards) return [];
    if (shuffled && cardOrder.length === flashcards.length) {
      return cardOrder.map((i) => flashcards[i]);
    }
    return flashcards;
  }, [flashcards, shuffled, cardOrder]);

  const orderedCards = getOrderedCards();
  const currentCard = orderedCards[currentIndex];
  const total = orderedCards.length;
  const progress = total > 0 ? ((knownCards.size + unknownCards.size) / total) * 100 : 0;

  const handleFlip = () => setIsFlipped(!isFlipped);

  const handleKnown = () => {
    if (currentCard) {
      const newKnown = new Set(knownCards);
      newKnown.add(currentCard.id);
      setKnownCards(newKnown);
      const newUnknown = new Set(unknownCards);
      newUnknown.delete(currentCard.id);
      setUnknownCards(newUnknown);
      markProgress.mutate({ flashcardId: currentCard.id, known: true });
    }
    goNext();
  };

  const handleUnknown = () => {
    if (currentCard) {
      const newUnknown = new Set(unknownCards);
      newUnknown.add(currentCard.id);
      setUnknownCards(newUnknown);
      const newKnown = new Set(knownCards);
      newKnown.delete(currentCard.id);
      setKnownCards(newKnown);
      markProgress.mutate({ flashcardId: currentCard.id, known: false });
    }
    goNext();
  };

  const goNext = () => {
    setIsFlipped(false);
    if (currentIndex < total - 1) setCurrentIndex(currentIndex + 1);
  };

  const goPrev = () => {
    setIsFlipped(false);
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const handleShuffle = () => {
    if (!flashcards) return;
    const indices = Array.from({ length: flashcards.length }, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    setCardOrder(indices);
    setShuffled(true);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setKnownCards(new Set());
    setUnknownCards(new Set());
    setShuffled(false);
    setCardOrder([]);
  };

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center space-y-4">
          <Skeleton className="w-64 h-80 rounded-md mx-auto" />
          <Skeleton className="w-48 h-4 mx-auto" />
        </div>
      </div>
    );
  }

  if (!flashcards || flashcards.length === 0) {
    return (
      <div className="h-full">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex items-center gap-3 mb-6">
            <Link href="/study">
              <Button variant="ghost" size="icon" data-testid="button-back-study-empty">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <h1 className="font-semibold text-base" data-testid="text-empty-category">{category?.name || "Estudio"}</h1>
          </div>
          <div className="flex items-center justify-center h-[50vh]">
            <p className="text-muted-foreground text-sm" data-testid="text-no-cards">No hay tarjetas en esta categoria.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="px-4 sm:px-6 py-4 border-b flex-shrink-0">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <Link href="/study">
              <Button variant="ghost" size="icon" data-testid="button-back-categories">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div>
              <h1 className="font-semibold text-sm leading-tight" data-testid="text-study-category-name">{category?.name}</h1>
              <p className="text-xs text-muted-foreground" data-testid="text-card-position">{currentIndex + 1} / {total}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" onClick={handleShuffle} data-testid="button-shuffle">
              <Shuffle className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleReset} data-testid="button-reset">
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 pt-3">
        <div className="max-w-3xl mx-auto">
          <Progress value={progress} className="h-1.5" data-testid="progress-study" />
          <div className="flex items-center justify-between gap-4 mt-2">
            <span className="text-xs text-emerald-600 dark:text-emerald-400" data-testid="text-known-count">
              {knownCards.size} conocidas
            </span>
            <span className="text-xs text-rose-600 dark:text-rose-400" data-testid="text-unknown-count">
              {unknownCards.size} por repasar
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-6">
        <div className="w-full max-w-lg">
          <div
            className="relative w-full cursor-pointer"
            style={{ perspective: "1200px", minHeight: "300px" }}
            onClick={handleFlip}
            data-testid="flashcard-container"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentCard?.id}-${isFlipped}`}
                initial={{ rotateY: isFlipped ? -90 : 90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: isFlipped ? 90 : -90, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div
                  className={`relative overflow-hidden p-6 sm:p-8 min-h-[300px] flex flex-col items-center justify-center text-center rounded-2xl border transition-all duration-500 ${
                    isFlipped
                      ? "bg-gradient-to-br from-sky-300/80 via-blue-200/60 to-sky-100/50 border-sky-400/60 dark:from-white/95 dark:via-white/90 dark:to-white/85 dark:border-sky-200/40"
                      : "bg-gradient-to-br from-sky-200/80 via-blue-100/70 to-sky-100/60 border-sky-300/70 dark:from-sky-200/90 dark:via-sky-100/85 dark:to-blue-50/80 dark:border-sky-300/40"
                  } shadow-xl shadow-sky-500/[0.12] dark:shadow-sky-400/10 backdrop-blur-2xl dark:text-gray-900`}
                >
                  <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/50 via-transparent to-transparent dark:from-white/[0.08]" />
                  <div className="pointer-events-none absolute -top-24 -right-24 w-48 h-48 rounded-full bg-sky-400/15 blur-3xl dark:bg-sky-400/10" />
                  <div className="pointer-events-none absolute -bottom-16 -left-16 w-40 h-40 rounded-full bg-blue-400/10 blur-3xl dark:bg-blue-400/[0.08]" />
                  <Badge variant={isFlipped ? "default" : "secondary"} className="relative z-10 mb-4" data-testid="badge-card-side">
                    {isFlipped ? "Respuesta" : "Pregunta"}
                  </Badge>
                  <p className="relative z-10 text-base sm:text-lg leading-relaxed font-bold"
                     data-testid={isFlipped ? "text-answer" : "text-question"}>
                    {isFlipped ? currentCard?.answer : currentCard?.question}
                  </p>
                  {!isFlipped && currentCard?.hint && (
                    <p className="relative z-10 text-xs text-muted-foreground dark:text-gray-500 mt-4 italic" data-testid="text-hint">
                      Pista: {currentCard.hint}
                    </p>
                  )}
                  {isFlipped && currentCard?.explanation && (
                    <p className="relative z-10 text-xs sm:text-sm text-muted-foreground dark:text-gray-700 mt-4 leading-relaxed max-w-lg" data-testid="text-study-explanation">
                      {currentCard.explanation}
                    </p>
                  )}
                  <p className="relative z-10 text-xs text-muted-foreground dark:text-gray-500 mt-6" data-testid="text-flip-instruction">
                    {isFlipped ? "Toca para ver la pregunta" : "Toca para ver la respuesta"}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-3 mt-6">
            <Button
              variant="ghost"
              size="icon"
              onClick={goPrev}
              disabled={currentIndex === 0}
              data-testid="button-prev-card"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              onClick={handleUnknown}
              className="flex-1 max-w-[140px]"
              data-testid="button-unknown"
            >
              <X className="w-4 h-4 mr-1.5 text-rose-500" />
              Repasar
            </Button>
            <Button
              variant="outline"
              onClick={handleKnown}
              className="flex-1 max-w-[140px]"
              data-testid="button-known"
            >
              <Check className="w-4 h-4 mr-1.5 text-emerald-500" />
              Conozco
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={goNext}
              disabled={currentIndex === total - 1}
              data-testid="button-next-card"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StudyPage() {
  const params = useParams<{ id?: string }>();
  if (params.id) return <FlashcardStudy categoryId={params.id} />;
  return <CategoryList />;
}
