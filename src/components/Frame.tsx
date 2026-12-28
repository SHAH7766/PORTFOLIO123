/** Wraps a project picture: a link when there is somewhere to go, plain otherwise. */
export default function Frame({ href, children }: { href?: string; children: React.ReactNode }) {
  if (!href) return <div className="tilt">{children}</div>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="tilt block">{children}</a>
  );
}
