import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Brain, Clock, FileText, CheckCircle, AlertTriangle, Target, ListChecks, Mic } from "lucide-react";
import tutorialVideo from "@assets/closerprolanding_1771426157449.mp4";

export default function Home() {
  return (
    <div className="h-full">
      <section className="px-4 sm:px-6 pt-[15px] pb-[15px]">
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4" data-testid="badge-license-type">Licencia 2-14 </Badge>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 leading-tight" data-testid="text-hero-title">
            Domina tu examen de<br />
            <span className="text-primary">seguros de vida</span>
          </h1>
          <p className="text-muted-foreground text-sm sm:text-base max-w-lg mx-auto mb-8 leading-relaxed" data-testid="text-hero-description">IA, Flashcards interactivas y quizzes diseñados para ayudarte a aprobar el examen de licencia 2-14 en tu primer intento.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/study">
              <Button size="lg" data-testid="button-start-study">
                <BookOpen className="w-4 h-4 mr-2" />
                Comenzar a estudiar
              </Button>
            </Link>
            <Link href="/quiz">
              <Button variant="outline" size="lg" data-testid="button-start-quiz">
                <Brain className="w-4 h-4 mr-2" />
                Tomar un quiz
              </Button>
            </Link>
            <Link href="/practica-oral">
              <Button variant="outline" size="lg" data-testid="button-start-ai">
                <Mic className="w-4 h-4 mr-2" />
                Práctica con IA
              </Button>
            </Link>
          </div>
        </div>
      </section>
      <section className="px-4 sm:px-6 pb-10">
        <div className="max-w-2xl mx-auto">
          <div className="rounded-md overflow-hidden border shadow-lg">
            <video
              src={tutorialVideo}
              controls
              playsInline
              className="w-full"
              data-testid="video-tutorial"
            />
          </div>
        </div>
      </section>
      <section className="px-4 sm:px-6 pb-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-lg font-semibold tracking-tight mb-5" data-testid="text-exam-overview-heading">
            Datos Importantes del Examen 2-14
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            <Card className="p-5" data-testid="card-exam-format">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm leading-snug">Formato del Examen</h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">150 preguntas de opción múltiple. Necesitas un 70% (105 respuestas correctas) para aprobar.
                  15 preguntas “piloto” o de prueba que NO cuentan, pero no sabes cuáles son.</p>
                </div>
              </div>
            </Card>

            <Card className="p-5" data-testid="card-exam-time">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm leading-snug">Tiempo del Examen</h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    Tienes 2 horas y 30 minutos (150 minutos) para completar las 150 preguntas. Aproximadamente 1 minuto por pregunta.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-5" data-testid="card-exam-cost">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0 bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Target className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm leading-snug">Costo y administración</h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    El examen cuesta $55.75 y es administrado por Pearson VUE. Se puede tomar en centros de prueba autorizados en todo Florida.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-5" data-testid="card-exam-license">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0 bg-violet-500/10 text-violet-600 dark:text-violet-400">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm leading-snug">Qué cubre la licencia 2-14</h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">Te autoriza a vender seguros de Vida y Anualidades Variables en el estado de Florida. Incluye productos de vida y salud.</p>
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-5 mb-4" data-testid="card-exam-topics">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0 bg-rose-500/10 text-rose-600 dark:text-rose-400">
                <ListChecks className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-sm leading-snug mb-2">Temas Principales del Examen</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                  <p className="text-xs text-muted-foreground leading-relaxed flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                    Naturaleza del Seguro y Ley de Contratos (25)
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                    Seguros de Vida (35)
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-500 flex-shrink-0" />
                    Anualidades y jubilación (30)
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 flex-shrink-0" />
                    Leyes de Florida, ética y regulación (35)
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 flex-shrink-0" />
                    Preguntas de práctica del examen (57)
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-5" data-testid="card-exam-tips">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-sm leading-snug mb-1">Requisitos Previos</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">Debes tener al menos 18 años de edad y pasar una verificación de antecedentes (fingerprinting). La licencia se renueva cada 2 años.</p>
              </div>
            </div>
          </Card>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            <Link href="/study">
              <Button data-testid="button-start-study-bottom">
                <BookOpen className="w-4 h-4 mr-2" />
                Comenzar a estudiar
              </Button>
            </Link>
            <Link href="/quiz">
              <Button variant="outline" data-testid="button-start-quiz-bottom">
                <Brain className="w-4 h-4 mr-2" />
                Tomar un quiz
              </Button>
            </Link>
            <Link href="/practica-oral">
              <Button variant="outline" data-testid="button-start-ai-bottom">
                <Mic className="w-4 h-4 mr-2" />
                Práctica con IA
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
