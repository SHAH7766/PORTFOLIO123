import Link from "next/link";
import { site } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="overflow-clip border-t border-line">
      <div className="wrap flex flex-wrap justify-between gap-x-10 gap-y-4 py-8 text-muted">
        <p>© 2026 {site.name}. Lahore, Pakistan.</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-2">
          <Link href="/" className="link py-1">Home</Link>
          <Link href="/salons" className="link py-1">For salons</Link>
          <Link href="/clinics" className="link py-1">For dental clinics</Link>
          <a href="#main" className="link py-1">Back to top</a>
        </nav>
      </div>
      <p aria-hidden="true" className="big-name">{site.name}</p>
    </footer>
  );
}
