import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, BookOpen, Brain, ClipboardCheck, FileText, Mic } from "lucide-react";
import tutorialVideo from "@assets/closerprolanding_1771426157449.mp4";
import type { Category, QuizAttempt } from "@shared/schema";
import { CHAPTER_GUIDES, STUDY_PATH_ORDER, readLastActivity } from "@/lib/study-path";
import { useMemo } from "react";

type StatsResponse = {
  totalCards: number;
  totalStudied: number;
  totalQuizzes: number;
  knownCards: number;
  categories?: Array<{
    categoryId: number;
    knownCards: number;
    studiedCards: number;
    quizAttempts: number;
    bestScore: number | null;
  }>;
};

const EXAM_FACTS = [
  {
    id: "card-exam-format",
    title: "Formato del examen",
    body: "150 preguntas de opción múltiple. Necesitas un 70% (105 respuestas correctas) para aprobar. 15 preguntas piloto no cuentan, pero no sabes cuáles son.",
  },
  {
    id: "card-exam-time",
    title: "Tiempo del examen",
    body: "Tienes 2 horas y 30 minutos (150 minutos) para completar las 150 preguntas.",
  },
  {
    id: "card-exam-cost",
    title: "Costo y administración",
    body: "El examen cuesta $55.75 y es administrado por Pearson VUE en centros autorizados de Florida.",
  },
  {
    id: "card-exam-license",
    title: "Qué cubre la licencia 2-14",
    body: "Te autoriza a vender seguros de vida y anualidades variables en Florida. Incluye productos de vida y salud.",
  },
];

export default function Home() {
  const { data: categories, isLoading: catsLoading } = useQuery<(Category & { quizCount?: number })[]>({
    queryKey: ["/api/categories"],
  });
  const { data: stats, isLoading: statsLoading } = useQuery<StatsResponse>({
    queryKey: ["/api/stats"],
  });
  const { data: attempts } = useQuery<QuizAttempt[]>({
    queryKey: ["/api/quiz-attempts"],
  });

  const lastActivity = useMemo(() => readLastActivity(), []);
  const orderedCategories = useMemo(() => {
    if (!categories) return [];
    return STUDY_PATH_ORDER.map((name) => categories.find((cat) => cat.name === name)).filter(
      (cat): cat is Category & { quizCount?: number } => Boolean(cat),
    );
  }, [categories]);

  const firstChapter = orderedCategories[0];
  const continueHref = lastActivity?.href || (firstChapter ? `/study/${firstChapter.id}` : "/study");
  const continueLabel = lastActivity?.label || (firstChapter ? `Empezar ${firstChapter.name}` : "Empezar Capítulo 1");

  const known = stats?.knownCards || 0;
  const total = stats?.totalCards || 0;
  const readiness = total > 0 ? Math.round((known / total) * 100) : 0;
  const quizzesCompleted = stats?.totalQuizzes || attempts?.length || 0;

  const statsByCategory = useMemo(() => {
    const map = new Map<number, NonNullable<StatsResponse["categories"]>[number]>();
    stats?.categories?.forEach((item) => map.set(item.categoryId, item));
    return map;
  }, [stats]);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
      <section className="max-w-2xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground" data-testid="badge-license-type">
          Ruta de estudio · Licencia 2-14
        </p>
        <h1
          className="mt-5 text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl"
          data-testid="text-hero-title"
        >
          Estudia con un plan claro
        </h1>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg" data-testid="text-hero-description">
          Avanza capítulo por capítulo: guía, flashcards y quiz. Cuando termines, practica con el simulacro real.
        </p>
        <div className="mt-8 flex flex-col gap-2.5 sm:flex-row">
          <Link href={continueHref}>
            <Button size="lg" className="w-full sm:w-auto" data-testid="button-continue-study">
              Continuar donde quedaste
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/simulacro">
            <Button variant="outline" size="lg" className="w-full bg-background sm:w-auto" data-testid="button-start-simulacro">
              Simulacro Real 2-14
            </Button>
          </Link>
        </div>
        <p className="mt-4 text-xs text-muted-foreground" data-testid="text-continue-label">
          {continueLabel}
        </p>
      </section>

      <section className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Card className="p-5 sm:p-6" data-testid="card-readiness">
          {statsLoading ? (
            <Skeleton className="h-20 w-full" />
          ) : (
            <>
              <p className="text-xs text-muted-foreground">Preparación para el examen</p>
              <p className="mt-4 font-mono text-4xl font-medium tabular-nums tracking-[-0.04em]" data-testid="text-readiness-percent">
                {readiness}
                <span className="text-lg text-muted-foreground">%</span>
              </p>
              <Progress value={readiness} className="mt-5 h-0.5" data-testid="progress-readiness" />
            </>
          )}
        </Card>
        <Card className="p-5 sm:p-6">
          <p className="text-xs text-muted-foreground">Tarjetas dominadas</p>
          {statsLoading ? (
            <Skeleton className="mt-4 h-10 w-28" />
          ) : (
            <p className="mt-4 font-mono text-4xl font-medium tabular-nums tracking-[-0.04em]">
              {known}
              <span className="text-lg text-muted-foreground"> / {total || 754}</span>
            </p>
          )}
        </Card>
        <Card className="p-5 sm:p-6">
          <p className="text-xs text-muted-foreground">Quizzes completados</p>
          {statsLoading ? (
            <Skeleton className="mt-4 h-10 w-16" />
          ) : (
            <p className="mt-4 font-mono text-4xl font-medium tabular-nums tracking-[-0.04em]">{quizzesCompleted}</p>
          )}
        </Card>
      </section>

      <section className="mt-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.03em]">Ruta de estudio</h2>
            <p className="mt-1 text-sm text-muted-foreground">Sigue el orden. Cada capítulo tiene tres pasos.</p>
          </div>
        </div>

        {catsLoading ? (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="p-6">
                <Skeleton className="h-28 w-full" />
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {orderedCategories.map((cat, index) => {
              const chapterStats = statsByCategory.get(cat.id);
              const knownCards = chapterStats?.knownCards || 0;
              const mastery = cat.cardCount > 0 ? Math.round((knownCards / cat.cardCount) * 100) : 0;
              const guide = CHAPTER_GUIDES[cat.name];
              const quizDone = (chapterStats?.quizAttempts || 0) > 0;
              const isExam = cat.name === "Examen General";

              return (
                <Card key={cat.id} className="flex flex-col p-5 sm:p-6" data-testid={`card-path-${cat.id}`}>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-[2rem] font-medium leading-none tabular-nums tracking-[-0.05em] text-foreground/15">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className="font-mono text-xs tabular-nums text-muted-foreground"
                      data-testid={`badge-path-mastery-${cat.id}`}
                    >
                      {mastery}%
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-[-0.03em]" data-testid={`text-path-name-${cat.id}`}>
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{cat.description}</p>
                  <div className="mt-5">
                    <div className="mb-2 flex items-center justify-between text-[11px] text-muted-foreground">
                      <span className="font-mono tabular-nums">
                        {knownCards}/{cat.cardCount}
                      </span>
                      <span>{quizDone ? "Quiz listo" : "Quiz pendiente"}</span>
                    </div>
                    <Progress value={mastery} className="h-0.5" />
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {guide && (
                      <a href={guide.href} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" size="sm" className="bg-background" data-testid={`button-path-pdf-${cat.id}`}>
                          <FileText className="h-3.5 w-3.5" />
                          Guía
                        </Button>
                      </a>
                    )}
                    <Link href={`/study/${cat.id}`}>
                      <Button variant="outline" size="sm" className="bg-background" data-testid={`button-path-study-${cat.id}`}>
                        <BookOpen className="h-3.5 w-3.5" />
                        Flashcards
                      </Button>
                    </Link>
                    <Link href={isExam ? "/simulacro" : `/quiz/${cat.id}`}>
                      <Button variant="outline" size="sm" className="bg-background" data-testid={`button-path-quiz-${cat.id}`}>
                        {isExam ? <ClipboardCheck className="h-3.5 w-3.5" /> : <Brain className="h-3.5 w-3.5" />}
                        {isExam ? "Simulacro" : "Quiz"}
                      </Button>
                    </Link>
                  </div>
                  {isExam && (
                    <Link href={`/quiz/${cat.id}`}>
                      <Button variant="ghost" size="sm" className="mt-2 px-0 text-muted-foreground" data-testid="button-path-exam-quiz">
                        Banco de Examen General
                      </Button>
                    </Link>
                  )}
                  {guide?.extra?.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex text-xs text-muted-foreground underline-offset-4 hover:underline"
                    >
                      {item.label}
                    </a>
                  ))}
                </Card>
              );
            })}
          </div>
        )}
      </section>

      <section className="mt-8 flex flex-col gap-2 sm:flex-row">
        <Link href="/practica-oral">
          <Button variant="outline" size="sm" className="bg-background" data-testid="button-start-ai">
            <Mic className="h-3.5 w-3.5" />
            Práctica oral con IA
          </Button>
        </Link>
        <Link href="/documentacion">
          <Button variant="outline" size="sm" className="bg-background" data-testid="button-open-docs">
            <FileText className="h-3.5 w-3.5" />
            Ver documentación
          </Button>
        </Link>
      </section>

      <Accordion type="single" collapsible className="mt-12 border-t">
        <AccordionItem value="tutorial" className="border-b border-border/80">
          <AccordionTrigger className="py-5 text-sm font-medium hover:no-underline" data-testid="accordion-tutorial">
            Cómo usar la plataforma
          </AccordionTrigger>
          <AccordionContent>
            <div className="mb-4 overflow-hidden rounded-2xl border">
              <video src={tutorialVideo} controls playsInline className="w-full" data-testid="video-tutorial" />
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="exam-facts" className="border-0">
          <AccordionTrigger className="py-5 text-sm font-medium hover:no-underline" data-testid="accordion-exam-facts">
            Datos importantes del examen 2-14
          </AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2">
              {EXAM_FACTS.map((fact) => (
                <div key={fact.id} className="bg-background p-5" data-testid={fact.id}>
                  <h3 className="text-sm font-medium">{fact.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{fact.body}</p>
                </div>
              ))}
              <div className="bg-background p-5 sm:col-span-2" data-testid="card-exam-topics">
                <h3 className="text-sm font-medium">Temas principales</h3>
                <div className="mt-3 grid grid-cols-1 gap-1 text-sm text-muted-foreground sm:grid-cols-2">
                  <p>Naturaleza del seguro y ley de contratos</p>
                  <p>Seguros de vida</p>
                  <p>Anualidades y jubilación</p>
                  <p>Leyes de Florida, ética y regulación</p>
                </div>
              </div>
              <div className="bg-background p-5 sm:col-span-2" data-testid="card-exam-tips">
                <h3 className="text-sm font-medium">Requisitos previos</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Debes tener al menos 18 años y pasar una verificación de antecedentes. La licencia se renueva cada 2 años.
                </p>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
