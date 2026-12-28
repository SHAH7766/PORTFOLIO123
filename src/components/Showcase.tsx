import Image from "next/image";
import Magnet from "@/components/reactbits/Magnet";
import ProConnectCards from "@/components/ProConnectCards";
import Scene from "@/components/Scene";
import Tilt from "@/components/Tilt";
import { projects, showcase, type Project } from "@/lib/data";

/** A browser window whose page scrolls by itself as the visitor scrolls past. */
function Browser({ id, height }: { id: string; height: number }) {
  return (
    <Tilt className="browser">
      <div className="browser-bar"><i /><i /><i /></div>
      <div className="tour"><Image src={`/showcase/${id}-tour.webp`} alt="" width={1100} height={height} sizes="(min-width: 900px) 46rem, 88vw" /></div>
    </Tilt>
  );
}

function Pocket({ src, height }: { src: string; height: number }) {
  return <div className="pocket"><div className="tour"><Image src={src} alt="" width={468} height={height} sizes="15rem" /></div></div>;
}

/** One scene per project. Decorative: the text beside it says the same things. */
const scenes: Record<string, React.ReactNode> = {
  momina: <><Browser id="momina" height={3965} /><Pocket src="/phone/momina.webp" height={1980} /></>,
  proconnect: <ProConnectCards />,
  lasani: (
    <>
      <Browser id="lasani" height={3311} />
      <div className="order">
        <p className="order-top">WhatsApp</p>
        <div className="order-body">
          <p className="order-line">2 x Mighty Beef Burger</p>
          <p className="order-line">1 x Creamy Malai Boti</p>
          <p className="order-line">Please confirm this order.</p>
        </div>
      </div>
    </>
  ),
  navelle: (
    <>
      <Pocket src="/showcase/navelle-packages.webp" height={3240} />
      <Pocket src="/phone/navelle.webp" height={1980} />
      <Pocket src="/showcase/navelle-booking.webp" height={1440} />
    </>
  ),
};

function Links({ p }: { p: Project }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {p.live && (
        <Magnet padding={50} magnetStrength={4} maxOffset={12}>
          <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn case-btn">{p.live.startsWith("/demo") ? "Open demo" : "View site"}<span className="sr-only">: {p.title}</span></a>
        </Magnet>
      )}
      {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer" className="btn case-btn-line">Code<span className="sr-only">: {p.title}</span></a>}
    </div>
  );
}

export default function Showcase() {
  return (
    <div className="cases">
      {showcase.map(({ id, points }) => {
        const p = projects.find((x) => x.id === id)!;
        return (
          <article key={id} id={id} className={`case case-${id}`}>
            <div className="case-copy">
              <h3 className="text-[clamp(2.2rem,4.4vw,4rem)] font-semibold leading-[0.98] tracking-[-0.04em]">{p.title}</h3>
              <p className="mt-5 max-w-md text-lg">{p.text}{p.concept && " A concept design, not commissioned work."}</p>
              <ul className="case-points">{points.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="case-tech">{p.tech.join(", ")}</p>
              <Links p={p} />
            </div>
            <Scene className="case-scene">{scenes[id]}</Scene>
          </article>
        );
      })}
    </div>
  );
}
