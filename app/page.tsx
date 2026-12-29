import Image from "next/image";
import Link from "next/link";
import { Arrow, Underline, Topo } from "@/components/marks";

export default function Home() {
  return (
    <main id="main" className="home">
      <Topo className="home-topo" />
      <header className="hello">
        <h1>Hello, I’m Simarpreet.</h1>
        <Underline />
        <p>I explore ideas through research, technology and the occasional question that refuses to leave my mind.</p>
      </header>

      <div className="stage">
        <div className="portrait">
          <Image src="/images/portrait.webp" alt="Simarpreet Kaur, smiling" width={1100} height={973} priority sizes="(max-width: 900px) 80vw, 38vw" />
        </div>

        <Link href="/research" className="thought research">
          <svg viewBox="0 0 320 270" aria-hidden="true" preserveAspectRatio="none">
            <path className="fill" d="M62 46C92 8 148 30 176 16s82-8 96 32c40 10 48 62 28 88 22 40-4 90-52 88-22 36-84 40-112 18-44 22-102 2-102-38C0 188 0 128 30 108 16 82 30 50 62 46Z" />
            <path d="M70 58c28-30 76-10 104-24s74-6 86 26c34 10 40 52 20 76 18 36-4 72-44 70-22 32-70 34-98 14-40 20-86 4-86-32-28-14-30-64-4-80-10-24 0-46 22-50Z" />
          </svg>
          <span className="t-name">Research</span>
          <span className="t-line">Questions about the Earth, explored through data.</span>
          <span className="t-note">Always asking why.</span>
        </Link>

        <Link href="/industry" className="thought industry">
          <svg viewBox="0 0 320 270" aria-hidden="true" preserveAspectRatio="none">
            <path className="fill" d="M24 40l38-12 34 8 46-18 40 12 52-10 30 18 36 4-8 46 16 36-14 40 8 48-42 6-30 22-46-10-42 18-38-16-48 6-6-42-30-30 16-40-18-44 22-20Z" />
          </svg>
          <span className="t-name">Industry</span>
          <span className="t-line">Turning technical skills and ideas into useful solutions.</span>
          <span className="t-note">Let’s build something.</span>
        </Link>

        <span className="bubbles left" aria-hidden="true"><i /><i /><i /></span>
        <span className="bubbles right" aria-hidden="true"><i /><i /><i /></span>
        <Arrow className="pick" />
        <p className="pick-note" aria-hidden="true">pick a thought</p>
      </div>

      <p className="byline">Computer Science undergraduate, Data Science and Geospatial Intelligence</p>
    </main>
  );
}
