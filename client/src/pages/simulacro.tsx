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
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div>
          <Badge variant="secondary" className="mb-3">Simulacro Real 2-14</Badge>
          <h1 className="text-2xl font-semibold tracking-tight" data-testid="text-simulacro-title">Examen cronometrado</h1>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
            Preguntas aleatorias del banco de Examen General. El umbral para aprobar es 70%. Durante el simulacro no se muestran las respuestas.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Card className="p-5">
            <h2 className="font-medium">50 preguntas</h2>
            <p className="text-sm text-muted-foreground mt-1 mb-4">1 hora · práctica intermedia</p>
            <Button className="w-full min-h-11" onClick={() => startExam(50)} data-testid="button-simulacro-50">
              Comenzar 50
            </Button>
          </Card>
          <Card className="p-5">
            <h2 className="font-medium">100 preguntas</h2>
            <p className="text-sm text-muted-foreground mt-1 mb-4">2 horas · simulación completa</p>
            <Button className="w-full min-h-11" onClick={() => startExam(100)} data-testid="button-simulacro-100">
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
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <Card className="p-6 sm:p-8" data-testid="card-simulacro-report">
          <Badge variant={passed ? "default" : "secondary"} className="mb-3" data-testid="badge-simulacro-result">
            {passed ? "Aprobado" : "No aprobado"}
          </Badge>
          <h1 className="text-3xl font-semibold tabular-nums" data-testid="text-simulacro-score">{score}%</h1>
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
                  <Badge variant={isCorrect ? "default" : "secondary"}>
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
                  <div className="mt-3 rounded-lg border bg-muted/40 p-3 text-sm leading-relaxed">
                    <p className="font-medium mb-1">Explicación</p>
                    <p className="text-muted-foreground">{question.flashcard.explanation || question.flashcard.answer}</p>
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
    <div className="h-full flex flex-col">
      <div className="px-4 sm:px-6 py-4 border-b flex-shrink-0">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="h-11 w-11" onClick={() => setQuestionCount(null)} data-testid="button-exit-simulacro">
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="font-semibold text-sm">Simulacro Real 2-14</h1>
              <p className="text-xs text-muted-foreground">Pregunta {currentIndex + 1} de {questions.length}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={remaining < 300 ? "destructive" : "secondary"} className="gap-1" data-testid="badge-simulacro-timer">
              <Clock className="w-3 h-3" />
              {formatTime(remaining)}
            </Badge>
            <Button className="min-h-11" onClick={submitExam} data-testid="button-submit-simulacro">Entregar</Button>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 pt-3">
        <div className="max-w-5xl mx-auto">
          <Progress value={(answeredCount / questions.length) * 100} className="h-1.5" />
        </div>
      </div>

      <div className="flex-1 overflow-auto px-4 sm:px-6 py-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-6">
          <div>
            <Card className="p-5 sm:p-6 mb-4">
              <p className="text-xs text-muted-foreground mb-2">Pregunta</p>
              <p className="font-medium text-base sm:text-lg leading-relaxed" data-testid="text-simulacro-question">
                {currentQuestion?.flashcard.question}
              </p>
            </Card>
            <div className="space-y-2">
              {currentQuestion?.options.map((option, index) => {
                const selected = answers[currentIndex] === index;
                return (
                  <button
                    key={index}
                    onClick={() => setAnswers((prev) => ({ ...prev, [currentIndex]: index }))}
                    className={`w-full rounded-xl border px-4 py-3.5 text-left text-sm min-h-12 ${
                      selected ? "border-primary bg-primary/5" : "hover:bg-accent/50"
                    }`}
                    data-testid={`button-simulacro-option-${index}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-md border flex items-center justify-center text-xs font-medium">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="leading-relaxed">{option}</span>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="flex gap-2 mt-4">
              <Button
                variant="outline"
                className="flex-1 min-h-11"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((index) => index - 1)}
              >
                Anterior
              </Button>
              <Button
                className="flex-1 min-h-11"
                disabled={currentIndex === questions.length - 1}
                onClick={() => setCurrentIndex((index) => index + 1)}
              >
                Siguiente
              </Button>
            </div>
            <div className="mt-4">
              <KeyboardHints
                items={[
                  { keys: "1–4 / A–D", label: "elegir" },
                  { keys: "← →", label: "navegar" },
                ]}
              />
            </div>
          </div>

          <Card className="p-4 h-fit">
            <p className="text-xs text-muted-foreground mb-3">{answeredCount} respondidas</p>
            <div className="grid grid-cols-5 gap-1.5">
              {questions.map((_, index) => {
                const answered = answers[index] !== undefined;
                return (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-10 rounded-md text-xs border ${
                      index === currentIndex
                        ? "border-primary bg-primary text-primary-foreground"
                        : answered
                          ? "bg-muted"
                          : "hover:bg-accent"
                    }`}
                    data-testid={`button-simulacro-nav-${index}`}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 flex items-center gap-3 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-muted border" /> respondida</span>
              <span className="inline-flex items-center gap-1"><span className="w-3 h-3 rounded-sm border" /> pendiente</span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
