import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  BookOpen,
  Brain,
  Clock,
  FileText,
  CheckCircle,
  Target,
  ListChecks,
  Mic,
  ArrowRight,
  ClipboardCheck,
} from "lucide-react";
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
    <div className="h-full">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        <section className="space-y-4">
          <Badge variant="secondary" data-testid="badge-license-type">Ruta de estudio · Licencia 2-14</Badge>
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight" data-testid="text-hero-title">
              Estudia con un plan claro
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base max-w-xl leading-relaxed" data-testid="text-hero-description">
              Avanza capítulo por capítulo: guía, flashcards y quiz. Cuando termines, practica con el simulacro real.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Link href={continueHref}>
              <Button size="lg" className="w-full sm:w-auto min-h-11" data-testid="button-continue-study">
                Continuar donde quedaste
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/simulacro">
              <Button variant="outline" size="lg" className="w-full sm:w-auto min-h-11" data-testid="button-start-simulacro">
                <ClipboardCheck className="w-4 h-4" />
                Simulacro Real 2-14
              </Button>
            </Link>
          </div>
          <p className="text-xs text-muted-foreground" data-testid="text-continue-label">{continueLabel}</p>
        </section>

        <section>
          <Card className="p-5 sm:p-6" data-testid="card-readiness">
            {statsLoading ? (
              <Skeleton className="h-20 w-full" />
            ) : (
              <div className="space-y-4">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium">Preparación para el examen</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {known} de {total} tarjetas dominadas · {quizzesCompleted} quizzes completados
                    </p>
                  </div>
                  <p className="text-2xl font-semibold tabular-nums" data-testid="text-readiness-percent">{readiness}%</p>
                </div>
                <Progress value={readiness} className="h-2" data-testid="progress-readiness" />
              </div>
            )}
          </Card>
        </section>

        <section className="space-y-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">Ruta de Estudio</h2>
            <p className="text-sm text-muted-foreground mt-1">Sigue el orden recomendado. Cada capítulo tiene tres pasos.</p>
          </div>

          {catsLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="p-5"><Skeleton className="h-24 w-full" /></Card>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {orderedCategories.map((cat, index) => {
                const chapterStats = statsByCategory.get(cat.id);
                const knownCards = chapterStats?.knownCards || 0;
                const mastery = cat.cardCount > 0 ? Math.round((knownCards / cat.cardCount) * 100) : 0;
                const guide = CHAPTER_GUIDES[cat.name];
                const quizDone = (chapterStats?.quizAttempts || 0) > 0;
                const isExam = cat.name === "Examen General";

                return (
                  <Card key={cat.id} className="p-5" data-testid={`card-path-${cat.id}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">Paso {index + 1}</p>
                        <h3 className="font-semibold mt-0.5" data-testid={`text-path-name-${cat.id}`}>{cat.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{cat.description}</p>
                      </div>
                      <Badge variant={mastery >= 70 ? "default" : "secondary"} data-testid={`badge-path-mastery-${cat.id}`}>
                        {mastery}%
                      </Badge>
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{knownCards}/{cat.cardCount} dominadas</span>
                        <span>{quizDone ? "Quiz completado" : "Quiz pendiente"}</span>
                      </div>
                      <Progress value={mastery} className="h-1.5" />
                    </div>
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {guide && (
                        <a href={guide.href} target="_blank" rel="noopener noreferrer">
                          <Button variant="outline" className="w-full min-h-11 justify-start" data-testid={`button-path-pdf-${cat.id}`}>
                            <FileText className="w-4 h-4" />
                            1. Guía PDF
                          </Button>
                        </a>
                      )}
                      <Link href={`/study/${cat.id}`}>
                        <Button variant="outline" className="w-full min-h-11 justify-start" data-testid={`button-path-study-${cat.id}`}>
                          <BookOpen className="w-4 h-4" />
                          2. Flashcards
                        </Button>
                      </Link>
                      <Link href={isExam ? "/simulacro" : `/quiz/${cat.id}`}>
                        <Button variant="outline" className="w-full min-h-11 justify-start" data-testid={`button-path-quiz-${cat.id}`}>
                          {isExam ? <ClipboardCheck className="w-4 h-4" /> : <Brain className="w-4 h-4" />}
                          {isExam ? "3. Simulacro" : "3. Quiz"}
                        </Button>
                      </Link>
                    </div>
                    {isExam && (
                      <div className="mt-2">
                        <Link href={`/quiz/${cat.id}`}>
                          <Button variant="ghost" className="w-full min-h-11" data-testid="button-path-exam-quiz">
                            Practicar el banco de Examen General
                          </Button>
                        </Link>
                      </div>
                    )}
                    {guide?.extra?.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center min-h-11 mt-1 text-sm text-muted-foreground underline-offset-4 hover:underline"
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

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <Link href="/practica-oral">
            <Button variant="outline" className="w-full min-h-11" data-testid="button-start-ai">
              <Mic className="w-4 h-4" />
              Práctica oral con IA
            </Button>
          </Link>
          <Link href="/documentacion">
            <Button variant="outline" className="w-full min-h-11" data-testid="button-open-docs">
              <FileText className="w-4 h-4" />
              Ver documentación
            </Button>
          </Link>
        </section>

        <Accordion type="single" collapsible className="rounded-xl border px-4">
          <AccordionItem value="tutorial" className="border-b">
            <AccordionTrigger className="text-sm" data-testid="accordion-tutorial">Cómo usar la plataforma</AccordionTrigger>
            <AccordionContent>
              <div className="rounded-lg overflow-hidden border">
                <video src={tutorialVideo} controls playsInline className="w-full" data-testid="video-tutorial" />
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="exam-facts" className="border-0">
            <AccordionTrigger className="text-sm" data-testid="accordion-exam-facts">Datos importantes del examen 2-14</AccordionTrigger>
            <AccordionContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2">
                <div className="rounded-lg border p-4" data-testid="card-exam-format">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    <h3 className="font-medium text-sm">Formato del examen</h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    150 preguntas de opción múltiple. Necesitas un 70% (105 respuestas correctas) para aprobar.
                    15 preguntas piloto no cuentan, pero no sabes cuáles son.
                  </p>
                </div>
                <div className="rounded-lg border p-4" data-testid="card-exam-time">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <h3 className="font-medium text-sm">Tiempo del examen</h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Tienes 2 horas y 30 minutos (150 minutos) para completar las 150 preguntas.
                  </p>
                </div>
                <div className="rounded-lg border p-4" data-testid="card-exam-cost">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-4 h-4 text-muted-foreground" />
                    <h3 className="font-medium text-sm">Costo y administración</h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    El examen cuesta $55.75 y es administrado por Pearson VUE en centros autorizados de Florida.
                  </p>
                </div>
                <div className="rounded-lg border p-4" data-testid="card-exam-license">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-muted-foreground" />
                    <h3 className="font-medium text-sm">Qué cubre la licencia 2-14</h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Te autoriza a vender seguros de vida y anualidades variables en Florida. Incluye productos de vida y salud.
                  </p>
                </div>
                <div className="rounded-lg border p-4 sm:col-span-2" data-testid="card-exam-topics">
                  <div className="flex items-center gap-2 mb-2">
                    <ListChecks className="w-4 h-4 text-muted-foreground" />
                    <h3 className="font-medium text-sm">Temas principales</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-muted-foreground">
                    <p>Naturaleza del seguro y ley de contratos</p>
                    <p>Seguros de vida</p>
                    <p>Anualidades y jubilación</p>
                    <p>Leyes de Florida, ética y regulación</p>
                  </div>
                </div>
                <div className="rounded-lg border p-4 sm:col-span-2" data-testid="card-exam-tips">
                  <h3 className="font-medium text-sm mb-1">Requisitos previos</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Debes tener al menos 18 años y pasar una verificación de antecedentes. La licencia se renueva cada 2 años.
                  </p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
