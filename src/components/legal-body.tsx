import Link from "next/link";
import type { LegalDoc, Part } from "@/lib/legal";

function Block({ part }: { part: Part }) {
  if ("list" in part) {
    return <ul>{part.list.map((item) => <li key={item}>{item}</li>)}</ul>;
  }
  if ("rows" in part) {
    return (
      <dl className="legal-rows">
        {part.rows.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
    );
  }
  if ("form" in part) {
    return <div className="legal-form">{part.form.map((line) => <p key={line}>{line}</p>)}</div>;
  }
  return (
    <p>
      {part.p}
      {part.link ? <> <Link href={part.link.href}>{part.link.label}</Link>.</> : null}
    </p>
  );
}

export function LegalBody({ doc }: { doc: LegalDoc }) {
  return (
    <div className="legal-doc">
      <p className="legal-updated">{doc.updated}</p>
      <p className="legal-intro">{doc.intro}</p>
      {doc.sections.map((section) => (
        <section key={section.h}>
          <h2>{section.h}</h2>
          {section.parts.map((part, index) => <Block key={index} part={part} />)}
        </section>
      ))}
    </div>
  );
}
