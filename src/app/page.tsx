import Image from "next/image";
import Link from "next/link";
import Backdrop from "@/components/Backdrop";
import Band from "@/components/Band";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import BorderGlow from "@/components/reactbits/BorderGlow";
import GlareHover from "@/components/reactbits/GlareHover";
import { LateBlur, LateCount } from "@/components/Late";
import Magnet from "@/components/reactbits/Magnet";
import ShinyText from "@/components/reactbits/ShinyText";
import Ring from "@/components/Ring";
import ServiceArt from "@/components/ServiceArt";
import Showcase from "@/components/Showcase";
import { education, experience, moreProjects, projects, ringIds, services, showcase, site, skills, steps, whatsappLink } from "@/lib/data";

const stats = [
  { to: projects.length + moreProjects.length, text: "websites, apps and APIs built" },
  { to: showcase.length, text: "projects to open and try here" },
  { to: 24, text: "hours at most until I reply" },
];

const bandRows = [services.map((s) => s.title), skills.slice(0, 2).flatMap((s) => s.items.split(", "))].map((row) => row.join(" / ") + " /");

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
                I build websites that move businesses <ShinyText color="#c6ff4d" shineColor="#ffffff" speed={1.8} trigger="view">forward.</ShinyText>
              </h1>
              <div className="lg:col-span-4">
                <p className="max-w-md text-muted md:text-lg">
                  I am Shah Hussain, a freelance web developer in Lahore. I design and build fast, modern websites and web apps.
                </p>
                <div className="mt-5 flex flex-wrap gap-3 md:mt-6">
                  <Magnet padding={50} magnetStrength={4} maxOffset={12}><a href="#work" className="btn btn-lime">See my work</a></Magnet>
                  <Magnet padding={50} magnetStrength={4} maxOffset={12}><a href="#contact" className="btn btn-line">Start a project</a></Magnet>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Band rows={bandRows} />

        <section id="work" className="wrap py-20 md:py-28">
          <h2 className="h2">Four projects, up close.</h2>
          <p className="mt-5 max-w-2xl text-lg text-muted">A clinic, a marketplace app, a restaurant and a salon. Open any of them and click around.</p>
          <Showcase />
          <p className="mt-12 text-lg text-muted">Want to see more? <a className="link inline-block py-1 text-text" href={site.github} target="_blank" rel="noopener noreferrer">The rest of my work is on GitHub</a></p>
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
              <GlareHover key={x.href} width="100%" borderRadius="1.75rem" glareColor="#c6ff4d" glareOpacity={0.3} transitionDuration={900}>
              <Link href={x.href} className="door group h-full w-full">
                <span className="door-copy">
                  <span className="font-display text-[clamp(1.6rem,2.6vw,2.3rem)] font-semibold leading-tight tracking-tight">{x.title}</span>
                  <span className="mt-2 block text-lg text-muted">{x.text}</span>
                </span>
                <Image src={`/phone/${x.img}.webp`} alt="" width={468} height={1980} sizes="12rem" className="door-phone" />
              </Link>
              </GlareHover>
            ))}
          </div>
        </section>

        <section className="relative isolate overflow-clip">
          <Backdrop kind="hills" />
          <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12">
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
          </div>
        </section>

        <section id="about" className="wrap py-20 md:py-28">
          <div className="hello">
            <h2 className="hello-title">Hi, I&apos;m Shah</h2>
            <Magnet padding={160} magnetStrength={18} maxOffset={14} wrapperClassName="hello-me">
              <Image src="/portrait-cut.webp" alt="Shah Hussain, wearing glasses and a dark blazer" width={1000} height={914} sizes="(min-width: 1024px) 40rem, 92vw" />
            </Magnet>
            <p className="hello-text text-lg text-muted">Freelance web developer in Lahore, working with clients anywhere.</p>
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn btn-lime hello-btn">View my resume (PDF)</a>
          </div>

          <div className="bento">
            <div className="bento-card lg:col-span-8">
              <h3 className="text-[clamp(1.8rem,3.4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">Development is more than just writing code.</h3>
              <div className="mt-6 max-w-prose space-y-4 text-lg text-muted">
                <LateBlur text="I work with businesses, startups and entrepreneurs to turn their ideas into professional websites." className="text-xl text-text" />
                <p>Whether you need a site built from scratch or an old one made modern, I handle it from design to launch. I also build full web applications and AI tools.</p>
              </div>
            </div>
            {stats.map((s, i) => (
              <div key={s.text} className={`bento-card bento-stat lg:col-span-4 ${i === 0 ? "bento-lime" : ""}`}>
                <LateCount to={s.to} className="font-display text-7xl font-semibold tracking-tight" />
                <span className="text-lg">{s.text}</span>
              </div>
            ))}
            <div className="bento-card lg:col-span-8 lg:col-start-1 lg:row-start-2 lg:row-span-2">
              <h3 className="text-3xl font-semibold tracking-tight">Experience</h3>
              {experience.map((e) => (
                <div key={e.company} className="mt-6 border-t border-line pt-5">
                  <h4 className="text-xl font-medium">{e.role}, {e.company}</h4>
                  <p className="mt-1 text-muted">{e.period}</p>
                  <p className="mt-3 max-w-prose text-muted">{e.text}</p>
                </div>
              ))}
            </div>
            <div className="bento-card lg:col-span-12">
              <h3 className="text-3xl font-semibold tracking-tight">Education and certificates</h3>
              <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
                {education.map((e) => (
                  <li key={e.title} className="border-t border-line pt-5">
                    <span className="text-lime">{e.year}</span>
                    <h4 className="mt-1 text-xl font-medium">{e.title}</h4>
                    <p className="mt-1 text-muted">{e.place}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-clip">
          <Backdrop kind="dots" />
          <div className="wrap py-20 md:py-28">
            <h2 className="h2">What I work with.</h2>
            <ul className="skills mt-12">
              {skills.map((s) => (
                <li key={s.title}>
                  <BorderGlow className="h-full" backgroundColor="#111615" glowColor="77 100 65" colors={["#c6ff4d", "#f5f7f2", "#7fae2a"]} borderRadius={24} glowRadius={32} glowIntensity={0.8} fillOpacity={0.3}>
                    <div className="p-7 md:p-8">
                      <h3 className="text-2xl font-semibold tracking-tight">{s.title}</h3>
                      <p className="mt-3 text-lg text-muted">{s.items}</p>
                    </div>
                  </BorderGlow>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="relative isolate overflow-clip">
          <Backdrop kind="rays" />
          <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="h2">Need a website? <ShinyText color="#c6ff4d" shineColor="#ffffff" speed={1.8} trigger="view">Let&apos;s build it.</ShinyText></h2>
            <p className="mt-6 max-w-md text-lg text-muted">Tell me about your idea or your business. I reply within 24 hours.</p>
            <ul className="mt-8 space-y-2 text-lg">
              <li><a className="link inline-block py-1" href={whatsappLink("Hi Shah, I would like to talk about a website.")} target="_blank" rel="noopener noreferrer">WhatsApp {site.phone}</a></li>
              <li><a className="link inline-block break-all py-1" href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a className="link inline-block py-1" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a className="link inline-block py-1" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            </ul>
          </div>
          <div className="lg:col-span-7"><ContactForm /></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
