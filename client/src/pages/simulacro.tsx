import { Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Clock } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Category, Flashcard } from "@shared/schema";
import { KeyboardHints } from "@/components/keyboard-hint";
import { saveLastActivity, shouldIgnoreShortcut } from "@/lib/study-path";

interface ExamQuestion {
  flashcard: Flashcard;
  options: string[];
  correctIndex: number;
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

function formatTime(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export default function SimulacroPage() {
  const [questionCount, setQuestionCount] = useState<50 | 100 | null>(null);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [remaining, setRemaining] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [sessionSeed, setSessionSeed] = useState(0);
  const savedRef = useRef(false);

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });
  const examCategory = categories?.find((cat) => cat.name === "Examen General");

  const { data: flashcards, isLoading } = useQuery<Flashcard[]>({
    queryKey: ["/api/categories", String(examCategory?.id ?? ""), "flashcards"],
    enabled: Boolean(examCategory?.id),
  });

  const saveAttempt = useMutation({
    mutationFn: async (data: { categoryId: number; totalQuestions: number; correctAnswers: number }) => {
      const res = await apiRequest("POST", "/api/quiz-attempts", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/quiz-attempts"] });
    },
  });

  useEffect(() => {
    saveLastActivity({
      href: "/simulacro",
      label: "Continuar Simulacro Real 2-14",
      chapterName: "Examen General",
      kind: "simulacro",
    });
  }, []);

  const pool = useMemo(() => (flashcards || []).filter(hasRealOptions), [flashcards]);

  const questions: ExamQuestion[] = useMemo(() => {
    if (!questionCount || pool.length === 0) return [];
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(questionCount, shuffled.length)).map((fc) => ({
      flashcard: fc,
      options: fc.options || [],
      correctIndex: fc.correctIndex ?? 0,
    }));
  }, [pool, questionCount, sessionSeed]);

  const durationSeconds = questionCount === 50 ? 60 * 60 : 2 * 60 * 60;

  useEffect(() => {
    if (!startedAt || finished) return;
    const tick = () => {
      const spent = Math.floor((Date.now() - startedAt) / 1000);
      const left = Math.max(durationSeconds - spent, 0);
      setRemaining(left);
      setElapsed(spent);
      if (left === 0) {
        setFinished(true);
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [startedAt, finished, durationSeconds]);

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.reduce((sum, question, index) => {
    return answers[index] === question.correctIndex ? sum + 1 : sum;
  }, 0);

  const startExam = (count: 50 | 100) => {
    setQuestionCount(count);
    setStartedAt(Date.now());
    setRemaining(count === 50 ? 60 * 60 : 2 * 60 * 60);
    setCurrentIndex(0);
    setAnswers({});
    setFinished(false);
    setElapsed(0);
    savedRef.current = false;
    setSessionSeed((n) => n + 1);
  };

  const persistAttempt = (scoreCorrect: number) => {
    if (!examCategory || questions.length === 0 || savedRef.current) return;
    savedRef.current = true;
    saveAttempt.mutate({
      categoryId: examCategory.id,
      totalQuestions: questions.length,
      correctAnswers: scoreCorrect,
    });
  };

  const submitExam = () => {
    if (!examCategory || questions.length === 0 || finished) return;
    const spent = startedAt ? Math.floor((Date.now() - startedAt) / 1000) : elapsed;
    const scoreCorrect = questions.reduce((sum, question, index) => {
      return answers[index] === question.correctIndex ? sum + 1 : sum;
    }, 0);
    setElapsed(spent);
    setFinished(true);
    persistAttempt(scoreCorrect);
  };

  useEffect(() => {
    if (finished && remaining === 0 && startedAt) {
      persistAttempt(correctCount);
    }
  }, [finished, remaining]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (shouldIgnoreShortcut(event) || !questionCount || finished) return;
      const key = event.key.toLowerCase();
      const optionIndex = ["1", "2", "3", "4"].includes(event.key)
        ? Number(event.key) - 1
        : ["a", "b", "c", "d"].includes(key)
          ? key.charCodeAt(0) - 97
          : -1;
      if (optionIndex >= 0 && currentQuestion && optionIndex < currentQuestion.options.length) {
        event.preventDefault();
        setAnswers((prev) => ({ ...prev, [currentIndex]: optionIndex }));
      } else if (event.key === "ArrowRight" || event.key === "Enter") {
        event.preventDefault();
        setCurrentIndex((index) => Math.min(index + 1, questions.length - 1));
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setCurrentIndex((index) => Math.max(index - 1, 0));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (isLoading || !categories) {
    return (
      <div className="h-full flex items-center justify-center">
        <Skeleton className="w-80 h-64 rounded-xl" />
      </div>
    );
  }

  if (!examCategory || pool.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <p className="text-sm text-muted-foreground">No hay suficientes preguntas de Examen General para armar el simulacro.</p>
      </div>
    );
  }

  if (!questionCount) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Simulacro Real 2-14</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl" data-testid="text-simulacro-title">
          Examen cronometrado
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
          Preguntas aleatorias del banco de Examen General. El umbral para aprobar es 70%. Durante el simulacro no se muestran las respuestas.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Card className="p-6">
            <p className="font-mono text-3xl font-medium tabular-nums tracking-[-0.04em]">50</p>
            <p className="mt-2 text-sm text-muted-foreground">1 hora · práctica intermedia</p>
            <Button className="mt-6 h-11 w-full rounded-full" onClick={() => startExam(50)} data-testid="button-simulacro-50">
              Comenzar 50
            </Button>
          </Card>
          <Card className="p-6">
            <p className="font-mono text-3xl font-medium tabular-nums tracking-[-0.04em]">100</p>
            <p className="mt-2 text-sm text-muted-foreground">2 horas · simulación completa</p>
            <Button variant="outline" className="mt-6 h-11 w-full rounded-full bg-background" onClick={() => startExam(100)} data-testid="button-simulacro-100">
              Comenzar 100
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  if (finished) {
    const score = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;
    const passed = score >= 70;
    return (
      <div className="mx-auto max-w-2xl space-y-8 px-4 py-12 sm:px-6">
        <Card className="p-6 sm:p-8" data-testid="card-simulacro-report">
          <Badge className={passed ? "tone-pass border-transparent" : "tone-fail border-transparent"} data-testid="badge-simulacro-result">
            {passed ? "Aprobado" : "No aprobado"}
          </Badge>
          <h1 className="mt-4 font-mono text-5xl font-medium tabular-nums tracking-[-0.04em]" data-testid="text-simulacro-score">{score}%</h1>
          <p className="text-sm text-muted-foreground mt-2">
            {correctCount} de {questions.length} correctas · meta 70%
          </p>
          <div className="grid grid-cols-2 gap-3 mt-5 text-sm">
            <div className="rounded-lg border p-3">
              <p className="text-xs text-muted-foreground">Tiempo usado</p>
              <p className="font-medium mt-1" data-testid="text-simulacro-time">{formatTime(elapsed)}</p>
            </div>
            <div className="rounded-lg border p-3">
              <p className="text-xs text-muted-foreground">Respondidas</p>
              <p className="font-medium mt-1">{answeredCount}/{questions.length}</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 mt-6">
            <Button className="min-h-11" onClick={() => setQuestionCount(null)} data-testid="button-simulacro-retry">
              Nuevo simulacro
            </Button>
            <Link href="/">
              <Button variant="outline" className="min-h-11 w-full sm:w-auto">Volver a la ruta</Button>
            </Link>
          </div>
        </Card>

        <div className="space-y-3">
          <h2 className="font-semibold">Revisión de respuestas</h2>
          {questions.map((question, index) => {
            const selected = answers[index];
            const isCorrect = selected === question.correctIndex;
            return (
              <Card key={question.flashcard.id} className="p-5" data-testid={`card-simulacro-review-${index}`}>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <p className="text-xs text-muted-foreground">Pregunta {index + 1}</p>
                <Badge className={selected === undefined ? "" : isCorrect ? "tone-pass border-transparent" : "tone-fail border-transparent"} variant={selected === undefined ? "secondary" : "outline"}>
                  {selected === undefined ? "Sin responder" : isCorrect ? "Correcta" : "Incorrecta"}
                </Badge>
                </div>
                <p className="text-sm font-medium leading-relaxed">{question.flashcard.question}</p>
                <div className="mt-3 space-y-1.5">
                  {question.options.map((option, optionIndex) => (
                    <p
                      key={optionIndex}
                      className={`text-sm leading-relaxed ${
                        optionIndex === question.correctIndex
                          ? "text-foreground font-medium"
                          : optionIndex === selected
                            ? "text-destructive"
                            : "text-muted-foreground"
                      }`}
                    >
                      {String.fromCharCode(65 + optionIndex)}. {option}
                      {optionIndex === question.correctIndex ? " · correcta" : ""}
                      {optionIndex === selected && optionIndex !== question.correctIndex ? " · tu respuesta" : ""}
                    </p>
                  ))}
                </div>
                {(question.flashcard.explanation || question.flashcard.answer) && (
                  <div className="mt-4 border-l border-foreground/20 pl-4 text-sm leading-relaxed">
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">Explicación</p>
                    <p className="mt-2 text-foreground/80">{question.flashcard.explanation || question.flashcard.answer}</p>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => setQuestionCount(null)} data-testid="button-exit-simulacro">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-sm font-semibold tracking-[-0.02em]">Simulacro Real 2-14</h1>
            <p className="font-mono text-[11px] tabular-nums text-muted-foreground">
              Pregunta {currentIndex + 1} de {questions.length}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 font-mono text-xs tabular-nums ${remaining < 300 ? "tone-fail border-transparent" : ""}`}
            data-testid="badge-simulacro-timer"
          >
            <Clock className="h-3 w-3" />
            {formatTime(remaining)}
          </span>
          <Button className="h-8 min-h-0 rounded-full px-4 text-xs" onClick={submitExam} data-testid="button-submit-simulacro">
            Entregar
          </Button>
        </div>
      </div>

      <Progress value={(answeredCount / questions.length) * 100} className="mt-5 h-0.5" />

      <div className="grid grid-cols-1 gap-8 py-8 lg:grid-cols-[minmax(0,42rem)_220px]">
        <div className="mx-auto w-full max-w-2xl lg:mx-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">Pregunta</p>
          <p className="mt-3 text-xl font-medium leading-snug tracking-[-0.03em] sm:text-2xl" data-testid="text-simulacro-question">
            {currentQuestion?.flashcard.question}
          </p>
          <div className="mt-8 space-y-2">
            {currentQuestion?.options.map((option, index) => {
              const selected = answers[currentIndex] === index;
              return (
                <button
                  key={index}
                  onClick={() => setAnswers((prev) => ({ ...prev, [currentIndex]: index }))}
                  className={`choice ${selected ? "is-selected" : ""}`}
                  data-testid={`button-simulacro-option-${index}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md border font-mono text-[11px] tabular-nums">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="leading-relaxed">{option}</span>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex gap-2">
            <Button
              variant="outline"
              className="h-11 flex-1 rounded-full bg-background"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((index) => index - 1)}
            >
              Anterior
            </Button>
            <Button
              className="h-11 flex-1 rounded-full"
              disabled={currentIndex === questions.length - 1}
              onClick={() => setCurrentIndex((index) => index + 1)}
            >
              Siguiente
            </Button>
          </div>
          <div className="mt-4">
            <KeyboardHints
              items={[
                { keys: "1–4", label: "elegir" },
                { keys: "A–D", label: "opción" },
                { keys: "← →", label: "navegar" },
              ]}
            />
          </div>
        </div>

        <Card className="h-fit p-4">
          <p className="mb-3 font-mono text-xs tabular-nums text-muted-foreground">{answeredCount} respondidas</p>
          <div className="grid grid-cols-5 gap-1.5">
            {questions.map((_, index) => {
              const answered = answers[index] !== undefined;
              return (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-9 rounded-md border font-mono text-[11px] tabular-nums ${
                    index === currentIndex
                      ? "border-primary bg-primary text-primary-foreground"
                      : answered
                        ? "bg-muted"
                        : "hover:bg-muted"
                  }`}
                  data-testid={`button-simulacro-nav-${index}`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
