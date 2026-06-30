import { useEffect, useState } from 'react';
import NetworkMotif from './components/NetworkMotif';
import NetworkMark from './components/NetworkMark';
import { useReveal } from './components/useReveal';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Sectors', href: '#sectors' },
  { label: 'Services', href: '#services' },
  { label: 'Treasury Advisory', href: '#treasury' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
];

const PILLARS = [
  { no: '01', name: 'Talent', line: 'Executive search & staffing for Bitcoin-native organisations.', body: 'Founders, operators, engineers and capital-markets leaders for the companies building the Bitcoin economy. Mapped from a network we maintain, not a database we rent.' },
  { no: '02', name: 'Intelligence', line: 'Market intelligence, ecosystem research & network mapping.', body: 'Compensation benchmarking, hiring signal, talent flow and ecosystem cartography — the proprietary view that turns a search into a strategy.' },
  { no: '03', name: 'Advisory', line: 'Selective advisory for founders, operators & treasury leaders.', body: 'Org design, hiring strategy and the architecture of building Bitcoin-native teams. Engaged narrowly, where the stakes justify it.' },
];

const SECTORS = [
  'Bitcoin infrastructure',
  'Protocol & Lightning',
  'Bitcoin treasury companies',
  'Public companies adopting BTC treasury strategies',
  'Hedge funds & asset managers',
  'Financial institutions',
  'Mining',
  'Energy',
];

const INSIGHTS = [
  { tag: 'Compensation', title: '2026 Bitcoin Treasury Compensation Benchmarks', blurb: 'How public-company treasury mandates are repricing CFO, treasurer and capital-markets talent across the BTC balance-sheet cohort.', meta: 'Benchmark report' },
  { tag: 'Network', title: 'Mapping the Lightning Talent Network', blurb: 'The protocol engineers, routing operators and channel-liquidity specialists who actually move the Lightning roadmap — and where they sit today.', meta: 'Ecosystem study' },
  { tag: 'Org design', title: 'Org Design for Bitcoin-Native Treasuries', blurb: 'Structuring the first ten hires for a treasury-first company: custody, risk, capital markets and the reporting line that holds it together.', meta: 'Field note' },
];

function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-serif text-sm text-orange">{index}</span>
      <span className="h-px w-8 bg-orange/40" />
      <span className="text-[11px] uppercase tracking-wide2 text-bone-400">{title}</span>
    </div>
  );
}

function Divider() {
  return (
    <div className="relative mx-auto h-px max-w-editorial px-6 md:px-10" aria-hidden="true">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-orange/30 to-transparent" />
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <NetworkMark className="h-4 w-4 opacity-80" />
      </span>
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${scrolled ? 'bg-ink-950/85 backdrop-blur-md border-b hairline' : 'bg-transparent border-b border-transparent'}`}>
      <nav className="mx-auto flex max-w-editorial items-center justify-between px-6 py-4 md:px-10">
        <a href="#home" className="flex items-center gap-3" aria-label="Finite — home">
          <NetworkMark className="h-6 w-6" />
          <span className="font-sans text-sm font-medium tracking-brand text-bone-50">FINITE</span>
        </a>
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV.slice(1).map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-[13px] font-light tracking-wide2 text-bone-300 transition-colors hover:text-bone-50">{item.label}</a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="hidden rounded-full border border-orange/40 px-5 py-2 text-[13px] font-medium tracking-wide text-orange-soft transition-all hover:border-orange hover:bg-orange/10 lg:inline-block">Request access</a>
        <button type="button" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="flex h-9 w-9 items-center justify-center text-bone-200 lg:hidden">
          <span className="sr-only">Menu</span>
          <div className="space-y-1.5">
            <span className={`block h-px w-6 bg-bone-200 transition-transform ${open ? 'translate-y-[6px] rotate-45' : ''}`} />
            <span className={`block h-px w-6 bg-bone-200 transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-px w-6 bg-bone-200 transition-transform ${open ? '-translate-y-[6px] -rotate-45' : ''}`} />
          </div>
        </button>
      </nav>
      {open && (
        <div className="border-t hairline bg-ink-950/95 backdrop-blur-md lg:hidden">
          <ul className="mx-auto flex max-w-editorial flex-col gap-1 px-6 py-4">
            {NAV.slice(1).map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)} className="block py-2 text-sm tracking-wide2 text-bone-200">{item.label}</a>
              </li>
            ))}
            <li className="pt-2">
              <a href="#contact" onClick={() => setOpen(false)} className="inline-block rounded-full border border-orange/40 px-5 py-2 text-sm text-orange-soft">Request access</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <NetworkMotif density={1.15} intensity={1} />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-ink-950/20 via-ink-950/40 to-ink-950" />
      <div className="pointer-events-none absolute inset-0 -z-10 grain opacity-60" />
      <div className="mx-auto flex min-h-[100svh] max-w-editorial flex-col justify-center px-6 pb-20 pt-32 md:px-10">
        <div className="flex items-center gap-3 text-[11px] uppercase tracking-wide2 text-bone-400 animate-fade-in">
          <span className="h-px w-8 bg-orange/60" />
          The talent &amp; intelligence layer for the Bitcoin economy
        </div>
        <h1 className="mt-8 max-w-4xl font-serif text-5xl font-light leading-[1.02] text-balance text-bone-50 sm:text-6xl md:text-7xl lg:text-[5.5rem]">
          <span className="block animate-fade-up" style={{ animationDelay: '0.05s' }}>Bitcoin is <span className="text-orange">Finite.</span></span>
          <span className="block animate-fade-up text-bone-200" style={{ animationDelay: '0.22s' }}>The talent building it is not.</span>
        </h1>
        <p className="mt-8 max-w-xl animate-fade-up text-lg font-light leading-relaxed text-bone-300" style={{ animationDelay: '0.4s' }}>
          Finite exists to connect the two — placing the people, intelligence and strategic insight that move the Bitcoin economy forward.
        </p>
        <div className="mt-12 flex animate-fade-up flex-wrap items-center gap-5" style={{ animationDelay: '0.55s' }}>
          <a href="#contact" className="group inline-flex items-center gap-2 rounded-full bg-orange px-7 py-3 text-sm font-medium text-ink-950 transition-all hover:bg-orange-soft">
            Speak with Finite
            <span className="transition-transform group-hover:translate-x-0.5">&rarr;</span>
          </a>
          <a href="#services" className="text-sm font-light tracking-wide text-bone-300 underline-offset-4 transition-colors hover:text-bone-50 hover:underline">Explore the layer</a>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-wide2 text-bone-400">Scroll</div>
    </section>
  );
}

function PositioningStrip() {
  return (
    <section className="border-y hairline bg-ink-900/40">
      <div className="mx-auto max-w-editorial px-6 py-16 md:px-10 md:py-24">
        <p data-reveal className="reveal mx-auto max-w-4xl text-center font-serif text-2xl font-light leading-snug text-balance text-bone-100 md:text-4xl">
          The world&rsquo;s first dedicated <span className="text-orange">talent intelligence layer</span> for the Bitcoin ecosystem.
        </p>
      </div>
    </section>
  );
}

function Pillars() {
  return (
    <section id="services" className="mx-auto max-w-editorial px-6 py-24 md:px-10 md:py-32">
      <SectionLabel index="A" title="What Finite does" />
      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border hairline bg-bone-200/10 md:grid-cols-3">
        {PILLARS.map((p, i) => (
          <article key={p.name} data-reveal className="reveal group relative bg-ink-950 p-8 transition-colors hover:bg-ink-900 md:p-10" style={{ transitionDelay: `${i * 90}ms` }}>
            <div className="flex items-baseline justify-between">
              <span className="font-serif text-sm text-orange">{p.no}</span>
              <NetworkMark className="h-5 w-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
            <h3 className="mt-8 font-serif text-3xl font-light text-bone-50">{p.name}</h3>
            <p className="mt-4 text-[15px] font-light leading-relaxed text-bone-200">{p.line}</p>
            <p className="mt-4 text-sm font-light leading-relaxed text-bone-400">{p.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Sectors() {
  return (
    <section id="sectors" className="border-t hairline bg-ink-900/30">
      <div className="mx-auto max-w-editorial px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
          <div data-reveal className="reveal">
            <SectionLabel index="B" title="Who we serve" />
            <p className="mt-8 font-serif text-3xl font-light leading-tight text-balance text-bone-50 md:text-4xl">The companies building Bitcoin itself.</p>
            <p className="mt-6 max-w-md text-[15px] font-light leading-relaxed text-bone-300">Finite works at the centre of the Bitcoin economy — with the organisations building its infrastructure, its capital markets and its energy backbone. Not broader crypto. Bitcoin.</p>
          </div>
          <ul className="grid grid-cols-1 gap-px self-start overflow-hidden rounded-xl border hairline bg-bone-200/10 sm:grid-cols-2">
            {SECTORS.map((s, i) => (
              <li key={s} data-reveal className="reveal group flex items-center gap-4 bg-ink-950 px-6 py-5 transition-colors hover:bg-ink-900" style={{ transitionDelay: `${i * 55}ms` }}>
                <span className="h-1.5 w-1.5 flex-none rounded-full bg-orange/70 transition-all group-hover:bg-orange" />
                <span className="text-[15px] font-light text-bone-100">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function SuccessMoment() {
  return (
    <section id="about" className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-50">
        <NetworkMotif density={0.7} intensity={0.7} />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-ink-950/70" />
      <div className="mx-auto max-w-editorial px-6 py-28 md:px-10 md:py-40">
        <div className="mx-auto max-w-3xl text-center">
          <p data-reveal className="reveal text-[11px] uppercase tracking-wide2 text-orange">What success looks like</p>
          <h2 data-reveal className="reveal mt-8 font-serif text-3xl font-light leading-[1.15] text-balance text-bone-50 md:text-5xl">You arrive here and assume this company sits at the centre of the Bitcoin ecosystem.</h2>
          <p data-reveal className="reveal mt-8 text-lg font-light leading-relaxed text-bone-300">Only later do you realise executive search is one capability — not the identity. Finite is an intelligence layer first: it understands the ecosystem deeply enough to place the right person, advise on the right structure, and read the talent market before anyone else can.</p>
          <p data-reveal className="reveal mt-6 font-serif text-xl font-light italic text-bone-200">We position alongside the companies building Bitcoin — not the firms recruiting for it.</p>
        </div>
      </div>
    </section>
  );
}

function TreasuryAdvisory() {
  return (
    <section id="treasury" className="border-t hairline">
      <div className="mx-auto max-w-editorial px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
          <div data-reveal className="reveal">
            <SectionLabel index="C" title="Treasury Advisory" />
            <h2 className="mt-8 font-serif text-3xl font-light leading-tight text-balance text-bone-50 md:text-4xl">For the leaders putting Bitcoin on the balance sheet.</h2>
            <p className="mt-6 max-w-lg text-[15px] font-light leading-relaxed text-bone-300">A selective engagement for founders, operators and treasury leaders building Bitcoin-native organisations. We help design the team and the structure behind a treasury-first strategy — from the first capital-markets hire to the custody, risk and reporting lines that institutional capital expects.</p>
          </div>
          <ul className="reveal flex flex-col justify-center gap-5" data-reveal>
            {['Org design for treasury-first companies', 'Hiring strategy for capital-markets & custody', 'Compensation architecture, benchmarked to the cohort', 'Building Bitcoin-native teams that institutions trust'].map((item) => (
              <li key={item} className="flex items-start gap-4 border-b hairline pb-5 last:border-0">
                <span className="mt-1 font-serif text-sm text-orange">&#8212;</span>
                <span className="text-[15px] font-light text-bone-100">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Insights() {
  return (
    <section id="insights" className="border-t hairline bg-ink-900/30">
      <div className="mx-auto max-w-editorial px-6 py-24 md:px-10 md:py-32">
        <div className="flex items-end justify-between gap-6">
          <SectionLabel index="D" title="Intelligence, in the open" />
          <a href="#contact" className="hidden whitespace-nowrap text-[13px] font-light tracking-wide text-bone-300 underline-offset-4 hover:text-bone-50 hover:underline sm:inline">Request the full library &rarr;</a>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border hairline bg-bone-200/10 md:grid-cols-3">
          {INSIGHTS.map((item, i) => (
            <article key={item.title} data-reveal className="reveal group flex flex-col bg-ink-950 p-8 transition-colors hover:bg-ink-900 md:p-9" style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="text-[11px] uppercase tracking-wide2 text-orange">{item.tag}</span>
              <h3 className="mt-6 font-serif text-2xl font-light leading-snug text-bone-50">{item.title}</h3>
              <p className="mt-4 flex-1 text-sm font-light leading-relaxed text-bone-400">{item.blurb}</p>
              <div className="mt-8 flex items-center justify-between border-t hairline pt-5">
                <span className="text-[12px] uppercase tracking-wide2 text-bone-300">{item.meta}</span>
                <span className="text-orange transition-transform group-hover:translate-x-0.5">&rarr;</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden border-t hairline">
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-60">
        <NetworkMotif density={0.85} intensity={0.85} />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-ink-950 via-ink-950/85 to-ink-950" />
      <div className="mx-auto max-w-editorial px-6 py-28 md:px-10 md:py-40">
        <div className="max-w-3xl">
          <SectionLabel index="E" title="Contact" />
          <h2 data-reveal className="reveal mt-8 font-serif text-4xl font-light leading-[1.08] text-balance text-bone-50 md:text-6xl">Speak with Finite.</h2>
          <p data-reveal className="reveal mt-6 max-w-xl text-lg font-light leading-relaxed text-bone-300">Engagements are selective. Tell us what you&rsquo;re building, and we&rsquo;ll tell you whether we&rsquo;re the right layer for it.</p>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a href="mailto:hello@finite.xyz" className="group inline-flex items-center gap-2 rounded-full bg-orange px-7 py-3 text-sm font-medium text-ink-950 transition-all hover:bg-orange-soft">hello@finite.xyz <span className="transition-transform group-hover:translate-x-0.5">&rarr;</span></a>
            <a href="#home" className="text-sm font-light tracking-wide text-bone-300 underline-offset-4 hover:text-bone-50 hover:underline">Back to top</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t hairline bg-ink-950">
      <div className="mx-auto max-w-editorial px-6 py-14 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <NetworkMark className="h-6 w-6" />
              <span className="font-sans text-sm font-medium tracking-brand text-bone-50">FINITE</span>
            </div>
            <p className="mt-5 text-sm font-light leading-relaxed text-bone-400">The talent &amp; intelligence layer for the Bitcoin economy. Talent, intelligence and advisory for the organisations building Bitcoin itself.</p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <p className="text-[11px] uppercase tracking-wide2 text-bone-400">Layer</p>
              <ul className="mt-4 space-y-3 text-sm font-light text-bone-200">
                <li><a href="#services" className="hover:text-orange">Talent</a></li>
                <li><a href="#services" className="hover:text-orange">Intelligence</a></li>
                <li><a href="#treasury" className="hover:text-orange">Advisory</a></li>
                <li><a href="#insights" className="hover:text-orange">Insights</a></li>
              </ul>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wide2 text-bone-400">Firm</p>
              <ul className="mt-4 space-y-3 text-sm font-light text-bone-200">
                <li><a href="#about" className="hover:text-orange">About</a></li>
                <li><a href="#sectors" className="hover:text-orange">Sectors</a></li>
                <li><a href="#contact" className="hover:text-orange">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t hairline pt-8 text-[12px] font-light text-bone-400 sm:flex-row sm:items-center">
          <span>&copy; {new Date().getFullYear()} Finite. Bitcoin is finite. The talent building it is not.</span>
          <span className="tracking-wide2">BUILT FOR THE BITCOIN ECONOMY</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useReveal();
  return (
    <div className="relative min-h-screen bg-ink-950">
      <Nav />
      <main>
        <Hero />
        <PositioningStrip />
        <Pillars />
        <Divider />
        <Sectors />
        <SuccessMoment />
        <TreasuryAdvisory />
        <Divider />
        <Insights />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
