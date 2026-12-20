import { Link, useParams, useSearch } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, ChevronLeft, ChevronRight, RotateCcw, Check, X, Shuffle } from "lucide-react";
import { useState, useCallback, useEffect } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Category, Flashcard, StudyProgress } from "@shared/schema";
import { motion, AnimatePresence } from "framer-motion";
import { KeyboardHints } from "@/components/keyboard-hint";
import { saveLastActivity, shouldIgnoreShortcut } from "@/lib/study-path";

function CategoryList() {
  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  return (
    <div className="h-full">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-semibold tracking-tight mb-1" data-testid="text-study-title">Estudiar</h1>
        <p className="text-sm text-muted-foreground mb-6" data-testid="text-study-subtitle">
          Elige un capítulo para practicar con flashcards.
        </p>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="p-5">
                <Skeleton className="h-12 w-full" />
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {categories?.map((cat) => (
              <Link key={cat.id} href={`/study/${cat.id}`}>
                <Card
                  className="p-4 sm:p-5 cursor-pointer hover:bg-accent/40 transition-colors"
                  data-testid={`card-study-category-${cat.id}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm" data-testid={`text-study-cat-name-${cat.id}`}>{cat.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{cat.description}</p>
                    </div>
                    <Badge variant="secondary" className="flex-shrink-0" data-testid={`badge-card-count-${cat.id}`}>
                      {cat.cardCount}
                    </Badge>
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

function FlashcardStudy({ categoryId }: { categoryId: string }) {
  const search = useSearch();
  const requestedCardId = Number(new URLSearchParams(search).get("card"));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownCards, setKnownCards] = useState<Set<number>>(new Set());
  const [unknownCards, setUnknownCards] = useState<Set<number>>(new Set());
  const [shuffled, setShuffled] = useState(false);
  const [cardOrder, setCardOrder] = useState<number[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const { data: category } = useQuery<Category>({
    queryKey: ["/api/categories", categoryId],
  });

  const { data: flashcards, isLoading } = useQuery<Flashcard[]>({
    queryKey: ["/api/categories", categoryId, "flashcards"],
  });

  const { data: progressRows } = useQuery<StudyProgress[]>({
    queryKey: ["/api/progress"],
  });

  const markProgress = useMutation({
    mutationFn: (data: { flashcardId: number; known: boolean }) =>
      apiRequest("POST", "/api/progress", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/progress"] });
    },
  });

  useEffect(() => {
    if (!category) return;
    saveLastActivity({
      href: `/study/${category.id}`,
      label: `Continuar ${category.name} · Flashcards`,
      chapterName: category.name,
      kind: "study",
    });
  }, [category]);

  useEffect(() => {
    if (!flashcards || !progressRows || hydrated) return;
    const ids = new Set(flashcards.map((card) => card.id));
    const known = new Set<number>();
    const unknown = new Set<number>();
    for (const row of progressRows) {
      if (!ids.has(row.flashcardId)) continue;
      if (row.known) known.add(row.flashcardId);
      else unknown.add(row.flashcardId);
    }
    setKnownCards(known);
    setUnknownCards(unknown);
    setHydrated(true);
  }, [flashcards, progressRows, hydrated]);

  useEffect(() => {
    if (!flashcards || !Number.isInteger(requestedCardId) || requestedCardId <= 0) return;
    const index = flashcards.findIndex((card) => card.id === requestedCardId);
    if (index >= 0) {
      setCurrentIndex(index);
      setIsFlipped(false);
    }
  }, [flashcards, requestedCardId]);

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

  const goNext = () => {
    setIsFlipped(false);
    if (currentIndex < total - 1) setCurrentIndex(currentIndex + 1);
  };

  const goPrev = () => {
    setIsFlipped(false);
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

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
    setHydrated(false);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (shouldIgnoreShortcut(event)) return;
      if (event.key === " " || event.code === "Space") {
        event.preventDefault();
        handleFlip();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "1" || event.key.toLowerCase() === "r") {
        event.preventDefault();
        handleUnknown();
      } else if (event.key === "2" || event.key.toLowerCase() === "k") {
        event.preventDefault();
        handleKnown();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center space-y-4">
          <Skeleton className="w-64 h-80 rounded-xl mx-auto" />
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
            <p className="text-muted-foreground text-sm" data-testid="text-no-cards">No hay tarjetas en esta categoría.</p>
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
              <Button variant="ghost" size="icon" className="h-11 w-11" data-testid="button-back-categories">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div>
              <h1 className="font-semibold text-sm leading-tight" data-testid="text-study-category-name">{category?.name}</h1>
              <p className="text-xs text-muted-foreground" data-testid="text-card-position">{currentIndex + 1} / {total}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-11 w-11" onClick={handleShuffle} data-testid="button-shuffle">
              <Shuffle className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-11 w-11" onClick={handleReset} data-testid="button-reset">
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 pt-3">
        <div className="max-w-3xl mx-auto space-y-2">
          <Progress value={progress} className="h-1.5" data-testid="progress-study" />
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs text-muted-foreground" data-testid="text-known-count">
              {knownCards.size} conocidas
            </span>
            <span className="text-xs text-muted-foreground" data-testid="text-unknown-count">
              {unknownCards.size} por repasar
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-6">
        <div className="w-full max-w-lg">
          <div
            className="relative w-full cursor-pointer"
            onClick={handleFlip}
            data-testid="flashcard-container"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentCard?.id}-${isFlipped}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
              >
                <Card className="p-6 sm:p-8 min-h-[280px] flex flex-col items-center justify-center text-center">
                  <Badge variant="secondary" className="mb-4" data-testid="badge-card-side">
                    {isFlipped ? "Respuesta" : "Pregunta"}
                  </Badge>
                  <p
                    className="text-base sm:text-lg leading-relaxed font-medium"
                    data-testid={isFlipped ? "text-answer" : "text-question"}
                  >
                    {isFlipped ? currentCard?.answer : currentCard?.question}
                  </p>
                  {!isFlipped && currentCard?.hint && (
                    <p className="text-xs text-muted-foreground mt-4" data-testid="text-hint">
                      Pista: {currentCard.hint}
                    </p>
                  )}
                  {isFlipped && currentCard?.explanation && (
                    <p className="text-sm text-muted-foreground mt-4 leading-relaxed max-w-lg" data-testid="text-study-explanation">
                      {currentCard.explanation}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground mt-6" data-testid="text-flip-instruction">
                    {isFlipped ? "Toca para ver la pregunta" : "Toca para ver la respuesta"}
                  </p>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-2 mt-6">
            <Button
              variant="ghost"
              size="icon"
              className="h-11 w-11"
              onClick={goPrev}
              disabled={currentIndex === 0}
              data-testid="button-prev-card"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              onClick={handleUnknown}
              className="flex-1 max-w-[150px] min-h-11"
              data-testid="button-unknown"
            >
              <X className="w-4 h-4" />
              Repasar
            </Button>
            <Button
              variant="outline"
              onClick={handleKnown}
              className="flex-1 max-w-[150px] min-h-11"
              data-testid="button-known"
            >
              <Check className="w-4 h-4" />
              Conozco
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-11 w-11"
              onClick={goNext}
              disabled={currentIndex === total - 1}
              data-testid="button-next-card"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          <div className="mt-5 flex justify-center">
            <KeyboardHints
              items={[
                { keys: "Espacio", label: "voltear" },
                { keys: "← →", label: "navegar" },
                { keys: "1", label: "repasar" },
                { keys: "2", label: "conozco" },
              ]}
            />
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
