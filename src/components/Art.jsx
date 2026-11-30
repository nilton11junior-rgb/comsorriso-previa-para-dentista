import { CLINIC } from '../data';
import logoImg from '../assets/logo.png';

export const TOOTH_PATH =
  'M100 22C72 6 30 10 22 52c-6 34 8 58 16 88 8 30 10 64 24 70 16 5 20-38 38-48 18 10 22 53 38 48 14-6 16-40 24-70 8-30 22-54 16-88C170 10 128 6 100 22Z';

export function Logo({ light = false }) {
  return (
    <span className={`logo${light ? ' logo--light' : ''}`}>
      <img src={logoImg} alt={CLINIC.name} width="480" height="282" />
    </span>
  );
}

/** Imagem principal do topo. */
export function HeroImage({ src }) {
  return (
    <figure className="hero-img">
      <img src={src} alt="Dente branco em 3D sobre formas em turquesa" width="1100" height="1100" fetchPriority="high" />
    </figure>
  );
}

/** Cena noturna: a clínica acesa em frente ao mar. */
export function NightScene() {
  const stars = [
    [40, 40], [120, 70], [210, 30], [300, 90], [420, 44], [520, 76], [600, 28], [80, 130], [260, 140], [470, 120]
  ];
  return (
    <svg viewBox="0 0 640 480" className="scene" role="img" aria-label="Ilustração: fachada de uma clínica iluminada em frente ao mar">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#071C20" />
          <stop offset="0.75" stopColor="#17414A" />
          <stop offset="1" stopColor="#1F6F7A" />
        </linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0C3138" />
          <stop offset="1" stopColor="#05181B" />
        </linearGradient>
        <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#F4FFF9" stopOpacity="0.5" />
          <stop offset="1" stopColor="#F4FFF9" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="window" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF6D8" />
          <stop offset="1" stopColor="#F7D58A" />
        </linearGradient>
      </defs>
      <rect width="640" height="480" fill="url(#sky)" />
      {stars.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 ? 1.4 : 2.2} fill="#E9FFF7" className="scene__star" style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
      <circle cx="520" cy="96" r="90" fill="url(#moonGlow)" />
      <circle cx="520" cy="96" r="30" fill="#F4FFF9" />
      <circle cx="532" cy="88" r="28" fill="#0E2A30" opacity="0.18" />

      {/* serra ao fundo */}
      <path d="M0 270 C90 220 160 250 230 228 C300 206 360 240 430 222 C510 200 580 236 640 226 V300 H0Z" fill="#0A2A30" />
      {/* navio entrando no canal */}
      <g className="scene__ship">
        <path d="M60 296 h170 l-18 22 h-140Z" fill="#05181B" />
        <rect x="84" y="270" width="26" height="26" fill="#1F6F7A" />
        <rect x="112" y="276" width="26" height="20" fill="#8EE3EA" />
        <rect x="140" y="272" width="26" height="24" fill="#1A5560" />
        <rect x="168" y="266" width="34" height="30" fill="#EAF7F8" />
        <rect x="176" y="272" width="6" height="5" fill="#F7D58A" />
        <rect x="188" y="272" width="6" height="5" fill="#F7D58A" />
        <circle cx="74" cy="292" r="2.5" fill="#FF7A6B" />
      </g>
      {/* mar */}
      <rect y="300" width="640" height="180" fill="url(#sea)" />
      {[320, 350, 384, 420].map((y, i) => (
        <path
          key={y}
          d={`M0 ${y} q40 -8 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0`}
          fill="none"
          stroke="#8EE3EA"
          strokeOpacity={0.35 - i * 0.06}
          strokeWidth="2"
          className="scene__wave"
          style={{ animationDelay: `${i * 0.6}s` }}
        />
      ))}
      {/* reflexo da lua */}
      <path d="M500 312h40M490 334h60M506 358h28" stroke="#F4FFF9" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" />

      {/* prédio da clínica */}
      <g>
        <rect x="300" y="150" width="200" height="190" rx="6" fill="#EAF7F8" />
        <rect x="300" y="150" width="200" height="22" rx="6" fill="#D3EEF1" />
        <rect x="290" y="336" width="220" height="12" rx="3" fill="#B5E2E7" />
        {[0, 1, 2].map(r =>
          [0, 1, 2, 3].map(c => (
            <rect key={`${r}${c}`} x={318 + c * 44} y={186 + r * 44} width="30" height="30" rx="3" fill="url(#window)" className="scene__win" style={{ animationDelay: `${(r * 4 + c) * 0.25}s` }} />
          ))
        )}
        <rect x="380" y="290" width="40" height="46" rx="3" fill="#0E2A30" />
        <rect x="384" y="294" width="32" height="40" rx="2" fill="url(#window)" opacity="0.9" />
        {/* letreiro com dente */}
        <rect x="430" y="118" width="80" height="40" rx="20" fill="#0E2A30" />
        <path d={TOOTH_PATH} transform="translate(456 124) scale(.12)" fill="none" stroke="#9BE8EE" strokeWidth="14" strokeLinejoin="round" />
      </g>
      {/* calçadão */}
      <rect y="348" width="640" height="10" fill="#05181B" opacity="0.6" />
    </svg>
  );
}

export function MiniMap() {
  return (
    <svg viewBox="0 0 480 360" className="minimap" role="img" aria-label="Mapa ilustrativo da localização da clínica">
      <rect width="480" height="360" fill="#E4F6F8" />
      <path d="M0 300 C120 280 220 310 320 270 C390 242 440 250 480 230 V360 H0Z" fill="#A5E2E8" />
      <path d="M0 318 C120 298 220 328 320 288 C390 260 440 268 480 248" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
      <g stroke="#fff" strokeWidth="14" strokeLinecap="round">
        <path d="M40 40 L60 270" />
        <path d="M160 20 L170 280" />
        <path d="M290 20 L300 250" />
        <path d="M410 30 L420 220" />
        <path d="M20 90 L460 70" />
        <path d="M20 190 L460 160" />
      </g>
      
      <g transform="translate(232 128)">
        <circle r="34" fill="#34D399" opacity="0.22" className="dial__pulse" />
        <path d="M0 18 C-16 -2 -22 -10 -22 -22 a22 22 0 1 1 44 0 c0 12 -6 20 -22 40Z" fill="#0E2A30" transform="translate(0 -14)" />
        <circle cy="-36" r="8" fill="#fff" />
      </g>
      <rect x="140" y="52" width="190" height="34" rx="17" fill="#fff" />
      <text x="235" y="74" textAnchor="middle" className="minimap__name">{CLINIC.street}</text>
    </svg>
  );
}

const ICONS = {
  siren: (
    <>
      <path d="M6 18v-5a6 6 0 0 1 12 0v5" />
      <path d="M4 18h16v3H4z" />
      <path d="M12 2v2M4.2 5.2l1.4 1.4M19.8 5.2l-1.4 1.4" />
    </>
  ),
  tooth: <path d={'M12 3.5c-1.6-.9-4.8-1.2-5.8 1.6-.9 2.4.3 4.2.8 6.3.5 2.2.5 5 1.6 5.6 1.3.6 1.6-2.8 3.4-3.6 1.8.8 2.1 4.2 3.4 3.6 1.1-.6 1.1-3.4 1.6-5.6.5-2.1 1.7-3.9.8-6.3-1-2.8-4.2-2.5-5.8-1.6Z'} transform="translate(0 2)" />,
  root: (
    <>
      <path d="M7 4c2-1 3.5-.5 5 .3C13.5 3.5 15 3 17 4c1.6 1 1.6 3.4.8 5.6L16 14l-1 7-3-4-3 4-1-7-1.8-4.4C5.4 7.4 5.4 5 7 4Z" />
      <path d="M12 9v8" />
    </>
  ),
  extract: (
    <>
      <path d="M8 10c-1-3 .3-6 4-6s5 3 4 6l-1 3H9Z" />
      <path d="M10 13v5M14 13v5" />
      <path d="M5 21l3-3M19 21l-3-3" />
    </>
  ),
  implant: (
    <>
      <path d="M7 3h10c1 2.5 0 5-1.5 6h-7C7 8 6 5.5 7 3Z" />
      <path d="M9 11h6M9.5 14h5M10 17h4M11 20h2" />
    </>
  ),
  crown: (
    <>
      <path d="M4 8l4 3 4-6 4 6 4-3-1.5 9h-13Z" />
      <path d="M6 20h12" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3c.8 4 2 5.2 6 6-4 .8-5.2 2-6 6-.8-4-2-5.2-6-6 4-.8 5.2-2 6-6Z" />
      <path d="M19 15c.3 1.6.8 2.1 2.4 2.4-1.6.3-2.1.8-2.4 2.4-.3-1.6-.8-2.1-2.4-2.4 1.6-.3 2.1-.8 2.4-2.4Z" />
    </>
  )
};

export function Icon({ name, size = 28 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}
