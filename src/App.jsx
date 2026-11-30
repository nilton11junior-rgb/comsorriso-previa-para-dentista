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

import { Logo, HeroImage, NightScene, MiniMap, Icon, useSantosTime } from './components/Art';
import heroImg from './assets/hero-dente.webp';
import { CLINIC, NAV, SERVICES, MARQUEE, REVIEWS, STEPS } from './data';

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

function CallButton({ children = `Ligar ${CLINIC.phone}`, variant = 'solid', magnet = true }) {
  const btn = (
    <a className={`btn btn--${variant}`} href={CLINIC.phoneHref}>
      <Phone size={18} />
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
        <a href="#inicio" aria-label="Comsorriso, início">
          <Logo />
        </a>
        <nav className={`nav${open ? ' nav--open' : ''}`} aria-label="Principal">
          {NAV.map(n => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
          <a className="nav__call" href={CLINIC.phoneHref}>
            <Phone size={16} /> {CLINIC.phone}
          </a>
        </nav>
        <div className="header__actions">
          <span className="open-pill">
            <span className="live-dot" aria-hidden="true" /> Aberto 24h
          </span>
          <a className="btn btn--solid btn--sm" href={CLINIC.phoneHref}>
            <Phone size={16} /> Ligar agora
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
        <Waves lineColor="#7FC3EA" backgroundColor="transparent" spacing={14} amplitude={22} speed={0.6} opacity={0.55} mouseRadius={140} fade={0.6} />
      </div>
      <div className="hero__inner">
        <div className="hero__copy">
          <span className="eyebrow-pill">
            <ShinyText text="Urgência odontológica na Ponta da Praia, Santos" color="#2B5E9E" shineColor="#BFE6FB" speed={3} delay={1.2} />
          </span>
          <h1 className="hero__title">
            <SplitText text="Dor de dente não marca hora." tag="span" className="hero__l1" textAlign="left" splitType="words" delay={70} duration={1.1} effect="blur" trigger="load" />
            <SplitText text="Nós também não." tag="span" className="hero__l2" textAlign="left" splitType="words" delay={90} duration={1.1} effect="blur" trigger="load" />
          </h1>
          <p className="hero__lead">
            Dentistas 24 horas, todos os dias, na R. República do Peru. Da urgência de madrugada ao tratamento completo, com atendimento humano e sem pressa.
          </p>
          <div className="hero__ctas">
            <CallButton />
            <a className="btn btn--ghost" href={CLINIC.mapsHref} target="_blank" rel="noreferrer">
              <Navigation size={18} /> Como chegar
            </a>
          </div>
          <a className="proof" href={CLINIC.reviewsHref} target="_blank" rel="noreferrer">
            <span className="proof__score">
              <CountUp to={CLINIC.rating} from={3} decimals={1} decimalMark="," duration={1.6} />
            </span>
            <span className="proof__meta">
              <Stars />
              <span>
                <CountUp to={CLINIC.reviews} from={300} duration={1.8} /> avaliações no Google
              </span>
            </span>
          </a>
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
          <h2>Do alívio imediato ao sorriso completo</h2>
          <p>Uma só clínica para a urgência e para o cuidado de sempre. Se não tiver certeza do que precisa, ligue: a equipe ajuda a entender.</p>
        </div>
        <FadeContent className="svc-grid" stagger={0.08} duration={0.8} blur>
          <SpotlightCard theme="dark" className="svc svc--hero" spotlightColor="#5FB8E8" intensity={0.25} style={{ '--spotlight-card-surface': '#0E1A4A' }}>
            <span className="svc__icon svc__icon--light">
              <Icon name={first.icon} />
            </span>
            <h3>{first.title}</h3>
            <p>{first.text}</p>
            <div className="svc__now">
              <span className="live-dot" aria-hidden="true" /> Atendendo agora
            </div>
            <a className="btn btn--mint" href={CLINIC.phoneHref}>
              <Phone size={18} /> {CLINIC.phone}
            </a>
          </SpotlightCard>
          {rest.map(s => (
            <SpotlightCard key={s.id} theme="light" className="svc" spotlightColor="#2B8CC4" intensity={0.35}>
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
          <h2>Numa urgência, são três passos</h2>
          <p>Não precisa marcar horário. Se estiver com dor agora, este é o caminho.</p>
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
  const traits = [
    { t: 'Atendimento humano', d: 'Cuidado e paciência, inclusive no plantão de madrugada.' },
    { t: 'Estrutura e limpeza', d: 'Consultórios equipados, ambiente limpo e recepção gentil.' },
    { t: 'Rápido e justo', d: 'Atendimento ágil e preços claros, explicados antes de começar.' }
  ];
  return (
    <section className="band clinic" id="clinica">
      <div className="wrap clinic__grid">
        <FadeContent className="clinic__art" duration={1.1} blur>
          <NightScene />
          <div className="clinic__badge">
            <strong>24h</strong>
            <span>
              portas abertas,
              <br />7 dias por semana
            </span>
          </div>
        </FadeContent>
        <div className="clinic__copy">
          <h2>A clínica da Ponta da Praia que não apaga a luz</h2>
          <p className="clinic__lead">
            A Comsorriso fica a poucas quadras da orla, na R. República do Peru, 56. Enquanto a cidade dorme, tem sempre um dentista de plantão para receber você, e de dia a mesma equipe cuida dos seus tratamentos.
          </p>
          <ul className="traits">
            {traits.map(x => (
              <li key={x.t}>
                <span className="traits__mark" aria-hidden="true" />
                <div>
                  <strong>{x.t}</strong>
                  <span>{x.d}</span>
                </div>
              </li>
            ))}
          </ul>
          <p className="fine">O que nossos pacientes mais destacam nas avaliações do Google.</p>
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
  return (
    <section className="band reviews" id="avaliacoes">
      <div className="wrap reviews__grid">
        <div className="reviews__copy">
          <h2>O que dizem os pacientes</h2>
          <div className="score">
            <span className="score__n">4,8</span>
            <div>
              <Stars size={20} />
              <p>
                Média de <strong>{CLINIC.reviews} avaliações</strong> no Google
              </p>
            </div>
          </div>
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
  const { label } = useSantosTime();
  return (
    <section className="band cta-wrap">
      <div className="cta">
        <div className="cta__waves" aria-hidden="true">
          <Waves lineColor="#2B8CC4" spacing={16} amplitude={18} speed={0.5} opacity={0.6} mouseInteraction={false} />
        </div>
        <div className="cta__text">
          <p className="cta__time">
            <span className="live-dot" aria-hidden="true" /> São {label} em Santos e estamos abertos
          </p>
          <h2>Está com dor agora? Pode vir.</h2>
          <p>Ligue antes, se puder, para já deixarmos tudo pronto para receber você.</p>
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
    { icon: <Clock size={20} />, t: 'Horário', d: 'Aberto 24 horas, todos os dias, inclusive feriados' },
    { icon: <Phone size={20} />, t: 'Telefone', d: CLINIC.phone, href: CLINIC.phoneHref },
    { icon: <Globe size={20} />, t: 'Site', d: CLINIC.site, href: `https://${CLINIC.site}` }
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
        <p className="footer__copy">© {new Date().getFullYear()} Comsorriso Dentistas 24h · Ponta da Praia</p>
      </div>
    </footer>
  );
}

function MobileCallBar() {
  return (
    <a className="callbar" href={CLINIC.phoneHref}>
      <span className="live-dot" aria-hidden="true" />
      <span>
        Aberto agora · <strong>Ligar {CLINIC.phone}</strong>
      </span>
      <Phone size={18} />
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
