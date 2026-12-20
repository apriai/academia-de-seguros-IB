import { useEffect, useMemo, useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, Search } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import type { Category, Flashcard } from "@shared/schema";
import { Kbd } from "@/components/keyboard-hint";

type SearchCard = Flashcard & { categoryName?: string };

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [, setLocation] = useLocation();

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: cards } = useQuery<Flashcard[]>({
    queryKey: ["/api/flashcards"],
    enabled: open,
  });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const categoryNameById = useMemo(() => {
    const map = new Map<number, string>();
    categories?.forEach((cat) => map.set(cat.id, cat.name));
    return map;
  }, [categories]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!cards || q.length < 2) return [] as SearchCard[];
    return cards
      .filter((card) => {
        const haystack = [card.question, card.answer, card.explanation, card.hint]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      })
      .slice(0, 20)
      .map((card) => ({ ...card, categoryName: categoryNameById.get(card.categoryId) }));
  }, [cards, query, categoryNameById]);

  const goToCard = (card: SearchCard) => {
    setOpen(false);
    setQuery("");
    setLocation(`/study/${card.categoryId}?card=${card.id}`);
  };

  return (
    <>
      <Button
        variant="outline"
        className="h-11 gap-2 px-3 text-muted-foreground"
        onClick={() => setOpen(true)}
        data-testid="button-open-search"
      >
        <Search className="w-4 h-4" />
        <span className="hidden sm:inline">Buscar</span>
        <span className="hidden md:inline-flex items-center gap-1">
          <Kbd>{typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl"}</Kbd>
          <Kbd>K</Kbd>
        </span>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput
          placeholder="Buscar conceptos, preguntas o explicaciones..."
          value={query}
          onValueChange={setQuery}
          data-testid="input-quick-search"
        />
        <CommandList>
          <CommandEmpty>
            {query.trim().length < 2
              ? "Escribe al menos 2 caracteres para buscar en las 754 tarjetas."
              : "No se encontraron coincidencias."}
          </CommandEmpty>
          {results.length > 0 && (
            <CommandGroup heading="Tarjetas">
              {results.map((card) => (
                <CommandItem
                  key={card.id}
                  value={`${card.question} ${card.answer} ${card.id}`}
                  onSelect={() => goToCard(card)}
                  className="items-start py-3"
                  data-testid={`search-result-${card.id}`}
                >
                  <BookOpen className="mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium leading-snug">{card.question}</p>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{card.answer}</p>
                    {card.explanation && (
                      <p className="text-xs text-muted-foreground/80 mt-1 line-clamp-2">{card.explanation}</p>
                    )}
                    <p className="text-[11px] text-muted-foreground mt-1">{card.categoryName}</p>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          )}
        </CommandList>
      </CommandDialog>
    </>
  );
}
