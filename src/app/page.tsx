import Link from "next/link";
import { PaintingImage } from "@/components/painting-image";
import { listPaintings, statusLabel } from "@/lib/catalog";
import { formatEuro, formatSize } from "@/lib/money";

export default async function HomePage() {
  const paintings = await listPaintings();

  return (
    <main>
      <section className="mx-auto max-w-6xl px-5 pt-12 pb-6 md:px-8 md:pt-20">
        <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">Studio catalog</p>
        <h1 className="mt-3 max-w-3xl text-5xl tracking-tight text-balance md:text-7xl">
          Six paintings. Each one exists once.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Choose a work that is still available. Payment happens on Stripe, and the studio receives the money.
          After it sells, the painting stays here as a record and leaves the list of works for sale.
        </p>
      </section>

      <section id="catalog" className="mx-auto max-w-6xl scroll-mt-8 px-5 md:px-8">
        <ol>
          {paintings.map((painting, index) => {
            const imageOnLeft = index % 2 === 1;
            return (
              <li key={painting.slug} className="border-t border-border py-12 md:py-16">
                <article className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
                  <Link
                    href={`/works/${painting.slug}`}
                    className={imageOnLeft ? "md:order-1" : "md:order-2"}
                  >
                    <PaintingImage
                      src={painting.image}
                      alt={painting.title}
                      priority={index === 0}
                    />
                  </Link>
                  <div className={imageOnLeft ? "md:order-2" : "md:order-1"}>
                    <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h2 className="mt-3 text-4xl tracking-tight">
                      <Link href={`/works/${painting.slug}`} className="hover:underline">
                        {painting.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-sm text-muted-foreground">
                      {painting.year} · {painting.medium} · {formatSize(painting.widthCm, painting.heightCm)}
                    </p>
                    <p className="mt-5 text-lg">{formatEuro(painting.priceCents)}</p>
                    <p className="mt-1 text-sm tracking-[0.14em] text-muted-foreground uppercase">
                      {statusLabel(painting.status)}
                    </p>
                    <p className="mt-5 max-w-md leading-relaxed">{painting.story}</p>
                    <Link
                      href={`/works/${painting.slug}`}
                      className="mt-6 inline-block text-sm underline decoration-border underline-offset-4 hover:decoration-foreground"
                    >
                      View the painting
                    </Link>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
          <div>
            <h2 className="text-2xl tracking-tight">Choose</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Open a painting that is still available. Originals are sold once.
            </p>
          </div>
          <div>
            <h2 className="text-2xl tracking-tight">Pay</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Stripe takes the card payment on its own page. The studio does not see the card.
            </p>
          </div>
          <div>
            <h2 className="text-2xl tracking-tight">Collect</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              The payout goes to the Stripe account the studio connects. The studio then arranges shipping or pickup.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
