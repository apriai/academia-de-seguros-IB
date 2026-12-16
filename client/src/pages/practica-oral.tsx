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
    <div className="h-full flex flex-col items-center justify-center px-4">
      <div className="text-center mb-6">
        <Badge variant="secondary" className="mb-3" data-testid="badge-practica-oral">
          Practica con IA
        </Badge>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2" data-testid="text-practica-title">On The Go!</h1>
        <p className="text-muted-foreground text-sm max-w-md mx-auto" data-testid="text-practica-description">Practica para tu examen con nuestro agente de IA en cualquier momento y lugar. Recibe retroalimentacion en tiempo real.</p>
      </div>
      <div className="flex flex-col items-center gap-3 animate-pulse" data-testid="cta-click-below">
        <div className="flex items-center gap-2 text-primary">
          <Mic className="w-4 h-4" />
          <span className="text-sm font-medium tracking-wide uppercase">Haz click en el boton de abajo</span>
          <Mic className="w-4 h-4" />
        </div>
        <div className="flex flex-col items-center">
          <ChevronDown className="w-5 h-5 text-primary" />
          <ChevronDown className="w-5 h-5 text-primary -mt-2 opacity-70" />
          <ChevronDown className="w-5 h-5 text-primary -mt-2 opacity-40" />
        </div>
      </div>
      <div className="flex items-center justify-center mt-4" data-testid="container-elevenlabs-widget">
        <elevenlabs-convai agent-id="agent_4001khpnft7jfqxvgffhtgyy01a3"></elevenlabs-convai>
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
