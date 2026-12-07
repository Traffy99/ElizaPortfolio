import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-20 md:px-8">
      <h1 className="text-4xl tracking-tight">That painting is not in the catalog</h1>
      <p className="mt-4 text-muted-foreground">The link may be out of date.</p>
      <Link href="/" className="mt-8 inline-block text-sm underline underline-offset-4">
        Back to the paintings
      </Link>
    </main>
  );
}
