import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Polaroid } from "@/components/Polaroid";
import { Notebook } from "@/components/Notebook";
import { projects } from "@/lib/projects";
import { notebookPages } from "@/lib/files";

export function CaseStudy({ slug }: { slug: string }) {
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const pages = p.notes ? notebookPages(p.notes.folder) : [];

  return (
    <main id="main" className="study">
      <header className="wrap study-head">
        <p><Link href="/research">Back to all research</Link></p>
        <p className="meta"><span>{p.area}</span><span>{p.status}</span></p>
        <h1>{p.title}</h1>
        <p className="pname">{p.name}</p>
        <p className="question">{p.question}</p>
      </header>

      <figure className="wrap study-hero">
        <Image src={p.image.src} alt={p.image.alt} width={p.image.w} height={p.image.h} priority sizes="(max-width: 1200px) 92vw, 1180px" />
        <figcaption>{p.image.caption}</figcaption>
      </figure>

      <div className="wrap study-body">
        <dl>
          {p.sections.map((s) => (
            <div key={s.h}>
              <dt>{s.h}</dt>
              <dd>{s.text}{s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
                {s.bars?.map((b) => (
                  <div className="bars" key={b.label}>
                    <p>{b.label}</p>
                    {b.rows.map((r) => (
                      <div key={r.name}><span>{r.name}</span><i><b style={{ width: `${(r.value / b.max) * 100}%` }} /></i><span>{r.show}</span></div>
                    ))}
                  </div>
                ))}
                {s.note && <p className="note">{s.note}</p>}
              </dd>
            </div>
          ))}
        </dl>
        {p.extra && <Polaroid src={p.extra.src} alt={p.extra.alt} w={p.extra.w} h={p.extra.h} tilt={2} caption={p.extra.caption} />}
      </div>
      {p.link && <p className="wrap"><a href={p.link.href} target="_blank" rel="noreferrer">{p.link.label}</a></p>}

      {pages.length > 0 && (
        <section className="desk" aria-labelledby="notes">
          <div className="wrap">
            <header className="sec-head">
              <h2 id="notes">From my notebook</h2>
              <p>My own pages for this project. Select a page to enlarge it.</p>
            </header>
            <Notebook books={[{ id: p.notes!.folder, title: "My notes", plan: p.notes!.topics, pages }]} />
          </div>
        </section>
      )}

      <nav className="wrap next" aria-label="Next project">
        <span>Next question</span>
        <Link href={`/research/${next.slug}`}>{next.title}</Link>
      </nav>
    </main>
  );
}
