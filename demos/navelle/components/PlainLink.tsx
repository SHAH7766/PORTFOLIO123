import type { AnchorHTMLAttributes } from 'react';

// Ordinary links: this demo is hosted inside another Next.js site, where
// next/link's background requests would reach the wrong app.
export default function PlainLink({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <a href={`/demo/navelle${href === '/' ? '' : href}`} {...props} />;
}
