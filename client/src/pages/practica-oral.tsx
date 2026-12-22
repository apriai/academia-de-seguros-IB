import { useEffect } from "react";
import { ChevronDown, Mic } from "lucide-react";

export default function PracticaOralPage() {
  useEffect(() => {
    const existing = document.querySelector('script[src="https://unpkg.com/@elevenlabs/convai-widget-embed"]');
    if (!existing) {
      const script = document.createElement("script");
      script.src = "https://unpkg.com/@elevenlabs/convai-widget-embed";
      script.async = true;
      script.type = "text/javascript";
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className="flex min-h-[calc(100vh-3.625rem)] flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg rounded-2xl border bg-card p-8 text-center shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-10">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground" data-testid="badge-practica-oral">
          Práctica oral
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em]" data-testid="text-practica-title">Practica en voz alta</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground" data-testid="text-practica-description">
          Habla con el agente de IA cuando quieras y recibe retroalimentación en tiempo real para el examen 2-14.
        </p>
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mt-6" data-testid="cta-click-below">
          <Mic className="w-4 h-4" />
          <span>Usa el botón de abajo para comenzar</span>
          <ChevronDown className="w-4 h-4" />
        </div>
        <div className="flex items-center justify-center mt-5" data-testid="container-elevenlabs-widget">
          <elevenlabs-convai agent-id="agent_4001khpnft7jfqxvgffhtgyy01a3"></elevenlabs-convai>
        </div>
      </div>
    </div>
  );
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "elevenlabs-convai": { "agent-id": string };
    }
  }
}
