"use client";
import Image from "next/image";
import { useState } from "react";

export function Compare() {
  const [v, setV] = useState(50);
  return (
    <div className="compare" style={{ "--p": `${v}%` } as React.CSSProperties}>
      <Image src="/research/sr-output.webp" alt="Super-resolved Sentinel-2 view from the Spectra-SR prototype" width={1005} height={579} sizes="(max-width: 900px) 92vw, 55vw" />
      <Image className="under" src="/research/sr-input.webp" alt="10 metre Sentinel-2 input for the same area" width={996} height={576} sizes="(max-width: 900px) 92vw, 55vw" />
      <i aria-hidden="true" />
      <span className="l">10 m input</span><span className="r">Prototype output</span>
      <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} aria-label="Slide to compare input and output" />
    </div>
  );
}
