import type { Metadata } from "next";
import Image from "next/image";
import { Arrow, Topo, Underline } from "@/components/marks";
import { Polaroid } from "@/components/Polaroid";
import Link from "next/link";
import { Zoom } from "@/components/Zoom";
import { projects } from "@/lib/projects";
import { Notebook } from "@/components/Notebook";
import { ContactLinks } from "@/components/Contact";
import { notebookPages, optional } from "@/lib/files";

export const metadata: Metadata = {
  title: "Research",
  description: "Satellite data, machine learning and a curious mind: urban heat, marine oil spills and flood mapping.",
};

export default function Research() {
  const patentImg = ["jpg", "png", "webp"].map((e) => optional(`credentials/patent.${e}`)).find(Boolean) ?? null;
  const patentPdf = optional("credentials/patent.pdf");
  const books = projects.filter((x) => x.notes).map((x) => ({
    id: x.notes!.folder, title: x.slug === "oil-spill" ? "Oil spills" : "Flood mapping",
    plan: x.notes!.topics, pages: notebookPages(x.notes!.folder),
  }));

  return (
    <main id="main" className="research-page">
      <header className="r-hero wrap">
        <div>
          <h1>The world looks different from above.</h1>
          <p className="lede">I’m Simarpreet Kaur. I work with satellite data, machine learning and a rather curious mind to understand our changing planet.</p>
          <p className="hand jot">IEEE GRSS student member</p>
        </div>
        <div className="r-hero-img">
          <Topo />
          <Polaroid src="/research/flood-sar.webp" w={994} h={640} tilt={2.2} alt="Sentinel-1 radar scene laid over a basemap around Nagaon, Assam" caption="Sentinel-1 radar over Nagaon, Assam" sizes="(max-width: 900px) 92vw, 48vw" />
          <p className="hand callout">radar sees through cloud</p>
        </div>
      </header>

      <div className="exploring wrap">
        <p className="hand aside">A work in progress, always.</p>
        <p className="kicker">Currently exploring</p>
        <div>
          <p className="question">How do we trace an oil spill back to its source?</p>
          <p>Investigating the intersection of satellite radar, vessel trajectories and ocean dynamics.</p>
        </div>
      </div>

      <section aria-labelledby="sel" className="index wrap">
        <h2 id="sel">Selected research</h2>
        <ul>
          {projects.map((x) => (
            <li key={x.slug}>
              <Link href={`/research/${x.slug}`}>
                <Image src={x.image.src} alt="" width={x.image.w} height={x.image.h} sizes="(max-width: 800px) 92vw, 46vw" />
                <span className="meta"><span>{x.area}</span><span>{x.status}</span></span>
                <h3>{x.title}</h3>
                <span className="pname">{x.name}</span>
                <span className="blurb">{x.question}</span>
                <span className="more">Read the case study</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="desk" aria-labelledby="nb">
        <div className="wrap">
          <header className="sec-head">
            <h2 id="nb">From my notebook</h2>
            <p className="hand big">Where it all begins.</p>
            <p>Before the code, the models and the maps, there’s usually a notebook. I like to work through complex ideas by hand: questioning, sketching, connecting concepts and occasionally crossing everything out.</p>
          </header>
          <Notebook books={books} />
        </div>
      </section>

      <section className="explain wrap" aria-labelledby="ex">
        <header className="sec-head">
          <h2 id="ex">I learn by explaining.</h2>
          <p>An idea isn’t finished until someone else can follow it.</p>
        </header>
        <div className="scatter">
          <Polaroid className="s1" src="/images/speaking.webp" w={720} h={1280} tilt={-3} alt="Simarpreet speaking into a microphone in front of an audience" caption="Holding the room" />
          <Polaroid className="s2" src="/images/team-discussion.webp" w={1074} h={604} tilt={1.6} alt="Three students talking through an idea in a classroom" caption="Hackathons: argue it out first" />
          <div className="s3 words">
            <p>I volunteered with the TEDxIILM organising team, anchored the MOSAIC event, and served as English Department Secretary at GLCC.</p>
            <p>I have also presented, pitched and demonstrated EcoPulse and AETHON.</p>
          </div>
          <Polaroid className="s4" src="/images/hackathon-desk.webp" w={1200} h={1600} tilt={2.5} alt="Simarpreet and teammates working through a problem at a laptop" caption="Mid-build" />
          <Polaroid className="s5" src="/images/ai-summit.webp" w={960} h={1280} tilt={-2} alt="Simarpreet at the India AI Impact Summit expo" caption="AI Summit 2026" />
          <Polaroid className="s6" src="/images/india-innovates.webp" w={1300} h={975} tilt={1} alt="Audience facing screens reading India Innovates 2026" caption="India Innovates 2026" />
        </div>
      </section>

      <section className="archive" aria-labelledby="ac">
        <div className="wrap">
          <h2 id="ac">Achievements and credentials</h2>
          <div className="patent">
            <article className="document">
              <p className="stamp">Published application</p>
              <p className="kind">Published Indian patent application</p>
              <h3>Environmental Condition Assessment Device for Solar Panel Installation</h3>
              <p>An innovation focused on assessing environmental conditions to support optimal solar panel installation and renewable energy solutions.</p>
              <dl>
                <div><dt>Application number</dt><dd>202611127572</dd></div>
                <div><dt>Publication number</dt><dd>IN202611127572 A1</dd></div>
                <div><dt>Filed</dt><dd>26 October 2026</dd></div>
                <div><dt>Published</dt><dd>11 December 2026</dd></div>
                <div><dt>Current status</dt><dd>Awaiting request for examination</dd></div>
                <div><dt>Applicant</dt><dd>IILM University, Greater Noida</dd></div>
                <div><dt>Student innovator</dt><dd>Simarpreet Kaur</dd></div>
                <div><dt>Faculty mentors and co-inventors</dt><dd>Dr. Kirti Shukla, Prof. Lalit Kumar, Dr. Lalita Chaudhary</dd></div>
              </dl>
              {patentPdf && <p><a href={patentPdf} target="_blank" rel="noreferrer">Read the published document (PDF)</a></p>}
              {patentImg && <div className="record"><Zoom src={patentImg} alt="Application details from the Indian Patent Office record" /></div>}
              <p className="note">A published application is not a granted patent.</p>
            </article>
            <Polaroid className="award" src="/images/ideathon.webp" w={739} h={986} tilt={3.5} alt="Simarpreet and a teammate holding a certificate" caption="EcoPulse, first prize, Ideathon 2.0" />
          </div>
          <ul className="ledger">
            <li><b>Ideathon 2.0</b><span>First Prize for EcoPulse</span></li>
            <li><b>IEEE GRSS</b><span>Student Member</span></li>
            <li><b>AI Summit 2026</b><span>Project Presenter, Bharat Mandapam: presented EcoPulse</span></li>
            <li><b>EduPro Green Talent Awards</b><span>Selected for Round 2, organised by the University of Leeds</span></li>
            <li><b>Smart India Hackathon 2026</b><span>Top 45 teams at IILM University; national results awaited</span></li>
            <li><b>Wiley-Scrivener chapter</b><span>“Historical Evolution and Conceptual Frameworks of Provenance Systems”, in <i>Digital Provenance Frameworks, Models, and Case Studies</i>. First and corresponding author, with Lalita Chaudhary, Lalit Kumar and Deepanshi Deepanshi. Accepted and submitted, awaiting publication.</span></li>
            <li><b>IGARSS 2027</b><span>Research in development targeting IEEE IGARSS 2027</span></li>
          </ul>
        </div>
      </section>

      <section className="talk wrap" aria-labelledby="tk">
        <div>
          <h2 id="tk">Good research begins with a conversation.</h2>
          <Underline />
          <p className="lede">I’m interested in working with people who are curious about our planet and excited about what technology can help us understand.</p>
          <Arrow className="to-mail" />
        </div>
        <ContactLinks doc={optional("documents/academic-cv.pdf")} docLabel="Academic CV" docName="documents/academic-cv.pdf" />
      </section>
      <footer className="foot wrap">Made with curiosity and a lot of handwritten notes.</footer>
    </main>
  );
}
