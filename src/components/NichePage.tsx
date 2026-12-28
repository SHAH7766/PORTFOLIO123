import Image from "next/image";
import Backdrop from "@/components/Backdrop";
import BookingDemo from "@/components/BookingDemo";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Frame from "@/components/Frame";
import Nav from "@/components/Nav";
import Magnet from "@/components/reactbits/Magnet";
import ShinyText from "@/components/reactbits/ShinyText";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import Scene from "@/components/Scene";
import Tilt from "@/components/Tilt";
import { projects, site, whatsappLink } from "@/lib/data";
import type { Niche } from "@/lib/niches";

export default function NichePage({ niche }: { niche: Niche }) {
  const chat = whatsappLink(niche.greeting);
  const examples = niche.examples.map((id) => projects.find((p) => p.id === id)!);
  const salon = niche.slug === "salons";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: niche.metaTitle.split(" | ")[0],
    description: niche.metaDescription,
    url: `${site.url}/${niche.slug}`,
    areaServed: "Lahore",
    provider: { "@type": "Person", name: site.fullName, url: site.url },
  };

  return (
    <>
      <Nav base="/" />
      <main id="main">
        <section className={`${salon ? "bg-lime" : "bg-text"} overflow-clip text-bg`}>
          <div className="wrap grid items-center gap-x-10 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.05fr_1fr]">
            <div className="pt-12 lg:py-16">
              <h1 className="text-[clamp(2.6rem,6vw,5.2rem)] font-semibold leading-[0.96] tracking-[-0.045em]">{niche.heading}</h1>
              <p className="mt-6 max-w-lg text-xl">{niche.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Magnet padding={50} magnetStrength={4} maxOffset={12}><a href={chat} target="_blank" rel="noopener noreferrer" className="btn btn-dark">Ask on WhatsApp</a></Magnet>
                <Magnet padding={50} magnetStrength={4} maxOffset={12}><a href="#examples" className="btn btn-dark-line">See examples</a></Magnet>
              </div>
            </div>
            <Scene className={`fan ${niche.phones.length === 1 ? "fan-one" : ""}`}>
              {niche.phones.length === 1 && (
                <div className="slab"><Image src={`/work/${niche.phones[0]}.webp`} alt="" width={1280} height={800} sizes="(min-width: 1024px) 40vw, 80vw" /></div>
              )}
              {niche.phones.map((id, i) => (
                <div key={id} className="phone" style={{ "--k": i - (niche.phones.length - 1) / 2 } as React.CSSProperties}>
                  <div className="screen"><Image src={`/phone/${id}.webp`} alt="" width={468} height={1980} sizes="15rem" priority={i === Math.floor(niche.phones.length / 2)} /></div>
                </div>
              ))}
            </Scene>
          </div>
        </section>

        <section id="examples" className="wrap py-20 md:py-28">
          <h2 className="h2">{niche.examplesHeading}</h2>
          <p className="mt-5 text-lg text-muted">{niche.examplesNote}</p>
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {examples.map((p, i) => (
              <article key={p.id} className={i === 0 && examples.length > 2 ? "md:col-span-2" : ""}>
                <Frame href={p.live ?? p.code}>
                  <Tilt className="shot"><Image src={`/work/${p.id}.webp`} alt="" width={1280} height={800} sizes="(min-width: 768px) 80vw, 92vw" /></Tilt>
                </Frame>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 max-w-prose text-muted">{p.text}</p>
                {(p.live ?? p.code) && <a className="link mt-2 inline-block py-2" href={p.live ?? p.code} target="_blank" rel="noopener noreferrer">
                  {p.live ? p.live.startsWith("/demo") ? "Open the demo" : "Open the site" : "See the code"}<span className="sr-only">: {p.title}</span>
                </a>}
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-line bg-surface py-20 md:py-28">
          <div className="wrap"><BookingDemo demo={niche.demo} /></div>
        </section>

        <section className="relative isolate overflow-clip">
          <Backdrop kind="dots" />
          <div className="wrap py-20 md:py-28">
          <h2 className="h2 max-w-3xl">{niche.listHeading}</h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {niche.features.map((f) => (
              <li key={f.title}>
                <SpotlightCard className="spot h-full" spotlightColor="#c6ff4d" intensity={0.16} borderGlow={0.8}>
                <h3 className="text-2xl font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-2 max-w-prose text-lg text-muted">{f.text}</p>
                </SpotlightCard>
              </li>
            ))}
          </ul>
          </div>
        </section>

        <section className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-12">
          <h2 className="h2 lg:col-span-4">Good to know.</h2>
          <div className="border-t border-line lg:col-span-8">
            {niche.questions.map((x) => (
              <details key={x.q} className="faq border-b border-line">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-xl font-medium">{x.q}</summary>
                <p className="max-w-prose pb-7 text-lg text-muted">{x.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="relative isolate overflow-clip">
          <Backdrop kind="rays" />
          <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="h2"><ShinyText color="#f5f7f2" shineColor="#c6ff4d" speed={1.8} trigger="view">{niche.closing}</ShinyText></h2>
            <p className="mt-6 max-w-md text-lg text-muted">A WhatsApp message is the fastest way. I reply within 24 hours.</p>
            <a href={chat} target="_blank" rel="noopener noreferrer" className="btn btn-lime mt-8">WhatsApp {site.phone}</a>
          </div>
          <div className="lg:col-span-7"><ContactForm greeting={niche.greeting} service="Business website development" /></div>
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
