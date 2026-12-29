import type { Metadata } from "next";
import Image from "next/image";
import { Arrow, Topo, Underline } from "@/components/marks";
import { Polaroid } from "@/components/Polaroid";
import { Compare } from "@/components/Compare";
import { ContactLinks } from "@/components/Contact";
import { contact, contributions } from "@/lib/content";
import { optional } from "@/lib/files";

export const metadata: Metadata = {
  title: "Industry",
  description: "Geospatial analysis, machine learning, prototypes and communication. Open to paid, fully remote internships and projects.",
};

export default function Industry() {
  return (
    <main id="main" className="industry-page">
      <header className="i-hero">
        <Topo />
        <div className="wrap i-hero-in">
          <div>
            <h1>From spatial data to real-world solutions.</h1>
            <p className="lede">I’m interested in the space between technical problem-solving and useful products: understanding the data, building solutions and communicating their value.</p>
            <p className="ticket">Open to paid, fully remote internships and project-based opportunities.</p>
          </div>
          <div className="i-collage">
            <Polaroid className="c1" src="/research/ecopulse-dashboard.webp" w={1797} h={755} tilt={-3} alt="EcoPulse dashboard prototype" caption="EcoPulse prototype" />
            <Polaroid className="c2" src="/research/aethon-reveal.webp" w={1600} h={687} tilt={2.5} alt="AETHON interactive demo title screen over an industrial rooftop" caption="AETHON demo" />
            <Polaroid className="c3" src="/images/demo-laptops.webp" w={1066} h={602} tilt={-1} alt="Project demonstration on two laptops" caption="Demo day" />
          </div>
        </div>
      </header>

      <section aria-labelledby="bring" className="bring">
        <h2 id="bring" className="wrap">What I can bring to your team</h2>

        <div className="cap gis wrap">
          <div>
            <h3>GIS and remote sensing</h3>
            <p>I turn satellite scenes into maps someone can act on: spatial processing, environmental mapping and geospatial analysis.</p>
            <p className="tools">QGIS, Google Earth Engine, Sentinel-1 SAR, Sentinel-2, Landsat</p>
          </div>
          <figure className="annotated">
            <Image src="/research/oil-sar.webp" width={1600} height={1083} alt="Radar scene assembled in QGIS with a scale bar and north arrow" sizes="(max-width: 900px) 94vw, 55vw" />
            <span className="pin p1">SAR swath</span>
            <span className="pin p2">overlay line</span>
            <span className="pin p3">scale bar</span>
            <figcaption>A QGIS layout from ongoing marine research. Basemap © OpenStreetMap contributors.</figcaption>
          </figure>
        </div>

        <div className="cap ml wrap">
          <div>
            <Compare />
            <p className="note">Drag to compare. From Spectra-SR, a hackathon prototype. The finer grid is reconstructed, not observed, and no accuracy figures are claimed.</p>
          </div>
          <div>
            <h3>Python, data science and machine learning</h3>
            <p>Preparing datasets, training and evaluating models, segmenting images and making the results readable.</p>
            <p className="tools">Python, Pandas, NumPy, deep learning, image segmentation, data visualisation</p>
          </div>
        </div>

        <div className="cap app wrap">
          <div>
            <h3>Application and product development</h3>
            <p>Prototypes that let people try an idea before anyone over-builds it.</p>
            <p className="tools">Streamlit, Next.js, React, TypeScript, Tailwind CSS, interactive dashboards, Git and GitHub</p>
          </div>
          <div className="windows">
            <figure className="win back">
              <div aria-hidden="true">Streamlit prototype</div>
              <Image src="/research/ecopulse-dashboard.webp" width={1797} height={755} alt="EcoPulse Streamlit prototype" sizes="(max-width: 900px) 94vw, 50vw" />
            </figure>
            <figure className="win front">
              <div aria-hidden="true">Next.js interactive demo</div>
              <Image src="/research/aethon-reveal.webp" width={1600} height={687} alt="AETHON Next.js demo" sizes="(max-width: 900px) 94vw, 45vw" />
            </figure>
          </div>
        </div>

        <div className="cap comm">
          <div className="wrap">
            <h3>Communication and business execution</h3>
            <p className="measure">I can understand a technical product and also help explain its value to the people who might use or back it.</p>
            <ul className="strengths">
              {["Research and market intelligence", "Competitor research", "Customer discovery", "Professional outreach", "Client-facing communication", "Technical presentations", "Product demonstrations", "Explaining complex ideas simply", "Pitching and persuasion", "Team collaboration", "Leadership and coordination", "Product thinking"].map((s) => <li key={s}>{s}</li>)}
            </ul>
            <div className="strip">
              <Polaroid src="/images/speaking.webp" w={720} h={1280} tilt={-2.5} alt="Simarpreet speaking with a microphone" caption="On the mic" />
              <Polaroid src="/images/hackathon-desk.webp" w={1200} h={1600} tilt={2} alt="Team working through a build together" caption="With the team" />
              <Polaroid src="/images/ideathon.webp" w={739} h={986} tilt={-1.5} alt="Receiving an award certificate with a teammate" caption="Ideathon 2.0" />
              <Polaroid src="/images/ai-summit.webp" w={960} h={1280} tilt={2.8} alt="At the India AI Impact Summit" caption="AI Summit 2026" />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="work" className="work wrap">
        <h2 id="work">From idea to implementation</h2>

        <article className="story">
          <header><h3>EcoPulse</h3><p className="tag">Working prototype, environmental intelligence</p></header>
          <Polaroid src="/research/ecopulse-dashboard.webp" w={1797} h={755} tilt={0.8} alt="EcoPulse heat map dashboard" caption="Prototype screen" sizes="(max-width: 900px) 94vw, 62vw" />
          <dl className="trail">
            <div><dt>Problem</dt><dd>Green cover alone doesn’t tell you where a city is overheating.</dd></div>
            <div><dt>Data</dt><dd>Landsat-9 and Sentinel-2 in Google Earth Engine.</dd></div>
            <div><dt>Indicators</dt><dd>Land-surface temperature, NDVI and NDBI.</dd></div>
            <div><dt>Product</dt><dd>A Streamlit dashboard prototype.</dd></div>
            <div><dt>My part</dt><dd>{contributions.ecopulse}</dd></div>
            <div><dt>Recognition</dt><dd>First Prize, Ideathon 2.0.</dd></div>
          </dl>
        </article>

        <article className="story aethon">
          <header><h3>AETHON</h3><p className="tag">Early-stage concept and interactive demo</p></header>
          <p className="measure">A geospatial sales-intelligence concept for B2B physical building solutions, first exploring commercial and industrial rooftop solar and cool-roof or thermal-coating opportunities.</p>
          <figure className="wide">
            <Image src="/research/aethon-reveal.webp" width={1600} height={687} alt="AETHON demo screen reading: from geospatial intelligence to commercial opportunity" sizes="(max-width: 1100px) 94vw, 1100px" />
          </figure>
          <ol className="flow" aria-label="The demo’s product flow">
            <li>Discover</li><li>Qualify</li><li>Model</li><li>Present</li><li>Save prospect</li>
          </ol>
            <div className="measure">
              <h4>The problem being explored</h4>
              <p>Which buildings are worth a solar or cool-roof seller’s time, and how can that be shown to the building owner?</p>
              <h4>Under the hood</h4>
              <p>An early Next.js prototype. MapLibre was planned for the map layer.</p>
              <h4>My part</h4>
              <p>{contributions.aethon}</p>
            </div>
        </article>

        <article className="story pair">
          <div>
            <h3>Flood mapping</h3>
            <p className="tag">Model evaluation work</p>
            <p>Sentinel-1 VV and VH imagery, Otsu thresholding and U-Net segmentation, tested for how well it carries to new places.</p>
            <p>On 90 held-out chips, U-Net reached an IoU of 0.658 against 0.230 for the Otsu baseline, and 0.534 on unseen Bolivia chips.</p>
            <p>{contributions.flood}</p>
            <Polaroid src="/research/flood-sar.webp" w={994} h={640} tilt={-1.5} alt="Radar imagery used in flood mapping work" caption="Radar input near Nagaon (basemap © Google)" />
          </div>
          <div>
            <h3>Spectra-SR</h3>
            <p className="tag">Prototype, Smart India Hackathon 2026</p>
            <p>A research demo for spectral-aware super-resolution of Sentinel-2 imagery (problem statement 26142, NTRO). Entered as Team Earth Engineers, with me as Team Lead.</p>
            <p>{contributions.spectra}</p>
            <p>The repository holds the interactive demo page. The trained model and quantitative validation are planned for the final build.</p>
            <p><a href={contact.spectra} target="_blank" rel="noreferrer">See the Spectra-SR repository</a></p>
            <p><a href={contact.github} target="_blank" rel="noreferrer">All my code on GitHub</a></p>
          </div>
        </article>
      </section>

      <section aria-labelledby="how" className="how">
        <div className="wrap">
          <h2 id="how">How I work</h2>
          <div className="journey">
            <svg viewBox="0 0 1000 160" preserveAspectRatio="none" aria-hidden="true"><path d="M10 90C80 20 150 20 220 80s130 70 200 5 130-70 200 0 130 80 200 10 110-50 160-20" /></svg>
            <ol>
              <li><b>Understand</b>the real problem and who has it.</li>
              <li><b>Investigate</b>the data, research and requirements.</li>
              <li><b>Build</b>a workflow, model, prototype or app.</li>
              <li><b>Test</b>assumptions and question the output.</li>
              <li><b>Communicate</b>it, listen, and go round again.</li>
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="roles" className="roles wrap">
        <h2 id="roles">Roles I can contribute to</h2>
        <div>
          <h3>Technical</h3>
          <ul>{["GIS Intern", "Remote Sensing Intern", "Geospatial Analyst Intern", "GeoAI Intern", "Earth Observation Intern", "Geospatial Data Analyst", "Python Intern, geospatial or environmental tech", "Machine Learning Intern, spatial applications", "GIS Developer Intern", "Geospatial Product Intern"].map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
        <div className="founder">
          <h3>Cross-functional</h3>
          <p>Founder’s Office Intern or similar, at geospatial technology, Earth observation, spatial intelligence and climate-tech companies.</p>
          <p className="hand">where I can help</p>
          <ul>{["Market and competitor research", "Customer discovery", "Product and partnership research", "Technical demonstrations", "Client communication", "Pitch preparation", "Operational execution"].map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
      </section>

      <section aria-labelledby="build" className="lets">
        <div className="wrap talk">
          <div>
            <h2 id="build">Let’s build something.</h2>
            <Underline />
            <p className="lede">I enjoy working at the intersection of technology, research and ideas that can become useful solutions. If you’re building something in geospatial intelligence, Earth observation or climate technology, I’d love to hear about it.</p>
            <p className="avail">Paid, fully remote opportunities</p>
            <Arrow className="to-mail" />
          </div>
          <ContactLinks doc={optional("documents/industry-resume.pdf")} docLabel="Industry resume" docName="documents/industry-resume.pdf" />
        </div>
      </section>
    </main>
  );
}
