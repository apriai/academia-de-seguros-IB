import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] w-full flex items-center justify-center bg-background">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6">
          <h1 className="text-xl font-semibold">Página no encontrada</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Esa ruta no existe. Vuelve al inicio para seguir estudiando.
          </p>
          <Link href="/">
            <Button className="mt-5" data-testid="button-back-home">Ir al inicio</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
