"use client";

import { Button } from "@/components/ui/button";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto max-w-6xl px-5 py-20 md:px-8">
      <h1 className="text-4xl tracking-tight">The catalog did not load</h1>
      <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
        Refresh the page. If it keeps happening, the catalog is briefly unavailable.
      </p>
      <Button type="button" className="mt-8 h-11 rounded-md px-5" onClick={() => reset()}>
        Try again
      </Button>
    </main>
  );
}
