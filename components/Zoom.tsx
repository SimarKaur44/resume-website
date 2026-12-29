"use client";
import { useRef } from "react";

export function Zoom({ src, alt }: { src: string; alt: string }) {
  const d = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className="zoom" onClick={() => d.current?.showModal()} aria-label={`Enlarge: ${alt}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
      </button>
      <dialog ref={d} className="lightbox" onClick={() => d.current?.close()} aria-label={alt}>
        <button autoFocus>Close</button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} />
      </dialog>
    </>
  );
}
