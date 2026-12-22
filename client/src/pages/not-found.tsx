import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] w-full items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <p className="font-mono text-xs tabular-nums text-muted-foreground">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em]">Página no encontrada</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Esa ruta no existe. Vuelve al inicio para seguir estudiando.
        </p>
        <Link href="/">
          <Button className="mt-6 rounded-full" data-testid="button-back-home">Ir al inicio</Button>
        </Link>
      </div>
    </div>
  );
}
