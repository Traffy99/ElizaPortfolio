"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { useSite } from "@/components/site-provider";
import { canBuy, categoryName, formatPrice, line, workTitle, type Work } from "@/lib/site";
import { copy, type Lang } from "@/lib/i18n";
import { v2copy } from "@/lib/v2-copy";

export function ArtCard({
  work,
  lang,
  isNew = false,
  className = "",
  onOpen,
}: {
  work: Work;
  lang: Lang;
  isNew?: boolean;
  className?: string;
  onOpen?: (id: string) => void;
}) {
  const t = copy[lang];
  const v = v2copy[lang];
  const site = useSite();
  const title = workTitle(work, lang);
  const meta = line([categoryName(site.categories, work.cat, lang), canBuy(work) ? formatPrice(work.price) : ""]);
  const { has, add } = useCart();
  const pressed = has(work.id);
  const badge = isNew ? <span className="tag">{v.fresh}</span> : null;
  const image = <img src={work.img} alt={onOpen ? "" : title} />;

  return (
    <article className={`art-card lift ${className}`}>
      {onOpen ? (
        <button className="art-frame zoom" type="button" aria-label={title} onClick={() => onOpen(work.id)}>
          {image}
          {badge}
        </button>
      ) : (
        <Link className="art-frame" href={`/v2/darbi/${work.id}`}>
          {image}
          {badge}
        </Link>
      )}
      <div className="art-row">
        <div style={{ minWidth: 0 }}>
          <p className="t">{title}</p>
          {meta ? <p className="m">{meta}</p> : null}
        </div>
        {work.sold ? (
          <span className="sold">{t.sold}</span>
        ) : canBuy(work) ? (
          <button className="add-btn" type="button" aria-pressed={pressed} aria-label={`${t.add}: ${title}`} onClick={() => add(work.id)}>
            {pressed ? "✓" : "+"}
          </button>
        ) : null}
      </div>
    </article>
  );
}
