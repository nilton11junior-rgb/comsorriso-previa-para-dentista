import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, MapPin, Clock, Star, Menu, X, Navigation, ArrowUpRight, Globe } from 'lucide-react';

import SplitText from './components/reactbits/SplitText';
import ShinyText from './components/reactbits/ShinyText';
import SpotlightCard from './components/reactbits/SpotlightCard';
import CountUp from './components/reactbits/CountUp';
import Magnet from './components/reactbits/Magnet';
import ScrollVelocity from './components/reactbits/ScrollVelocity';
import FadeContent from './components/reactbits/FadeContent';
import CardSwap, { Card } from './components/reactbits/CardSwap';
import Waves from './components/reactbits/Waves';

import { Logo, HeroImage, NightScene, MiniMap, Icon } from './components/Art';
import heroImg from './assets/hero-dente.webp';
import { CLINIC, CONTACT, NAV, SERVICES, MARQUEE, REVIEWS, STEPS, ABOUT } from './data';

gsap.registerPlugin(ScrollTrigger);

const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function useSmoothScroll() {
  useEffect(() => {
    if (reduced()) return undefined;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    const raf = time => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const onClick = e => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a) return;
      const el = document.querySelector(a.getAttribute('href'));
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -80 });
    };
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);
}

function Stars({ size = 16 }) {
  return (
    <span className="stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map(i => (
        <Star key={i} size={size} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  );
}

const ContactIcon = ({ size }) => (CONTACT.href === CLINIC.mapsHref ? <Navigation size={size} /> : <Phone size={size} />);

function CallButton({ children = CONTACT.cta, variant = 'solid', magnet = true }) {
  const btn = (
    <a className={`btn btn--${variant}`} href={CONTACT.href} {...(CONTACT.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      <ContactIcon size={18} />
      {children}
    </a>
  );
  return magnet ? (
    <Magnet padding={60} magnetStrength={4} wrapperClassName="magnet">
      {btn}
    </Magnet>
  ) : (
    btn
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
      <div className="header__inner">
        <a href="#inicio" aria-label={`${CLINIC.name}, início`}>
          <Logo />
        </a>
        <nav className={`nav${open ? ' nav--open' : ''}`} aria-label="Principal">
          {NAV.map(n => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
          <a className="nav__call" href={CONTACT.href} {...(CONTACT.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
            <ContactIcon size={16} /> {CONTACT.text || CONTACT.cta}
          </a>
        </nav>
        <div className="header__actions">
          <a className="btn btn--solid btn--sm" href={CONTACT.href} {...(CONTACT.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
            <ContactIcon size={16} /> {CONTACT.short}
          </a>
          <button className="menu-btn" aria-expanded={open} aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(o => !o)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero__waves" aria-hidden="true">
        <Waves lineColor="#8EE3EA" backgroundColor="transparent" spacing={14} amplitude={22} speed={0.6} opacity={0.55} mouseRadius={140} fade={0.6} />
      </div>
      <div className="hero__inner">
        <div className="hero__copy">
          <span className="eyebrow-pill">
            <ShinyText text={`Clínica odontológica em ${CLINIC.city}`} color="#1B7C88" shineColor="#BDF0F4" speed={3} delay={1.2} />
          </span>
          <h1 className="hero__title">
            <SplitText text="Um sorriso novo," tag="span" className="hero__l1" textAlign="left" splitType="words" delay={70} duration={1.1} effect="blur" trigger="load" />
            <SplitText text="com resultado natural." tag="span" className="hero__l2" textAlign="left" splitType="words" delay={90} duration={1.1} effect="blur" trigger="load" />
          </h1>
          <p className="hero__lead">
            Facetas em resina e estética dental no Boqueirão, em Praia Grande, com planejamento para o seu rosto e orçamento explicado antes de começar.
          </p>
          <div className="hero__ctas">
            <CallButton />
            {CONTACT.href !== CLINIC.mapsHref && (
              <a className="btn btn--ghost" href={CLINIC.mapsHref} target="_blank" rel="noreferrer">
                <Navigation size={18} /> Como chegar
              </a>
            )}
          </div>
          {CLINIC.rating && CLINIC.reviews && (
          <a className="proof" href={CLINIC.reviewsHref} target="_blank" rel="noreferrer">
            <span className="proof__score">
              <CountUp to={CLINIC.rating} from={CLINIC.rating - 1.8} decimals={1} decimalMark="," duration={1.6} />
            </span>
            <span className="proof__meta">
              <Stars />
              <span>
                <CountUp to={CLINIC.reviews} from={Math.round(CLINIC.reviews * 0.7)} duration={1.8} /> avaliações no Google
              </span>
            </span>
          </a>
          )}
        </div>
        <div className="hero__art">
          <HeroImage src={heroImg} />
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <ScrollVelocity texts={[MARQUEE.join('  ✦  ') + '  ✦  ']} velocity={40} className="marquee__text" numCopies={4} />
    </div>
  );
}

function Services() {
  const [first, ...rest] = SERVICES;
  return (
    <section className="band services" id="tratamentos">
      <div className="wrap">
        <div className="section-head">
          <h2>Estética dental para o sorriso que você quer</h2>
          <p>Facetas, clareamento e restaurações que deixam os dentes mais harmônicos. Se não tiver certeza do que precisa, comece pela avaliação.</p>
        </div>
        <FadeContent className="svc-grid" stagger={0.08} duration={0.8} blur>
          <SpotlightCard theme="dark" className="svc svc--hero" spotlightColor="#4FD0DA" intensity={0.25} style={{ '--spotlight-card-surface': '#0E2A30' }}>
            <span className="svc__icon svc__icon--light">
              <Icon name={first.icon} />
            </span>
            <h3>{first.title}</h3>
            <p>{first.text}</p>
            <a className="btn btn--mint" href={CONTACT.href} {...(CONTACT.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
              <ContactIcon size={18} /> {CONTACT.cta}
            </a>
          </SpotlightCard>
          {rest.map(s => (
            <SpotlightCard key={s.id} theme="light" className="svc" spotlightColor="#12A0B0" intensity={0.35}>
              <span className="svc__icon">
                <Icon name={s.icon} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </SpotlightCard>
          ))}
        </FadeContent>
      </div>
    </section>
  );
}

function Urgent() {
  return (
    <section className="band urgent">
      <div className="wrap urgent__inner">
        <div className="urgent__head">
          <h2>Como funciona o primeiro atendimento</h2>
          <p>Três passos simples, sem complicação, para você começar o seu tratamento.</p>
        </div>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step__n">{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Clinic() {
  return (
    <section className="band clinic" id="clinica">
      <div className="wrap clinic__grid">
        <FadeContent className="clinic__art" duration={1.1} blur>
          <NightScene />
          {CLINIC.rating && (
            <div className="clinic__badge">
              <strong>{String(CLINIC.rating).replace('.', ',')}</strong>
              <span>
                nota no Google,
                <br />
                {CLINIC.reviews} avaliações
              </span>
            </div>
          )}
        </FadeContent>
        <div className="clinic__copy">
          <h2>{ABOUT.title}</h2>
          <p className="clinic__lead">{ABOUT.lead}</p>
          <ul className="traits">
            {ABOUT.traits.map(x => (
              <li key={x.t}>
                <span className="traits__mark" aria-hidden="true" />
                <div>
                  <strong>{x.t}</strong>
                  <span>{x.d}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function useIsNarrow(q = '(max-width: 700px)') {
  const get = () => typeof window !== 'undefined' && window.matchMedia(q).matches;
  const [n, setN] = useState(get);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setN(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [q]);
  return n;
}

function ReviewBody({ r }) {
  return (
    <>
      <span className="review__tag">{r.tag}</span>
      <blockquote>“{r.quote}”</blockquote>
      <footer>
        <Stars size={14} />
        <span>Paciente · avaliação no Google</span>
      </footer>
    </>
  );
}

function Reviews() {
  const narrow = useIsNarrow();
  if (!REVIEWS.length) return null;
  return (
    <section className="band reviews" id="avaliacoes">
      <div className="wrap reviews__grid">
        <div className="reviews__copy">
          <h2>O que dizem os pacientes</h2>
          {CLINIC.rating && (
            <div className="score">
              <span className="score__n">{String(CLINIC.rating).replace('.', ',')}</span>
              <div>
                <Stars size={20} />
                <p>
                  Média de <strong>{CLINIC.reviews} avaliações</strong> no Google
                </p>
              </div>
            </div>
          )}
          <p className="reviews__hint">{narrow ? 'Deslize para o lado para ler mais.' : 'Arraste os cartões ou use as setas do teclado para ler mais.'}</p>
          <a className="link" href={CLINIC.reviewsHref} target="_blank" rel="noreferrer">
            Ver todas no Google <ArrowUpRight size={18} />
          </a>
        </div>
        {narrow ? (
          <div className="review-rail" tabIndex={0} aria-label="Avaliações de pacientes">
            {REVIEWS.map(r => (
              <article key={r.quote} className="review review--rail">
                <ReviewBody r={r} />
              </article>
            ))}
          </div>
        ) : (
        <div className="reviews__stack">
          <CardSwap theme="light" width={500} height={300} cardDistance={46} verticalDistance={54} delay={5200} skewAmount={0} cardRadius={26}>
            {REVIEWS.map(r => (
              <Card key={r.quote} className="review">
                <ReviewBody r={r} />
              </Card>
            ))}
          </CardSwap>
        </div>
        )}
      </div>
    </section>
  );
}

function CtaBand() {
  return (
    <section className="band cta-wrap">
      <div className="cta">
        <div className="cta__waves" aria-hidden="true">
          <Waves lineColor="#12A0B0" spacing={16} amplitude={18} speed={0.5} opacity={0.6} mouseInteraction={false} />
        </div>
        <div className="cta__text">
          <h2>Pronto para cuidar do seu sorriso?</h2>
          <p>Fale com a clínica e conte o que você precisa. A equipe responde com calma e sem compromisso.</p>
        </div>
        <div className="cta__actions">
          <CallButton variant="mint" />
          <a className="btn btn--line" href={CLINIC.mapsHref} target="_blank" rel="noreferrer">
            <MapPin size={18} /> Abrir no mapa
          </a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const rows = [
    { icon: <MapPin size={20} />, t: 'Endereço', d: `${CLINIC.street}\n${CLINIC.district}\nCEP ${CLINIC.zip}` },
    ...(CLINIC.hours ? [{ icon: <Clock size={20} />, t: 'Horário', d: CLINIC.hours }] : []),
    ...(CLINIC.phone || CLINIC.whatsapp ? [{ icon: <Phone size={20} />, t: CLINIC.whatsapp ? 'WhatsApp' : 'Telefone', d: CONTACT.text, href: CONTACT.href }] : []),
    ...(CLINIC.instagram ? [{ icon: <Globe size={20} />, t: 'Instagram', d: `@${CLINIC.instagram}`, href: `https://instagram.com/${CLINIC.instagram}` }] : []),
    ...(CLINIC.site ? [{ icon: <Globe size={20} />, t: 'Site', d: CLINIC.site, href: `https://${CLINIC.site}` }] : [])
  ];
  return (
    <section className="band contact" id="contato">
      <div className="wrap contact__grid">
        <div>
          <h2>Como chegar</h2>
          <dl className="info">
            {rows.map(r => (
              <div key={r.t} className="info__row">
                <span className="info__icon">{r.icon}</span>
                <div>
                  <dt>{r.t}</dt>
                  <dd>
                    {r.href ? (
                      <a href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                        {r.d}
                      </a>
                    ) : (
                      r.d.split('\n').map((l, i) => (
                        <span key={i} className="info__line">
                          {l}
                        </span>
                      ))
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
        <a className="map-card" href={CLINIC.mapsHref} target="_blank" rel="noreferrer" aria-label="Abrir a localização no Google Maps">
          <MiniMap />
          <span className="map-card__cta">
            <Navigation size={16} /> Traçar rota no Google Maps
          </span>
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div>
          <Logo light />
          <p>
            {CLINIC.street}, {CLINIC.district}
          </p>
        </div>
        <nav aria-label="Rodapé">
          {NAV.map(n => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <p className="footer__copy">© {new Date().getFullYear()} {CLINIC.name}</p>
      </div>
    </footer>
  );
}

function MobileCallBar() {
  return (
    <a className="callbar" href={CONTACT.href} {...(CONTACT.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      <span>
        <strong>{CONTACT.cta}</strong>
      </span>
      <ContactIcon size={18} />
    </a>
  );
}

export default function App() {
  useSmoothScroll();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Urgent />
        <Clinic />
        <Reviews />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
