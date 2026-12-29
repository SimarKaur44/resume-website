import Link from "next/link";
export default function NotFound() {
  return (<main id="main" className="lost"><h1>This page isn’t in the notebook.</h1><p><Link href="/">Back to the opening page</Link></p></main>);
}
