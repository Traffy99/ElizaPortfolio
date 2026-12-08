import { pick, type Show } from "@/lib/site";
import type { Lang } from "@/lib/i18n";

export function PlaceLink({ show, lang }: { show: Show; lang: Lang }) {
  const name = pick(show.place, show.placeEn, lang);
  if (!name) return null;
  if (!show.map) return <>{name}</>;
  return (
    <a className="place-link" href={show.map} target="_blank" rel="noopener noreferrer">
      {name}
    </a>
  );
}
