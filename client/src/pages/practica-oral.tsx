import { useEffect } from "react";
import { Badge } from "@/components/ui/badge";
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
    <div className="h-full flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg rounded-xl border bg-card p-6 sm:p-8 text-center">
        <Badge variant="secondary" className="mb-3" data-testid="badge-practica-oral">
          Práctica oral
        </Badge>
        <h1 className="text-2xl font-semibold tracking-tight mb-2" data-testid="text-practica-title">Practica en voz alta</h1>
        <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed" data-testid="text-practica-description">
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
