import { contributions as c } from "./content";

export type Bars = { label: string; max: number; rows: { name: string; value: number; show: string }[] };

const pair = (label: string, max: number, a: [string, number, string], b: [string, number, string]): Bars => ({
  label, max, rows: [a, b].map(([name, value, show]) => ({ name, value, show })),
});

export type Project = {
  slug: string; name: string; area: string; status: string;
  title: string; question: string; blurb: string;
  image: { src: string; w: number; h: number; alt: string; caption: string };
  extra?: { src: string; w: number; h: number; alt: string; caption: string };
  sections: { h: string; text?: string; list?: string[]; bars?: Bars[]; note?: string }[];
  notes?: { folder: string; topics: string[] };
  link?: { href: string; label: string };
};

const mine = (text: string) => (text ? [{ h: "My contribution", text }] : []);

export const projects: Project[] = [
  {
    slug: "ecopulse", name: "EcoPulse", area: "Urban climate intelligence", status: "Award-winning prototype",
    title: "When green isn’t necessarily cool.",
    question: "Can apparently green urban spaces still experience thermal stress?",
    blurb: "EcoPulse reads land-surface temperature against vegetation and built-up indices to find out.",
    image: { src: "/research/ecopulse-dashboard.webp", w: 1797, h: 755, alt: "EcoPulse dashboard with a surface temperature heat map", caption: "Prototype dashboard. This screen shows another area and period (Jan to Mar 2025), not the study figures." },
    extra: { src: "/images/demo-laptops.webp", w: 1066, h: 602, alt: "A thermal map shown on a laptop", caption: "Showing the map, in person" },
    sections: [
      { h: "Why it matters", text: "A place can look green from the street and still heat up badly. Cooling plans need to know where the surface is actually hot." },
      { h: "Datasets", list: ["Landsat-9", "Sentinel-2", "Processed in Google Earth Engine"] },
      { h: "Method", text: "Land-surface temperature, NDVI and NDBI, followed by environmental classification and analysis, with Python and a dashboard prototype." },
      ...mine(c.ecopulse),
      { h: "Evidence", text: "Knowledge Park, Greater Noida, May to June 2025: observed land-surface temperature from 38.11 °C to 58.78 °C, a difference of 20.67 °C. These are surface temperatures, not air temperature. First Prize at Ideathon 2.0." },
      { h: "Limitations", text: "One study area and one season window. Satellite overpasses capture moments, not the whole day." },
      { h: "Status", text: "Working prototype, not a deployed commercial product." },
      { h: "Next questions", list: ["Does the pattern hold in other seasons?", "Which surfaces explain hot spots inside green areas?", "How do ground measurements compare?"] },
    ],
  },
  {
    slug: "oil-spill", name: "Marine oil spill detection and source attribution", area: "Marine environmental intelligence", status: "Ongoing research",
    title: "Finding the spill is only half the problem.",
    question: "Can we move beyond detecting oil slicks to investigating their origins?",
    blurb: "Radar can show a slick; it can’t say where it came from. This work asks how SAR, vessel tracks and ocean drift might answer that.",
    image: { src: "/research/oil-sar.webp", w: 1600, h: 1083, alt: "Sentinel-1 radar scene over a sea area", caption: "Radar scene in QGIS. Basemap © OpenStreetMap contributors." },
    extra: { src: "/research/oil-ais.webp", w: 1500, h: 929, alt: "Vessel tracks on a dark ocean map", caption: "Vessel trajectories, via Global Fishing Watch" },
    sections: [
      { h: "Overview", text: "Satellite radar (SAR) can identify potential oil slicks, but working out which vessel they came from is much harder. Rather than relying only on how close a ship was, this physics-based, multi-source framework accounts for how oil moves under ocean currents, surface winds and tides." },
      { h: "Objective", text: "To investigate how different environmental forcing set-ups, and the AIS coverage around the satellite pass, affect the agreement between simulated drift and the observed slick, and how that changes candidate vessel rankings." },
      { h: "Data", list: ["Sentinel-1 SAR imagery: the observed slicks", "AIS trajectories: vessel movement and candidate screening", "ERA5 reanalysis: surface wind", "HYCOM: ocean currents", "TPXO10: tidal currents from harmonic constituents"] },
      { h: "Method", text: "OpenDrift runs Lagrangian particle simulations of potential releases. The particle distributions are scored against the satellite-observed slick, and static AIS proximity is compared with environmentally driven simulation, with each forcing alone and combined." },
      { h: "Case studies", text: "Two historical spill events, the Gamsunoro and PERKASA case studies, with different conditions, vessel movements, AIS availability and model configurations." },
      { h: "Preliminary findings", text: "In the Gamsunoro case study, across 11 eligible candidate vessels, coupled environmental modelling brought the median spatial distance to the slick from about 6.57 km (static AIS) to 1.75 km, roughly a 73% improvement. Ablation experiments on wind, currents and tides suggest environmental forcing matters for spatial agreement and for telling candidates apart.",
        bars: [pair("Median distance to the observed slick (lower is better)", 6.57, ["Static AIS", 6.57, "6.57 km"], ["Coupled drift", 1.75, "1.75 km"])],
        note: "Preliminary and not peer reviewed. A model ranking is evidence of spatial consistency, not proof that any vessel was responsible." },
      { h: "Validation", list: ["Independent tidal reconstruction with pyTMD", "Environmental data coverage checks, in space and time", "Coastal interpolation and land-mask validation", "Forcing ablation experiments", "Sensitivity around the SAR acquisition time", "Particle tracking and fallback diagnostics", "Ranking stability and uncertainty", "Reproducible Python workflows"] },
      ...mine(c.oilSpill),
      { h: "Tools", text: "Python, OpenDrift, pyTMD, NumPy, Pandas, Xarray, GeoPandas, Shapely, NetCDF and GIS." },
      { h: "Significance", text: "A more physically informed approach to spill investigation, relevant to pollution monitoring, environmental protection, maritime surveillance and emergency response." },
      { h: "Literature questions", list: ["Which SAR sensors, datasets and deep-learning architectures are used for spill detection and segmentation?", "How is spill classification performed?", "Which methods are used for source attribution?", "Which regions dominate the literature, and where are the coverage gaps?", "Which metrics and benchmarks are used, and what limits reproducibility?"] },
      { h: "Status", text: "Experimental evaluation, scientific validation and manuscript development, aiming to submit to IEEE IGARSS 2027." },
    ],
    notes: { folder: "oil-spill", topics: ["Literature review: scope", "Scope rules and research questions", "Sub-questions", "Target venue and architecture", "Scoring candidate tracks"] },
  },
  {
    slug: "flood-mapping", name: "Deep learning for flood mapping", area: "Disaster mapping", status: "Model evaluation work",
    title: "Where did the water actually go?",
    question: "How much better is a learned model than a simple brightness threshold at mapping floods from radar?",
    blurb: "Sentinel-1 radar, an Otsu baseline and U-Net segmentation, compared on the same held-out data.",
    image: { src: "/research/flood-sar.webp", w: 994, h: 640, alt: "Sentinel-1 radar imagery near Nagaon, Assam", caption: "Radar input near Nagaon. Basemap © Google. This is not a model prediction." },
    sections: [
      { h: "Why it matters", text: "Flood maps are needed under cloud, when optical images fail." },
      { h: "Data", text: "446 labelled 512 × 512 Sentinel-1 VV and VH chips: 252 for training, 89 for validation, 90 held out for testing and 15 from Bolivia, a geography the model never saw." },
      { h: "Method", list: ["Preprocess the VV and VH chips", "Otsu automatic brightness threshold, as the baseline", "Custom U-Net segmentation, with terrain and permanent-water post-processing", "Held-out test on 90 chips", "Generalisation test on 15 chips from Bolivia"] },
      ...mine(c.flood),
      { h: "Results, held-out test (90 chips)", bars: [
        pair("Pixel accuracy", 100, ["Otsu", 70.1, "70.1%"], ["U-Net", 95.1, "95.1%"]),
        pair("Intersection over union (IoU)", 1, ["Otsu", 0.230, "0.230"], ["U-Net", 0.658, "0.658"]),
        pair("Omission error (lower is better)", 100, ["Otsu", 28.6, "28.6%"], ["U-Net", 24.2, "24.2%"]),
        pair("Commission error (lower is better)", 100, ["Otsu", 74.7, "74.7%"], ["U-Net", 16.6, "16.6%"]),
      ] },
      { h: "Unseen geography: Bolivia (15 chips)", text: "U-Net reached an IoU of 0.5342 and 91.5% pixel accuracy. Omission error rose to 38.7%.",
        bars: [pair("U-Net intersection over union", 1, ["Held-out", 0.6581, "0.658"], ["Bolivia", 0.5342, "0.534"]),
          pair("U-Net omission error (lower is better)", 100, ["Held-out", 24.2, "24.2%"], ["Bolivia", 38.7, "38.7%"])] },
      { h: "Reading the results", text: "The largest gain is in false alarms: commission error falls from 74.7% to 16.6%. Missed water improves much less, so U-Net still leaves out about a quarter of it. Pixel accuracy can look high when most pixels are dry, which is why IoU is shown beside it." },
      { h: "Limitations", text: "Radar can confuse smooth dry ground with water and can miss water under vegetation or between buildings." },
      { h: "Status", text: "Model evaluation work." },
      { h: "Assam 2024, from my notes", text: "A separate validation plan for the June 2024 floods: change detection with slope and permanent-water masks, checked against NDEM and Bhuvan flood layers. A preliminary run estimated 478.4 km² of net inundation, still awaiting independent reference validation. The benchmark scores above are not Assam accuracy figures." },
    ],
    notes: { folder: "flood", topics: ["The gap and datasets", "Workflow diagram", "Phases and key terms", "Masks and accuracy measures"] },
  },
  {
    slug: "spectra-sr", name: "Spectra-SR", area: "Super-resolution", status: "Hackathon prototype",
    title: "How much detail can we honestly add?",
    question: "Can Sentinel-2 imagery be super-resolved while keeping it spectrally trustworthy?",
    blurb: "A research demo for spectral-aware super-resolution, where sharper is not assumed to mean more accurate.",
    image: { src: "/research/sr-output.webp", w: 1005, h: 579, alt: "Super-resolved view from the Spectra-SR prototype", caption: "Prototype output. Fine detail is reconstructed, not observed." },
    extra: { src: "/research/sr-input.webp", w: 996, h: 576, alt: "The 10 metre input view", caption: "10 m Sentinel-2 input" },
    sections: [
      { h: "Why it matters", text: "Many features of interest are smaller than a 10 m pixel, but invented detail can mislead analysis." },
      { h: "Method", list: ["Observe: Sentinel-2 multispectral imagery", "Prepare: alignment, normalisation, tiling", "Reconstruct: spectral and spatial feature fusion", "Validate: spatial, spectral and NDVI consistency", "Deliver: RGB, multispectral, NDVI and confidence"] },
      ...mine(c.spectra),
      { h: "Context", text: "Smart India Hackathon 2026, problem statement 26142 (NTRO). Entered as Team Earth Engineers, with me as Team Lead." },
      { h: "Limitations", text: "A 1 m output grid is not a 1 m observation. No accuracy figures are claimed for this prototype." },
      { h: "Status", text: "Research demo. The trained model, quantitative validation and uncertainty analysis are planned for the final build." },
    ],
    link: { href: "https://github.com/SimarKaur44/spectra-sr", label: "See the repository" },
  },
  {
    slug: "aethon", name: "AETHON", area: "Geospatial sales intelligence", status: "Early-stage concept",
    title: "Which rooftops are worth a visit?",
    question: "Can geospatial data show building-solution sellers where the real opportunities are?",
    blurb: "A concept and interactive demo exploring commercial rooftop solar and cool-roof coatings.",
    image: { src: "/research/aethon-reveal.webp", w: 1600, h: 687, alt: "AETHON demo title screen over an industrial rooftop", caption: "Interactive demo" },
    sections: [
      { h: "The problem", text: "Sellers of rooftop solar and thermal coatings need to know which buildings are worth approaching." },
      { h: "Product flow", list: ["Discover", "Qualify", "Model", "Present", "Save prospect"] },
      { h: "Technology", text: "An early Next.js prototype. MapLibre was planned for the map layer." },
      ...mine(c.aethon),
      { h: "Status", text: "Early-stage concept and interactive demo. No customers or revenue." },
    ],
  },
];
