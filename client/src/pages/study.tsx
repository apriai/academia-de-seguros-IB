import { Link, useParams, useSearch } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-4xl font-semibold tracking-[-0.04em]" data-testid="text-study-title">
        Estudiar
      </h1>
      <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base" data-testid="text-study-subtitle">
        Elige un capítulo para practicar con flashcards.
      </p>

      {isLoading ? (
        <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="p-6">
              <Skeleton className="h-16 w-full" />
            </Card>
          ))}
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2">
          {categories?.map((cat, index) => (
            <Link key={cat.id} href={`/study/${cat.id}`}>
              <Card
                className="cursor-pointer p-5 transition-colors hover:bg-muted/60 sm:p-6"
                data-testid={`card-study-category-${cat.id}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-2xl tabular-nums tracking-[-0.04em] text-foreground/15">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground" data-testid={`badge-card-count-${cat.id}`}>
                    {cat.cardCount}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold tracking-[-0.02em]" data-testid={`text-study-cat-name-${cat.id}`}>
                  {cat.name}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{cat.description}</p>
              </Card>
            </Link>
          ))}
        </div>
      )}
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
    <div className="mx-auto flex min-h-[calc(100vh-3.625rem)] max-w-2xl flex-col px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <Link href="/study">
            <Button variant="ghost" size="icon" className="h-9 w-9" data-testid="button-back-categories">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-semibold tracking-[-0.02em]" data-testid="text-study-category-name">
              {category?.name}
            </h1>
            <p className="font-mono text-[11px] tabular-nums text-muted-foreground" data-testid="text-card-position">
              {currentIndex + 1} / {total}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-9 w-9" onClick={handleShuffle} data-testid="button-shuffle">
            <Shuffle className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-9 w-9" onClick={handleReset} data-testid="button-reset">
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mt-5 space-y-2">
        <Progress value={progress} className="h-0.5" data-testid="progress-study" />
        <div className="flex items-center justify-between gap-4 text-[11px] text-muted-foreground">
          <span className="font-mono tabular-nums" data-testid="text-known-count">
            {knownCards.size} conocidas
          </span>
          <span className="font-mono tabular-nums" data-testid="text-unknown-count">
            {unknownCards.size} por repasar
          </span>
        </div>
      </div>

      <div className="flex flex-1 items-center py-8">
        <div className="w-full">
          <div className="relative w-full cursor-pointer [perspective:1400px]" onClick={handleFlip} data-testid="flashcard-container">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentCard?.id}-${isFlipped}`}
                initial={{ rotateY: 78, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: -78, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 26, mass: 0.75 }}
                style={{ transformPerspective: 1400 }}
              >
                <Card className="flex min-h-[320px] flex-col items-center justify-center px-7 py-10 text-center sm:px-10">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground" data-testid="badge-card-side">
                    {isFlipped ? "Respuesta" : "Pregunta"}
                  </p>
                  <p
                    className="mt-5 text-xl font-medium leading-snug tracking-[-0.03em] sm:text-2xl"
                    data-testid={isFlipped ? "text-answer" : "text-question"}
                  >
                    {isFlipped ? currentCard?.answer : currentCard?.question}
                  </p>
                  {!isFlipped && currentCard?.hint && (
                    <p className="mt-5 max-w-md text-sm text-muted-foreground" data-testid="text-hint">
                      Pista: {currentCard.hint}
                    </p>
                  )}
                  {isFlipped && currentCard?.explanation && (
                    <p className="mt-6 max-w-md border-l border-foreground/15 pl-4 text-left text-sm leading-relaxed text-muted-foreground" data-testid="text-study-explanation">
                      {currentCard.explanation}
                    </p>
                  )}
                  <p className="mt-8 text-xs text-muted-foreground" data-testid="text-flip-instruction">
                    {isFlipped ? "Toca para ver la pregunta" : "Toca para ver la respuesta"}
                  </p>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-11 w-11"
              onClick={(event) => {
                event.stopPropagation();
                goPrev();
              }}
              disabled={currentIndex === 0}
              data-testid="button-prev-card"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              onClick={handleUnknown}
              className="h-11 min-h-11 max-w-[150px] flex-1 rounded-full"
              data-testid="button-unknown"
            >
              <X className="h-4 w-4" />
              Repasar
            </Button>
            <Button
              onClick={handleKnown}
              className="h-11 min-h-11 max-w-[150px] flex-1 rounded-full"
              data-testid="button-known"
            >
              <Check className="h-4 w-4" />
              Conozco
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-11 w-11"
              onClick={(event) => {
                event.stopPropagation();
                goNext();
              }}
              disabled={currentIndex === total - 1}
              data-testid="button-next-card"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          <div className="mt-6 flex justify-center">
            <KeyboardHints
              items={[
                { keys: "Espacio", label: "voltear" },
                { keys: "←", label: "anterior" },
                { keys: "→", label: "siguiente" },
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
