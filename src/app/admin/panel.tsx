"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type DragEvent } from "react";
import type { Block, Category, Company, Home, Show, Site, Work } from "@/lib/site";
import { thumbImage } from "@/lib/site";

type Section = "hero" | "works" | "shows" | "categories" | "offers" | "about" | "company";

const placeholder = "/img/plain/placeholder.png";

const sections: { id: Section; label: string }[] = [
  { id: "hero", label: "Sākumlapa" },
  { id: "works", label: "Darbi" },
  { id: "shows", label: "Izstādes" },
  { id: "categories", label: "Kategorijas" },
  { id: "offers", label: "Piedāvājums" },
  { id: "about", label: "Par mani" },
  { id: "company", label: "Rekvizīti" },
];

function slug(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

function reorder<T>(list: T[], from: number, to: number): T[] {
  if (from === to || from < 0 || to < 0 || from >= list.length || to >= list.length) return list;
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

function uniqueId(base: string, taken: Set<string>): string {
  const stem = slug(base) || "jauns";
  let id = stem;
  let n = 2;
  while (taken.has(id)) {
    id = `${stem}-${n}`.slice(0, 48);
    n += 1;
  }
  return id;
}

function Field({
  label,
  value,
  onChange,
  area,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  area?: boolean;
}) {
  return (
    <label>
      {label}
      {area ? (
        <textarea value={value} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input value={value} onChange={(event) => onChange(event.target.value)} />
      )}
    </label>
  );
}

function Pictures({
  images,
  value,
  onPick,
  onUpload,
}: {
  images: string[];
  value: string;
  onPick: (src: string) => void;
  onUpload: (file: File) => void;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="adm-pic">
      {value ? <img className="adm-pic-current" src={thumbImage(value)} alt="" /> : null}
      <div className="adm-actions">
        <label className="adm-file adm-save">
          Augšupielādēt
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) onUpload(file);
              event.target.value = "";
            }}
          />
        </label>
        <button className="adm-ghost" type="button" onClick={() => setOpen(true)}>Izvēlēties no esošajām</button>
      </div>
      {open ? (
        <div
          className="adm-modal"
          onClick={() => setOpen(false)}
        >
          <div
            className="adm-modal-card"
            role="dialog"
            aria-modal="true"
            aria-label="Esošās bildes"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="adm-modal-head">
              <b>Esošās bildes</b>
              <button className="adm-ghost" type="button" onClick={() => setOpen(false)}>Aizvērt</button>
            </div>
            {images.length === 0 ? <p className="adm-hint">Vēl nav augšupielādētu bilžu.</p> : (
              <div className="adm-pics">
                {images.map((src) => (
                  <button
                    key={src}
                    type="button"
                    className={src === value ? "on" : ""}
                    title={src}
                    onClick={() => {
                      onPick(src);
                      setOpen(false);
                    }}
                  >
                    <img src={thumbImage(src)} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function AddWorks({
  title,
  works,
  onAdd,
}: {
  title: string;
  works: Work[];
  onAdd: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="adm-actions">
        <button className="adm-ghost" type="button" onClick={() => setOpen(true)}>Pievienot</button>
      </div>
      {open ? (
        <div className="adm-modal" onClick={() => setOpen(false)}>
          <div className="adm-modal-card" role="dialog" aria-modal="true" aria-label={title} onClick={(event) => event.stopPropagation()}>
            <div className="adm-modal-head">
              <b>{title}</b>
              <button className="adm-ghost" type="button" onClick={() => setOpen(false)}>Aizvērt</button>
            </div>
            {works.length === 0 ? <p className="adm-hint">Visi darbi jau ir pievienoti.</p> : (
              <div className="adm-pick">
                {works.map((item) => (
                  <button key={item.id} type="button" onClick={() => onAdd(item.id)}>
                    <img src={thumbImage(item.img)} alt="" />
                    <span>{item.title || item.id}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}

function Confirm({
  title,
  label,
  onCancel,
  onConfirm,
}: {
  title: string;
  label: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onCancel();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <div className="adm-modal" onClick={onCancel}>
      <div className="adm-modal-card adm-confirm" role="dialog" aria-modal="true" aria-label={title} onClick={(event) => event.stopPropagation()}>
        <b>{title}</b>
        <div className="adm-actions">
          <button className="adm-ghost" type="button" onClick={onCancel}>Atcelt</button>
          <button className="adm-danger" type="button" onClick={onConfirm}>{label}</button>
        </div>
      </div>
    </div>
  );
}

export function AdminPanel({ initial, published, images }: { initial: Site; published: boolean; images: string[] }) {
  const router = useRouter();
  const [site, setSite] = useState(initial);
  const [pics, setPics] = useState(images);
  const [section, setSection] = useState<Section>("hero");
  const [workId, setWorkId] = useState(initial.works[0]?.id ?? "");
  const [showId, setShowId] = useState(initial.shows[0]?.id ?? "");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [bad, setBad] = useState(false);
  const [phase, setPhase] = useState<"saving" | "saved" | "published">(published ? "published" : "saved");
  const [ask, setAsk] = useState<{ title: string; label: string; run: () => void } | null>(null);
  const savedJson = useRef(JSON.stringify(initial));
  const siteRef = useRef(site);
  siteRef.current = site;
  const drag = useRef<{ list: string; id: string } | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const [catLv, setCatLv] = useState("");
  const [catEn, setCatEn] = useState("");
  const [workFilter, setWorkFilter] = useState("visi");

  const work = site.works.find((item) => item.id === workId) ?? null;
  const show = site.shows.find((item) => item.id === showId) ?? null;
  const heroWorks = useMemo(
    () => site.hero.map((id) => site.works.find((item) => item.id === id)).filter((item): item is Work => Boolean(item)),
    [site.hero, site.works],
  );
  const newestWorks = useMemo(
    () => site.newest.map((id) => site.works.find((item) => item.id === id)).filter((item): item is Work => Boolean(item)),
    [site.newest, site.works],
  );

  function patchWork(id: string, patch: Partial<Work>) {
    setSite((current) => ({
      ...current,
      works: current.works.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  }

  function patchShow(id: string, patch: Partial<Show>) {
    setSite((current) => ({
      ...current,
      shows: current.shows.map((item) => {
        if (patch.current && item.id !== id) return { ...item, current: false };
        return item.id === id ? { ...item, ...patch } : item;
      }),
    }));
  }

  function addWork() {
    const cat = workFilter !== "visi" ? workFilter : site.categories[0]?.id;
    if (!cat) {
      setBad(true);
      setStatus("Vispirms pievieno kategoriju.");
      return;
    }
    const id = uniqueId("darbs", new Set(site.works.map((item) => item.id)));
    const next: Work = {
      id,
      title: "Jauns darbs",
      titleEn: "New work",
      cat,
      medium: "",
      mediumEn: "",
      size: "",
      year: "",
      text: "",
      textEn: "",
      price: null,
      img: placeholder,
      ar: 1,
      sold: false,
      fresh: true,
      similar: [],
    };
    setSite({ ...site, works: [next, ...site.works] });
    setWorkId(id);
  }

  function removeWork(id: string) {
    setSite((current) => ({
      ...current,
      works: current.works.filter((item) => item.id !== id).map((item) => ({
        ...item,
        similar: item.similar.filter((other) => other !== id),
      })),
      hero: current.hero.filter((item) => item !== id),
      newest: current.newest.filter((item) => item !== id),
    }));
    setWorkId((current) => (current === id ? "" : current));
  }

  function addCategory() {
    const id = uniqueId(catLv || catEn || "kategorija", new Set(site.categories.map((item) => item.id)));
    const row: Category = { id, lv: catLv.trim() || id, en: catEn.trim() || catLv.trim() || id, img: placeholder };
    setSite({ ...site, categories: [row, ...site.categories] });
    setCatLv("");
    setCatEn("");
  }

  function removeCategory(id: string) {
    if (site.works.some((item) => item.cat === id)) return;
    setSite({ ...site, categories: site.categories.filter((item) => item.id !== id) });
  }

  function paintingThumb() {
    const pool = site.works.map((item) => item.img).filter((img) => img && img !== placeholder);
    if (pool.length === 0) return placeholder;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function addShow() {
    const id = uniqueId("izstade", new Set(site.shows.map((item) => item.id)));
    const next: Show = {
      id,
      title: "Jauna izstāde",
      titleEn: "New exhibition",
      place: "",
      placeEn: "",
      text: "",
      textEn: "",
      dates: "",
      year: "",
      map: "",
      img: paintingThumb(),
      current: false,
    };
    setSite({ ...site, shows: [next, ...site.shows] });
    setShowId(id);
  }

  function grip(list: string, id: string) {
    return (
      <span
        className="adm-grip"
        draggable
        aria-label="Pārvietot"
        onDragStart={(event) => {
          drag.current = { list, id };
          event.dataTransfer.effectAllowed = "move";
          event.dataTransfer.setData("text/plain", id);
        }}
        onDragEnd={() => {
          drag.current = null;
          setOver(null);
        }}
      >
        ⋮⋮
      </span>
    );
  }

  function rowDrag(list: string, id: string, onMove: (from: string, to: string) => void) {
    return {
      onDragOver: (event: DragEvent) => {
        if (drag.current?.list !== list || drag.current.id === id) return;
        event.preventDefault();
        setOver(`${list}:${id}`);
      },
      onDrop: (event: DragEvent) => {
        event.preventDefault();
        const from = drag.current;
        drag.current = null;
        setOver(null);
        if (from && from.list === list && from.id !== id) onMove(from.id, id);
      },
    };
  }

  function reorderWorks(fromId: string, toId: string) {
    setSite((current) => {
      const visible = current.works.filter((item) => workFilter === "visi" || item.cat === workFilter);
      const nextVisible = reorder(visible, visible.findIndex((item) => item.id === fromId), visible.findIndex((item) => item.id === toId));
      if (nextVisible === visible) return current;
      const ids = new Set(visible.map((item) => item.id));
      let index = 0;
      return { ...current, works: current.works.map((item) => (ids.has(item.id) ? nextVisible[index++] : item)) };
    });
  }

  function reorderSimilar(fromId: string, toId: string) {
    const current = site.works.find((item) => item.id === workId);
    if (!current) return;
    patchWork(current.id, { similar: reorder(current.similar, current.similar.indexOf(fromId), current.similar.indexOf(toId)) });
  }

  function reorderIds(key: "hero" | "newest", fromId: string, toId: string) {
    setSite((current) => {
      const next = reorder(current[key], current[key].indexOf(fromId), current[key].indexOf(toId));
      return next === current[key] ? current : { ...current, [key]: next };
    });
  }

  function moveIds(key: "hero" | "newest", id: string, dir: -1 | 1) {
    setSite((current) => {
      const order = [...current[key]];
      const index = order.indexOf(id);
      const next = index + dir;
      if (index < 0 || next < 0 || next >= order.length) return current;
      [order[index], order[next]] = [order[next], order[index]];
      return { ...current, [key]: order };
    });
  }

  function toggleId(key: "hero" | "newest", id: string) {
    setSite((current) => ({
      ...current,
      [key]: current[key].includes(id) ? current[key].filter((item) => item !== id) : [id, ...current[key]],
    }));
  }

  function patchHome(patch: Partial<Home>) {
    setSite((current) => ({ ...current, home: { ...current.home, ...patch } }));
  }

  function patchCompany(patch: Partial<Company>) {
    setSite((current) => ({ ...current, company: { ...current.company, ...patch } }));
  }

  function patchBlock(key: "offers" | "business", id: string, patch: Partial<Block>) {
    setSite((current) => ({
      ...current,
      [key]: current[key].map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  }

  function addBlock(key: "offers" | "business") {
    const id = uniqueId(key === "offers" ? "piedavajums" : "uznemumiem", new Set(site[key].map((item) => item.id)));
    const next: Block = { id, title: "Jauns bloks", titleEn: "New block", text: "", textEn: "", story: "", storyEn: "", photos: [], img: placeholder, href: key === "offers" ? "/galerija" : "/" };
    setSite({ ...site, [key]: [next, ...site[key]] });
  }

  async function upload(file: File, assign: (src: string, ar?: number) => void) {
    const body = new FormData();
    body.set("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body });
    if (res.status === 401) return signedOut();
    const data = (await res.json().catch(() => ({}))) as { path?: string };
    if (!res.ok || !data.path) {
      setBad(true);
      setStatus("Bildi neizdevās saglabāt. Der jpg, png, webp vai gif līdz 8 MB.");
      return;
    }
    const path = data.path;
    setPics((current) => [...current, path].sort());
    assign(path);
    const image = new Image();
    image.onload = () => {
      if (!image.naturalHeight) return;
      assign(path, Math.round((image.naturalWidth / image.naturalHeight) * 100) / 100);
    };
    image.src = path;
  }

  function signedOut() {
    setBad(true);
    setStatus("Ieeja ir beigusies. Pārlādē lapu un ievadi paroli vēlreiz.");
  }

  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" }).catch(() => null);
    router.refresh();
  }

  function confirmDelete(title: string, run: () => void, label = "Dzēst") {
    setAsk({ title, label, run });
  }

  useEffect(() => {
    const snapshot = site;
    const json = JSON.stringify(snapshot);
    if (json === savedJson.current) return;
    setPhase("saving");
    const timer = window.setTimeout(async () => {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "save", site: snapshot }),
      });
      if (JSON.stringify(siteRef.current) !== json) return;
      if (res.status === 401) return signedOut();
      if (!res.ok) {
        setBad(true);
        setStatus("Neizdevās saglabāt melnrakstu.");
        return;
      }
      const data = (await res.json()) as { published?: boolean };
      savedJson.current = json;
      setBad(false);
      setStatus("");
      setPhase(data.published ? "published" : "saved");
    }, 700);
    return () => window.clearTimeout(timer);
  }, [site]);

  async function publish() {
    if (site.works.some((item) => !item.title.trim() || !item.img)) {
      setBad(true);
      setStatus("Katram darbam vajag nosaukumu un bildi.");
      return;
    }
    setBusy(true);
    setStatus("");
    setBad(false);
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "publish", site }),
    });
    setBusy(false);
    if (res.status === 401) return signedOut();
    if (!res.ok) {
      setBad(true);
      setStatus("Neizdevās publicēt. Pārbaudi, vai katram darbam ir nosaukums, kategorija un bilde.");
      return;
    }
    const data = (await res.json()) as { site: Site };
    savedJson.current = JSON.stringify(data.site);
    setSite(data.site);
    setPhase("published");
    router.refresh();
  }

  return (
    <>
      <header className="adm-bar">
        <h1><span className="logo logo--mark" aria-hidden="true" /> Administrēšana</h1>
        <nav>
          {sections.map((item) => (
            <button key={item.id} type="button" className={section === item.id ? "on" : ""} onClick={() => setSection(item.id)}>
              {item.label}
            </button>
          ))}
        </nav>
        <span className="grow" />
        <Link href="/">Uz vietni</Link>
        <button type="button" onClick={logout}>Iziet</button>
        <span className={`adm-state${phase === "published" ? " is-live" : ""}`}>{phase === "saving" ? "Saglabā…" : phase === "published" ? "Publicēts" : "Saglabāts"}</span>
        <button className="adm-save" type="button" disabled={busy || phase === "published"} onClick={publish}>{busy ? "Publicē…" : "Publicēt"}</button>
      </header>
      <p className="adm-note">Izmaiņas saglabājas pašas. Vietnē tās parādās pēc Publicēt.</p>
      <p className={`adm-status${bad ? " bad" : ""}`}>{status}</p>

      {section === "categories" ? (
        <div className="adm-wrap adm-wrap--single">
          <div className="adm-card">
            {site.categories.map((item) => {
              const used = site.works.some((workItem) => workItem.cat === item.id);
              return (
                <div key={item.id} className="adm-block">
                  <div className="adm-grid">
                    <Field label="Latviski" value={item.lv} onChange={(lv) => setSite({ ...site, categories: site.categories.map((row) => row.id === item.id ? { ...row, lv } : row) })} />
                    <Field label="English" value={item.en} onChange={(en) => setSite({ ...site, categories: site.categories.map((row) => row.id === item.id ? { ...row, en } : row) })} />
                  </div>
                  <div>
                    <p className="adm-hint">Bilde sākumlapas kartītei. Ja tukša, rāda pirmo darbu šajā kategorijā.</p>
                    <Pictures
                      images={pics}
                      value={item.img}
                      onPick={(img) => setSite({ ...site, categories: site.categories.map((row) => row.id === item.id ? { ...row, img } : row) })}
                      onUpload={(file) => upload(file, (img) => setSite((current) => ({ ...current, categories: current.categories.map((row) => row.id === item.id ? { ...row, img } : row) })))}
                    />
                  </div>
                  <div className="adm-actions">
                    {item.img ? <button className="adm-ghost" type="button" onClick={() => confirmDelete("Noņemt šo bildi?", () => setSite({ ...site, categories: site.categories.map((row) => row.id === item.id ? { ...row, img: "" } : row) }), "Noņemt")}>Noņemt bildi</button> : null}
                    <button className="adm-danger" type="button" disabled={used || site.categories.length < 2} onClick={() => confirmDelete("Dzēst šo kategoriju?", () => removeCategory(item.id))}>Dzēst</button>
                    {used ? <p className="adm-hint">Kategoriju nevar dzēst, kamēr tajā ir darbi.</p> : null}
                  </div>
                </div>
              );
            })}
            <div className="adm-grid">
              <Field label="Jauna kategorija latviski" value={catLv} onChange={setCatLv} />
              <Field label="English" value={catEn} onChange={setCatEn} />
            </div>
            <div className="adm-actions"><button className="adm-ghost" type="button" onClick={addCategory}>Pievienot kategoriju</button></div>
          </div>
        </div>
      ) : null}

      {section === "works" ? (
        <div className="adm-wrap">
          <div className="adm-list">
            <button className="adm-ghost" type="button" onClick={addWork}>Jauns darbs</button>
            <label>
              Rādīt
              <select value={workFilter} onChange={(event) => setWorkFilter(event.target.value)}>
                <option value="visi">Visas kategorijas</option>
                {site.categories.map((item) => <option key={item.id} value={item.id}>{item.lv}</option>)}
              </select>
            </label>
            {site.works.filter((item) => workFilter === "visi" || item.cat === workFilter).map((item) => (
              <div key={item.id} className={`adm-work${item.id === workId ? " on" : ""}${over === `works:${item.id}` ? " is-over" : ""}`} {...rowDrag("works", item.id, reorderWorks)}>
                {grip("works", item.id)}
                <button type="button" onClick={() => setWorkId(item.id)}>
                  <img src={thumbImage(item.img)} alt="" />
                  <span>{item.title || item.id}{item.shown === false ? " · paslēpts" : ""}</span>
                </button>
              </div>
            ))}
          </div>
          {work ? (
            <div className="adm-card">
              <div className="adm-grid">
                <Field label="Nosaukums" value={work.title} onChange={(title) => patchWork(work.id, { title })} />
                <Field label="Title in English" value={work.titleEn} onChange={(titleEn) => patchWork(work.id, { titleEn })} />
                <label>
                  Kategorija
                  <select value={work.cat} onChange={(event) => patchWork(work.id, { cat: event.target.value })}>
                    {site.categories.map((item) => <option key={item.id} value={item.id}>{item.lv}</option>)}
                  </select>
                </label>
                <label>
                  Cena, € (tukšs — nevar pirkt)
                  <input
                    inputMode="numeric"
                    value={work.price ?? ""}
                    onChange={(event) => {
                      const raw = event.target.value.trim();
                      patchWork(work.id, { price: raw === "" ? null : Number(raw) });
                    }}
                  />
                </label>
                <Field label="Tehnika" value={work.medium} onChange={(medium) => patchWork(work.id, { medium })} />
                <Field label="Medium" value={work.mediumEn} onChange={(mediumEn) => patchWork(work.id, { mediumEn })} />
                <Field label="Izmērs" value={work.size} onChange={(size) => patchWork(work.id, { size })} />
                <Field label="Gads" value={work.year} onChange={(year) => patchWork(work.id, { year })} />
              </div>
              <Field label="Apraksts" value={work.text} onChange={(text) => patchWork(work.id, { text })} area />
              <Field label="Description" value={work.textEn} onChange={(textEn) => patchWork(work.id, { textEn })} area />
              <div className="adm-actions">
                <label className="adm-check">
                  <input type="checkbox" checked={work.shown !== false} onChange={(event) => patchWork(work.id, { shown: event.target.checked })} />
                  Rādīt lapā
                </label>
                <label className="adm-check">
                  <input type="checkbox" checked={work.fresh === true} onChange={(event) => patchWork(work.id, { fresh: event.target.checked })} />
                  Jauns
                </label>
                <label className="adm-check">
                  <input type="checkbox" checked={Boolean(work.sold)} onChange={(event) => patchWork(work.id, { sold: event.target.checked })} />
                  Pārdots
                </label>
              </div>
              <p style={{ margin: 0 }}>Bilde</p>
              <Pictures
                images={pics}
                value={work.img}
                onPick={(img) => patchWork(work.id, { img })}
                onUpload={(file) => upload(file, (img, ar) => patchWork(work.id, ar ? { img, ar } : { img }))}
              />
              <p style={{ margin: "8px 0 0" }}>Līdzīgi darbi</p>
              {work.similar.length > 0 ? <ol className="adm-hero">
                {work.similar.map((id) => {
                  const item = site.works.find((row) => row.id === id);
                  if (!item) return null;
                  return (
                    <li key={id} className={over === `similar:${id}` ? "is-over" : ""} {...rowDrag("similar", id, reorderSimilar)}>
                      {grip("similar", id)}
                      <img src={thumbImage(item.img)} alt="" />
                      <span style={{ flex: 1 }}>{item.title || item.id}</span>
                      <button className="adm-danger" type="button" onClick={() => confirmDelete("Noņemt līdzīgo darbu?", () => patchWork(work.id, { similar: work.similar.filter((other) => other !== id) }), "Noņemt")}>Noņemt</button>
                    </li>
                  );
                })}
              </ol> : null}
              <AddWorks
                title="Līdzīgi darbi"
                works={site.works.filter((item) => item.id !== work.id && !work.similar.includes(item.id))}
                onAdd={(id) => patchWork(work.id, { similar: [id, ...work.similar] })}
              />
              <div className="adm-actions"><button className="adm-danger" type="button" onClick={() => confirmDelete("Dzēst šo darbu?", () => removeWork(work.id))}>Dzēst darbu</button></div>
            </div>
          ) : <p>Izvēlies darbu vai pievieno jaunu.</p>}
        </div>
      ) : null}

      {section === "shows" ? (
        <div className="adm-wrap">
          <div className="adm-list">
            <button className="adm-ghost" type="button" onClick={addShow}>Jauna izstāde</button>
            {site.shows.map((item) => (
              <button key={item.id} type="button" className={item.id === showId ? "on" : ""} onClick={() => setShowId(item.id)}>
                {item.current ? "● " : ""}{item.title || item.id}
              </button>
            ))}
          </div>
          {show ? (
            <div className="adm-card">
              <div className="adm-grid">
                <Field label="Nosaukums" value={show.title} onChange={(title) => patchShow(show.id, { title })} />
                <Field label="Title in English" value={show.titleEn} onChange={(titleEn) => patchShow(show.id, { titleEn })} />
                <Field label="Vieta" value={show.place} onChange={(place) => patchShow(show.id, { place })} />
                <Field label="Place" value={show.placeEn} onChange={(placeEn) => patchShow(show.id, { placeEn })} />
                <Field label="Kartes saite" value={show.map} onChange={(map) => patchShow(show.id, { map })} />
                <Field label="Datumi" value={show.dates} onChange={(dates) => patchShow(show.id, { dates })} />
                <Field label="Gads" value={show.year} onChange={(year) => patchShow(show.id, { year })} />
              </div>
              <Pictures images={pics} value={show.img} onPick={(img) => patchShow(show.id, { img })} onUpload={(file) => upload(file, (img) => patchShow(show.id, { img }))} />
              <Field label="Teksts" value={show.text} onChange={(text) => patchShow(show.id, { text })} area />
              <Field label="Text" value={show.textEn} onChange={(textEn) => patchShow(show.id, { textEn })} area />
              <label className="adm-check">
                <input type="checkbox" checked={show.current} onChange={(event) => patchShow(show.id, { current: event.target.checked })} />
                Šobrīd skatāma
              </label>
              <p className="adm-hint">Ja neviena nav atzīmēta, lapā ir tikai iepriekšējās izstādes. Vietas nosaukums atver kartes saiti.</p>
              <div className="adm-actions">
                <button
                  className="adm-danger"
                  type="button"
                  onClick={() => confirmDelete("Dzēst šo izstādi?", () => {
                    setSite({ ...site, shows: site.shows.filter((item) => item.id !== show.id) });
                    setShowId("");
                  })}
                >
                  Dzēst izstādi
                </button>
              </div>
            </div>
          ) : <p>Izvēlies izstādi vai pievieno jaunu.</p>}
        </div>
      ) : null}

      {section === "hero" ? (
        <div className="adm-wrap adm-wrap--single">
          <div className="adm-card adm-grid">
            <Field label="Ievada rinda" value={site.home.eyebrow} onChange={(eyebrow) => patchHome({ eyebrow })} />
            <Field label="Eyebrow" value={site.home.eyebrowEn} onChange={(eyebrowEn) => patchHome({ eyebrowEn })} />
            <Field label="Otrās versijas virsraksts" value={site.home.title} onChange={(title) => patchHome({ title })} />
            <Field label="Version 2 heading" value={site.home.titleEn} onChange={(titleEn) => patchHome({ titleEn })} />
            <Field label="Ievada teksts" value={site.home.lead} onChange={(lead) => patchHome({ lead })} area />
            <Field label="Lead" value={site.home.leadEn} onChange={(leadEn) => patchHome({ leadEn })} area />
          </div>
          <div className="adm-card">
            <p className="adm-hint">Izceltie darbi. Pirmais ir lielā bilde otrajā versijā. Secība ir karuselis pirmajā versijā.</p>
            <ol className="adm-hero">
              {heroWorks.map((item, index) => (
                <li key={item.id} className={over === `hero:${item.id}` ? "is-over" : ""} {...rowDrag("hero", item.id, (from, to) => reorderIds("hero", from, to))}>
                  {grip("hero", item.id)}
                  <img src={thumbImage(item.img)} alt="" />
                  <span style={{ flex: 1 }}>{item.title}</span>
                  <span className="adm-actions">
                    <button className="adm-ghost" type="button" disabled={index === 0} onClick={() => moveIds("hero", item.id, -1)}>Augšup</button>
                    <button className="adm-ghost" type="button" disabled={index === heroWorks.length - 1} onClick={() => moveIds("hero", item.id, 1)}>Lejup</button>
                    <button className="adm-danger" type="button" onClick={() => confirmDelete("Noņemt no izceltajiem?", () => toggleId("hero", item.id), "Noņemt")}>Noņemt</button>
                  </span>
                </li>
              ))}
            </ol>
            <AddWorks
              title="Pievienot izceltajiem"
              works={site.works.filter((item) => !site.hero.includes(item.id))}
              onAdd={(id) => toggleId("hero", id)}
            />
          </div>
          <div className="adm-card">
            <p className="adm-hint">Jaunākie darbi abās versijās. Cilnes filtrē šo sarakstu. Pirmās versijas sākumlapā redzami pirmie 9, otrajā — visi karuselī.</p>
            <ol className="adm-hero">
              {newestWorks.map((item, index) => (
                <li key={item.id} className={over === `newest:${item.id}` ? "is-over" : ""} {...rowDrag("newest", item.id, (from, to) => reorderIds("newest", from, to))}>
                  {grip("newest", item.id)}
                  <img src={thumbImage(item.img)} alt="" />
                  <span style={{ flex: 1 }}>{item.title}</span>
                  <span className="adm-actions">
                    <button className="adm-ghost" type="button" disabled={index === 0} onClick={() => moveIds("newest", item.id, -1)}>Augšup</button>
                    <button className="adm-ghost" type="button" disabled={index === newestWorks.length - 1} onClick={() => moveIds("newest", item.id, 1)}>Lejup</button>
                    <button className="adm-danger" type="button" onClick={() => confirmDelete("Noņemt no jaunākajiem?", () => toggleId("newest", item.id), "Noņemt")}>Noņemt</button>
                  </span>
                </li>
              ))}
            </ol>
            <AddWorks
              title="Pievienot jaunākajiem"
              works={site.works.filter((item) => !site.newest.includes(item.id))}
              onAdd={(id) => toggleId("newest", id)}
            />
          </div>
        </div>
      ) : null}

      {section === "about" ? (
        <div className="adm-wrap adm-wrap--single">
          <div className="adm-card adm-grid">
            <Field label="Vārds" value={site.artist.name} onChange={(name) => setSite({ ...site, artist: { ...site.artist, name } })} />
            <Field label="E-pasts" value={site.artist.email} onChange={(email) => setSite({ ...site, artist: { ...site.artist, email } })} />
            <Field label="Tālrunis" value={site.artist.phone} onChange={(phone) => setSite({ ...site, artist: { ...site.artist, phone } })} />
            <Field label="Instagram saite" value={site.artist.instagram} onChange={(instagram) => setSite({ ...site, artist: { ...site.artist, instagram } })} />
            <Field label="Facebook saite" value={site.artist.facebook} onChange={(facebook) => setSite({ ...site, artist: { ...site.artist, facebook } })} />
          </div>
          <div className="adm-card">
            <p className="adm-hint">Portrets blakus tekstam “Par mani”.</p>
            <Pictures
              images={pics}
              value={site.home.portrait}
              onPick={(portrait) => patchHome({ portrait })}
              onUpload={(file) => upload(file, (portrait) => patchHome({ portrait }))}
            />
            <Field label="Stāsts" value={site.home.about} onChange={(about) => patchHome({ about })} area />
            <Field label="About" value={site.home.aboutEn} onChange={(aboutEn) => patchHome({ aboutEn })} area />
            <Field label="Citāts otrajā versijā" value={site.home.quote} onChange={(quote) => patchHome({ quote })} area />
            <Field label="Quote" value={site.home.quoteEn} onChange={(quoteEn) => patchHome({ quoteEn })} area />
          </div>
        </div>
      ) : null}

      {section === "company" ? (
        <div className="adm-wrap adm-wrap--single">
          <div className="adm-card">
            <p className="adm-hint">Šie dati parādās lapās Noteikumi, Privātums un Piegāde. Tukšs lauks lapā redzams kā [iekavās], lai uzreiz var pamanīt, kas vēl jāaizpilda.</p>
            <div className="adm-grid">
              <Field label="Pārdevējs (vārds, uzvārds vai uzņēmuma nosaukums)" value={site.company.legalName} onChange={(legalName) => patchCompany({ legalName })} />
              <Field label="Reģistrācijas vai nodokļu maksātāja Nr." value={site.company.regNo} onChange={(regNo) => patchCompany({ regNo })} />
              <Field label="PVN Nr. (tukšs, ja nav PVN maksātājs)" value={site.company.vatNo} onChange={(vatNo) => patchCompany({ vatNo })} />
              <Field label="Juridiskā adrese" value={site.company.address} onChange={(address) => patchCompany({ address })} />
              <Field label="Banka" value={site.company.bank} onChange={(bank) => patchCompany({ bank })} />
              <Field label="Konta Nr. (IBAN)" value={site.company.iban} onChange={(iban) => patchCompany({ iban })} />
              <Field label="SWIFT / BIC" value={site.company.swift} onChange={(swift) => patchCompany({ swift })} />
            </div>
            <p className="adm-hint">E-pastu un tālruni ņem no cilnes “Par mani”.</p>
          </div>
          <div className="adm-card">
            <p className="adm-hint">Piegāde. Raksti tā, kā pircējam jāizlasa, piemēram “Latvijā — ar Omniva pakomātu vai kurjeru”.</p>
            <div className="adm-grid">
              <Field label="Kur piegādājat" value={site.company.shipArea} onChange={(shipArea) => patchCompany({ shipArea })} area />
              <Field label="Shipping area" value={site.company.shipAreaEn} onChange={(shipAreaEn) => patchCompany({ shipAreaEn })} area />
              <Field label="Piegādes cena" value={site.company.shipCost} onChange={(shipCost) => patchCompany({ shipCost })} area />
              <Field label="Shipping cost" value={site.company.shipCostEn} onChange={(shipCostEn) => patchCompany({ shipCostEn })} area />
              <Field label="Piegādes laiks" value={site.company.shipTime} onChange={(shipTime) => patchCompany({ shipTime })} />
              <Field label="Delivery time" value={site.company.shipTimeEn} onChange={(shipTimeEn) => patchCompany({ shipTimeEn })} />
              <Field label="Saņemšana klātienē (tukšs, ja nav)" value={site.company.pickup} onChange={(pickup) => patchCompany({ pickup })} />
              <Field label="Pickup in person (empty if none)" value={site.company.pickupEn} onChange={(pickupEn) => patchCompany({ pickupEn })} />
            </div>
          </div>
        </div>
      ) : null}

      {section === "offers" ? (
        <div className="adm-wrap adm-wrap--single">
          <div className="adm-card">
            <p className="adm-hint">02 un 03 atver savu lapu. Tur ir apraksts, fotogrāfijas un zem tām kontaktu forma.</p>
            <div className="adm-actions"><button className="adm-ghost" type="button" onClick={() => addBlock("offers")}>Jauna rinda</button></div>
            {site.offers.map((item) => (
              <div key={item.id} className="adm-block">
                <div className="adm-grid">
                  <Field label="Nosaukums" value={item.title} onChange={(title) => patchBlock("offers", item.id, { title })} />
                  <Field label="Title" value={item.titleEn} onChange={(titleEn) => patchBlock("offers", item.id, { titleEn })} />
                  <Field label="Teksts" value={item.text} onChange={(text) => patchBlock("offers", item.id, { text })} />
                  <Field label="Text" value={item.textEn} onChange={(textEn) => patchBlock("offers", item.id, { textEn })} />
                  <Field label="Saite" value={item.href} onChange={(href) => patchBlock("offers", item.id, { href })} />
                  {item.href.startsWith("/piedavajums/") ? (
                    <>
                      <Field label="Apraksts lapā" value={item.story} onChange={(story) => patchBlock("offers", item.id, { story })} area />
                      <Field label="Page description" value={item.storyEn} onChange={(storyEn) => patchBlock("offers", item.id, { storyEn })} area />
                    </>
                  ) : null}
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <Pictures images={pics} value={item.img} onPick={(img) => patchBlock("offers", item.id, { img })} onUpload={(file) => upload(file, (img) => patchBlock("offers", item.id, { img }))} />
                  {item.href.startsWith("/piedavajums/") ? (
                    <div className="adm-photos">
                      {item.photos.map((src, index) => (
                        <div key={`${src}-${index}`}>
                          <Pictures
                            images={pics}
                            value={src}
                            onPick={(img) => patchBlock("offers", item.id, { photos: item.photos.map((photo, place) => place === index ? img : photo) })}
                            onUpload={(file) => upload(file, (img) => patchBlock("offers", item.id, { photos: item.photos.map((photo, place) => place === index ? img : photo) }))}
                          />
                          <button className="adm-danger" type="button" onClick={() => confirmDelete("Noņemt šo fotogrāfiju?", () => patchBlock("offers", item.id, { photos: item.photos.filter((_, place) => place !== index) }))}>Noņemt</button>
                        </div>
                      ))}
                      <button className="adm-ghost" type="button" onClick={() => patchBlock("offers", item.id, { photos: [...item.photos, placeholder] })}>Pievienot fotogrāfiju</button>
                    </div>
                  ) : null}
                </div>
                <div className="adm-actions"><button className="adm-danger" type="button" onClick={() => confirmDelete("Dzēst šo rindu?", () => setSite({ ...site, offers: site.offers.filter((row) => row.id !== item.id) }))}>Dzēst rindu</button></div>
              </div>
            ))}
          </div>
          <div className="adm-card">
            <p className="adm-hint">Otrās versijas sadaļa “Uzņēmumiem”.</p>
            <div className="adm-actions"><button className="adm-ghost" type="button" onClick={() => addBlock("business")}>Jauna kartīte</button></div>
            {site.business.map((item) => (
              <div key={item.id} className="adm-block">
                <div className="adm-grid">
                  <Field label="Nosaukums" value={item.title} onChange={(title) => patchBlock("business", item.id, { title })} />
                  <Field label="Title" value={item.titleEn} onChange={(titleEn) => patchBlock("business", item.id, { titleEn })} />
                  <Field label="Teksts" value={item.text} onChange={(text) => patchBlock("business", item.id, { text })} />
                  <Field label="Text" value={item.textEn} onChange={(textEn) => patchBlock("business", item.id, { textEn })} />
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <Pictures images={pics} value={item.img} onPick={(img) => patchBlock("business", item.id, { img })} onUpload={(file) => upload(file, (img) => patchBlock("business", item.id, { img }))} />
                </div>
                <div className="adm-actions"><button className="adm-danger" type="button" onClick={() => confirmDelete("Dzēst šo kartīti?", () => setSite({ ...site, business: site.business.filter((row) => row.id !== item.id) }))}>Dzēst kartīti</button></div>
              </div>
            ))}
          </div>
          <div className="adm-card">
            <p className="adm-hint">Individuālā pasūtījuma teksts otrajā versijā.</p>
            <div className="adm-grid">
              <Field label="Virsraksts" value={site.home.commissionTitle} onChange={(commissionTitle) => patchHome({ commissionTitle })} />
              <Field label="Heading" value={site.home.commissionTitleEn} onChange={(commissionTitleEn) => patchHome({ commissionTitleEn })} />
              <Field label="Ievads" value={site.home.commissionLead} onChange={(commissionLead) => patchHome({ commissionLead })} area />
              <Field label="Lead" value={site.home.commissionLeadEn} onChange={(commissionLeadEn) => patchHome({ commissionLeadEn })} area />
            </div>
            {site.home.steps.map((step, index) => (
              <div key={index} className="adm-grid">
                <Field label={`0${index + 1} nosaukums`} value={step.title} onChange={(title) => patchHome({ steps: site.home.steps.map((row, i) => i === index ? { ...row, title } : row) })} />
                <Field label={`0${index + 1} title`} value={step.titleEn} onChange={(titleEn) => patchHome({ steps: site.home.steps.map((row, i) => i === index ? { ...row, titleEn } : row) })} />
                <Field label="Teksts" value={step.text} onChange={(text) => patchHome({ steps: site.home.steps.map((row, i) => i === index ? { ...row, text } : row) })} />
                <Field label="Text" value={step.textEn} onChange={(textEn) => patchHome({ steps: site.home.steps.map((row, i) => i === index ? { ...row, textEn } : row) })} />
              </div>
            ))}
          </div>
        </div>
      ) : null}
      {ask ? (
        <Confirm
          title={ask.title}
          label={ask.label}
          onCancel={() => setAsk(null)}
          onConfirm={() => {
            ask.run();
            setAsk(null);
          }}
        />
      ) : null}
    </>
  );
}
