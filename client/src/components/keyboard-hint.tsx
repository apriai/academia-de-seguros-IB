import type { ReactNode } from "react";

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-border bg-muted px-1.5 font-mono text-[10px] font-medium tabular-nums text-muted-foreground">
      {children}
    </kbd>
  );
}

export function KeyboardHints({ items }: { items: Array<{ keys: string; label: string }> }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
      {items.map((item) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          <Kbd>{item.keys}</Kbd>
          {item.label}
        </span>
      ))}
    </div>
  );
}
