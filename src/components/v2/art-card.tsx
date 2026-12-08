"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { formatPrice, type Work } from "@/lib/catalog";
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
  const title = lang === "en" ? work.titleEn : work.title;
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
          <p className="m">{t.kind[work.cat]} · {formatPrice(work.price)}</p>
        </div>
        {work.sold ? (
          <span className="sold">{t.sold}</span>
        ) : (
          <button className="add-btn" type="button" aria-pressed={pressed} aria-label={`${t.add}: ${title}`} onClick={() => add(work.id)}>
            {pressed ? "✓" : "+"}
          </button>
        )}
      </div>
    </article>
  );
}
