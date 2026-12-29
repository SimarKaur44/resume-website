import Image from "next/image";

export function Polaroid({ src, alt, caption, w, h, tilt = 0, className = "", tape = true, sizes = "(max-width: 700px) 90vw, 40vw" }:
  { src: string; alt: string; caption?: string; w: number; h: number; tilt?: number; className?: string; tape?: boolean; sizes?: string }) {
  return (
    <figure className={`polaroid ${tape ? "taped" : ""} ${className}`} style={{ "--tilt": `${tilt}deg` } as React.CSSProperties}>
      <Image src={src} alt={alt} width={w} height={h} sizes={sizes} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
