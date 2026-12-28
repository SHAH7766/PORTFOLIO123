import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import Ring from "@/components/Ring";
import Scene from "@/components/Scene";
import ServiceArt from "@/components/ServiceArt";
import Tilt from "@/components/Tilt";
import Work from "@/components/Work";
import { education, experience, moreProjects, projects, services, site, skills, steps, whatsappLink } from "@/lib/data";

const demos = [
  { id: "navelle", text: "Ten pages, with step by step booking" },
  { id: "zaribelle", text: "One page, in English and Urdu" },
  { id: "ivorelle", text: "Six pages, with a filterable service menu" },
].map((d) => ({ ...projects.find((p) => p.id === d.id)!, text: d.text }));

const ringIds = projects.map((p) => p.id);

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <section data-hero className="hero">
          <div className="stage">
            <Ring ids={ringIds} />
            <div className="hero-copy wrap grid items-end gap-x-12 gap-y-4 pt-7 md:gap-y-6 md:pt-14 lg:grid-cols-12">
              <h1 className="text-[clamp(2.1rem,10.4vw,2.8rem)] md:text-[clamp(2.6rem,6.4vw,5.6rem)] font-semibold leading-[0.96] tracking-[-0.045em] lg:col-span-8">
                I build websites that move businesses <span className="text-lime">forward.</span>
              </h1>
              <div className="lg:col-span-4">
                <p className="max-w-md text-muted md:text-lg">
                  I am Shah Hussain, a freelance web developer in Lahore. I design and build fast, modern websites and web apps.
                </p>
                <div className="mt-5 flex flex-wrap gap-3 md:mt-6">
                  <a href="#work" className="btn btn-lime">See my work</a>
                  <a href="#contact" className="btn btn-line">Start a project</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="wrap py-20 md:py-28">
          <h2 className="h2">All my work, in one place.</h2>
          <p className="mt-5 max-w-2xl text-lg text-muted">
            Websites, online shops, apps and AI tools. Those marked Concept are my own designs, not commissioned work. Some use made-up names.
          </p>
          <Work />

          <h3 className="mt-24 text-3xl font-semibold tracking-tight">More builds</h3>
          <ul className="mt-6 grid border-t border-line md:grid-cols-2 md:gap-x-12">
            {moreProjects.map((p) => (
              <li key={p.title} className="border-b border-line py-5">
                {p.href ? <a href={p.href} target="_blank" rel="noopener noreferrer" className="link inline-block py-1 text-lg font-medium">{p.title}</a> : <span className="text-lg font-medium">{p.title}</span>}
                <p className="mt-1 text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="overflow-clip bg-text text-bg">
          <div className="wrap grid items-center gap-x-12 gap-y-6 pt-20 md:pt-28 lg:grid-cols-[1fr_1.1fr] lg:py-20">
            <div>
              <h2 className="h2">Walk through a whole website.</h2>
              <p className="mt-5 max-w-md text-lg">Three salon designs you can open and click through, from the first page to the booking form. The salon names are made up.</p>
              <ul className="mt-8 border-t border-bg/25">
                {demos.map((d) => (
                  <li key={d.id}>
                    <a href={d.live} target="_blank" rel="noopener noreferrer" className="demo-row">
                      <span><span className="block font-display text-2xl font-semibold tracking-tight">{d.title}</span><span className="block">{d.text}</span></span>
                      <span className="demo-go">Open</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <Scene className="fan">
              {["zaribelle", "navelle", "ivorelle"].map((id, i) => (
                <div key={id} className="phone" style={{ "--k": i - 1 } as React.CSSProperties}>
                  <div className="screen"><Image src={`/phone/${id}.webp`} alt="" width={468} height={1980} sizes="15rem" /></div>
                </div>
              ))}
            </Scene>
          </div>
        </section>

        <section id="services" className="wrap py-20 md:py-28">
          <h2 className="h2 max-w-3xl">Four ways I can help your business.</h2>
          <ul className="deck mt-12">
            {services.map((s, i) => (
              <li key={s.title} style={{ "--i": i } as React.CSSProperties}>
                <div className={`deck-card ${i % 2 ? "bg-text" : "bg-lime"} text-bg`}>
                  <div>
                    <h3 className="text-[clamp(1.9rem,4vw,3.4rem)] font-semibold leading-none tracking-[-0.035em]">{s.title}</h3>
                    <p className="mt-5 max-w-md text-lg">{s.text}</p>
                  </div>
                  <ServiceArt index={i} />
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {[
              { href: "/salons", title: "Do you run a salon?", text: "See salon designs and how WhatsApp booking works.", img: "zaribelle" },
              { href: "/clinics", title: "Do you run a dental clinic?", text: "See how patients can find you and ask for an appointment.", img: "momina" },
            ].map((x) => (
              <Link key={x.href} href={x.href} className="door group">
                <span className="door-copy">
                  <span className="font-display text-[clamp(1.6rem,2.6vw,2.3rem)] font-semibold leading-tight tracking-tight">{x.title}</span>
                  <span className="mt-2 block text-lg text-muted">{x.text}</span>
                </span>
                <Image src={`/phone/${x.img}.webp`} alt="" width={468} height={1980} sizes="12rem" className="door-phone" />
              </Link>
            ))}
          </div>
        </section>

        <section className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <h2 className="h2 lg:col-span-5">How a project runs.</h2>
          <ol className="lg:col-span-7">
            {steps.map((s, i) => (
              <li key={s.title} className="rise grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-line py-6 first:pt-0">
                <span className="font-display text-2xl text-lime">{i + 1}</span>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-1 text-lg text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="wrap py-20 md:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="w-full max-w-md lg:col-span-5 lg:max-w-none">
              <Tilt className="pop">
                <div className="pop-room"><Image src="/portrait-room.webp" alt="" fill sizes="(min-width: 1024px) 40vw, 28rem" /></div>
                <Image src="/portrait-cut.webp" alt="Shah Hussain, wearing glasses and a dark blazer" width={1000} height={914} sizes="(min-width: 1024px) 40vw, 28rem" className="pop-me" />
              </Tilt>
            </div>
            <div className="lg:col-span-7">
              <h2 className="h2">Development is more than just writing code.</h2>
              <div className="mt-7 max-w-prose space-y-4 text-lg text-muted">
                <p>I work with businesses, startups and entrepreneurs to turn their ideas into professional websites.</p>
                <p>Whether you need a site built from scratch or an old one made modern, I handle it from design to launch. I also build full web applications and AI tools.</p>
              </div>
              <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn btn-line mt-8">View my resume (PDF)</a>
            </div>
          </div>

          <div className="mt-24 grid gap-16 lg:grid-cols-2">
            <div>
              <h3 className="text-3xl font-semibold tracking-tight">Experience</h3>
              {experience.map((e) => (
                <div key={e.company} className="mt-6 border-t border-line pt-5">
                  <h4 className="text-xl font-medium">{e.role}, {e.company}</h4>
                  <p className="mt-1 text-muted">{e.period}</p>
                  <p className="mt-3 max-w-prose text-muted">{e.text}</p>
                </div>
              ))}
            </div>
            <div>
              <h3 className="text-3xl font-semibold tracking-tight">Education and certificates</h3>
              {education.map((e) => (
                <div key={e.title} className="mt-6 flex justify-between gap-6 border-t border-line pt-5">
                  <div><h4 className="text-xl font-medium">{e.title}</h4><p className="mt-1 text-muted">{e.place}</p></div>
                  <span className="text-muted">{e.year}</span>
                </div>
              ))}
            </div>
          </div>

          <h3 className="mt-24 text-3xl font-semibold tracking-tight">What I work with</h3>
          <dl className="mt-6 border-t border-line">
            {skills.map((s) => (
              <div key={s.title} className="grid gap-1 border-b border-line py-5 md:grid-cols-[16rem_1fr]">
                <dt className="text-lg font-medium">{s.title}</dt>
                <dd className="text-lg text-muted">{s.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="h2">Need a website? <span className="text-lime">Let&apos;s build it.</span></h2>
            <p className="mt-6 max-w-md text-lg text-muted">Tell me about your idea or your business. I reply within 24 hours.</p>
            <ul className="mt-8 space-y-2 text-lg">
              <li><a className="link inline-block py-1" href={whatsappLink("Hi Shah, I would like to talk about a website.")} target="_blank" rel="noopener noreferrer">WhatsApp {site.phone}</a></li>
              <li><a className="link inline-block break-all py-1" href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a className="link inline-block py-1" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a className="link inline-block py-1" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            </ul>
          </div>
          <div className="lg:col-span-7"><ContactForm /></div>
        </section>
      </main>
      <Footer />
    </>
  );
}
