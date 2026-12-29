import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource-variable/newsreader/index.css";
import "@fontsource-variable/newsreader/wght-italic.css";
import "@fontsource-variable/caveat/index.css";
import "@fontsource-variable/karla/index.css";
import "./globals.css";
import { Nav } from "@/components/Nav";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: { default: "Simarpreet Kaur: research and industry portfolio", template: "%s | Simarpreet Kaur" },
  description: "Computer Science undergraduate working with data science and geospatial intelligence. Research portfolio and industry work.",
  openGraph: { type: "website", images: ["/images/og.jpg"] },
};
export const viewport: Viewport = { themeColor: "#f3eddf" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        {children}
      </body>
    </html>
  );
}
