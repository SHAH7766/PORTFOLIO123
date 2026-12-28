import Scene from "@/components/Scene";

/** Small CSS 3D scenes, one per service. Decorative. */
/* eslint-disable @next/next/no-img-element */
const shot = (id: string) => <img src={`/ring/${id}.webp`} alt="" width={576} height={360} loading="lazy" />;

function Layers() {
  return (
    <div className="layers">
      <div className="wire"><i /><i /><i /><i /></div>
      <div className="blocks"><i /><i /><i /></div>
      <div>{shot("navelle")}</div>
    </div>
  );
}

function Prism() {
  return (
    <div className="prism">
      {["momina", "zaribelle", "storynex", "ivorelle"].map((id) => <div key={id}>{shot(id)}</div>)}
    </div>
  );
}

function Flip() {
  return (
    <div className="flip">
      <div className="before"><b /><i /><i /><i /><i /><i /></div>
      <div className="after">{shot("yumpum")}</div>
    </div>
  );
}

function Phone() {
  return (
    <div className="phone">
      <div className="screen"><img src="/ring/phone-page.webp" alt="" width={390} height={1650} loading="lazy" /></div>
    </div>
  );
}

const art = [Layers, Prism, Flip, Phone];

export default function ServiceArt({ index }: { index: number }) {
  const Art = art[index];
  return <Scene className="art"><Art /></Scene>;
}
