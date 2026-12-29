"use client";
import { useState } from "react";
import { Zoom } from "./Zoom";

export type Book = { id: string; title: string; pages: string[]; plan: string[] };

export function Notebook({ books }: { books: Book[] }) {
  const [b, setB] = useState(0);
  const [p, setP] = useState(0);
  const book = books[b];
  const total = book.pages.length || book.plan.length;
  const src = book.pages[p];
  return (
    <div className="notebook">
      {books.length > 1 && <div className="tabs" role="group" aria-label="Choose a notebook">
        {books.map((x, i) => (
          <button key={x.id} aria-pressed={i === b} onClick={() => { setB(i); setP(0); }}>{x.title}</button>
        ))}
      </div>}
      <div className="spread">
        <div className="page left">
          <h3>{book.title}</h3>
          <ol>
            {book.plan.map((t, i) => (
              <li key={t}>
                <button aria-current={!book.pages.length && i === p ? "true" : undefined}
                  onClick={() => setP(book.pages.length ? Math.min(i, total - 1) : i)}>{t}</button>
              </li>
            ))}
          </ol>
        </div>
        <div className="page right" key={`${book.id}-${p}`} aria-live="polite">
          {src ? (
            <Zoom src={src} alt={`${book.title} notebook, page ${p + 1}`} />
          ) : (
            <div className="empty">
              <p className="hand">{book.plan[p]}</p>
              <p><strong>Placeholder.</strong> A scan of Simarpreet’s own page on this topic goes here.</p>
              <code>public/notebooks/{book.id}/</code>
            </div>
          )}
        </div>
      </div>
      <div className="turn">
        <button onClick={() => setP(p - 1)} disabled={p === 0}>Previous page</button>
        <span>Page {p + 1} of {total}</span>
        <button onClick={() => setP(p + 1)} disabled={p >= total - 1}>Next page</button>
      </div>
    </div>
  );
}
