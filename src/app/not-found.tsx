import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap flex min-h-svh flex-col items-start justify-center gap-6">
      <h1 className="h2">This page does not exist.</h1>
      <Link href="/" className="btn btn-lime">Go to the homepage</Link>
    </main>
  );
}
