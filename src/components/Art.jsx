import { useEffect, useState } from 'react';

export const TOOTH_PATH =
  'M100 22C72 6 30 10 22 52c-6 34 8 58 16 88 8 30 10 64 24 70 16 5 20-38 38-48 18 10 22 53 38 48 14-6 16-40 24-70 8-30 22-54 16-88C170 10 128 6 100 22Z';

export function Logo({ light = false }) {
  return (
    <span className={`logo${light ? ' logo--light' : ''}`}>
      <span className="wordmark" aria-label="comsorriso">
        <span className="wordmark__com">com</span>
        <span className="wordmark__sorriso">sorriso</span>
      </span>
      <small>Dentistas 24h</small>
    </span>
  );
}

/** Imagem principal do topo (gerada a partir do prompt), com o horário real por cima. */
export function HeroImage({ src }) {
  const { label } = useSantosTime();
  return (
    <figure className="hero-img" aria-label={`Agora são ${label} em Santos e a clínica está aberta`}>
      <img src={src} alt="Dente branco em 3D com um anel de relógio de 24 horas, sobre formas em azul" width="1100" height="1100" fetchPriority="high" />
      <figcaption className="dial__chip">
        <span className="live-dot" aria-hidden="true" />
        Agora, {label} em Santos: <strong>aberto</strong>
      </figcaption>
    </figure>
  );
}

/** Hora atual em Santos (America/Sao_Paulo), atualizada a cada 20s. */
export function useSantosTime() {
  const read = () => {
    const parts = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(new Date());
    const h = Number(parts.find(p => p.type === 'hour')?.value ?? 0);
    const m = Number(parts.find(p => p.type === 'minute')?.value ?? 0);
    return { h, m, label: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}` };
  };
  const [t, setT] = useState(read);
  useEffect(() => {
    const id = setInterval(() => setT(read()), 20000);
    return () => clearInterval(id);
  }, []);
  return t;
}

/** O desenho principal: um dente brilhante dentro de um mostrador de 24 horas. */
export function ToothDial() {
  const { h, m, label } = useSantosTime();
  const C = 260;
  const R = 222;
  const angle = ((h + m / 60) / 24) * 360 - 90;
  const rad = (angle * Math.PI) / 180;
  const dot = { x: C + R * Math.cos(rad), y: C + R * Math.sin(rad) };
  const ticks = Array.from({ length: 96 }, (_, i) => i);
  const hours = [0, 6, 12, 18];

  return (
    <figure className="dial" aria-label={`Relógio de 24 horas: agora são ${label} em Santos e a clínica está aberta`}>
      <svg viewBox="0 0 520 520" className="dial__svg">
        <defs>
          <radialGradient id="dialBg" cx="50%" cy="42%" r="60%">
            <stop offset="0" stopColor="#E8F1FB" />
            <stop offset="0.7" stopColor="#D6E7F7" />
            <stop offset="1" stopColor="#BCD7F0" />
          </radialGradient>
          <linearGradient id="toothBody" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="0.55" stopColor="#F4F8FC" />
            <stop offset="1" stopColor="#C9DAEE" />
          </linearGradient>
          <radialGradient id="toothShine" cx="32%" cy="22%" r="45%">
            <stop offset="0" stopColor="#fff" stopOpacity="1" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="arc" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2B8CC4" />
            <stop offset="1" stopColor="#0E1A4A" />
          </linearGradient>
          <filter id="soft" x="-50%" y="-300%" width="200%" height="700%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id="glow" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <circle cx={C} cy={C} r="196" fill="url(#dialBg)" />
        {/* anel 24h: aberto o dia inteiro */}
        <circle cx={C} cy={C} r={R} fill="none" stroke="url(#arc)" strokeWidth="5" opacity="0.9" />
        {ticks.map(i => {
          const a = (i / 96) * Math.PI * 2 - Math.PI / 2;
          const big = i % 4 === 0;
          const r1 = R - 14;
          const r2 = R - (big ? 30 : 20);
          return (
            <line
              key={i}
              x1={C + r1 * Math.cos(a)}
              y1={C + r1 * Math.sin(a)}
              x2={C + r2 * Math.cos(a)}
              y2={C + r2 * Math.sin(a)}
              stroke="#0E1A4A"
              strokeOpacity={big ? 0.55 : 0.18}
              strokeWidth={big ? 2 : 1.2}
              strokeLinecap="round"
            />
          );
        })}
        {hours.map(hr => {
          const a = (hr / 24) * Math.PI * 2 - Math.PI / 2;
          const r = R + 22;
          return (
            <text key={hr} x={C + r * Math.cos(a)} y={C + r * Math.sin(a)} className="dial__hour" textAnchor="middle" dominantBaseline="central">
              {String(hr).padStart(2, '0')}h
            </text>
          );
        })}

        {/* órbita inclinada */}
        <g className="dial__orbit">
          <ellipse cx={C} cy={C + 6} rx="168" ry="46" fill="none" stroke="#5FB8E8" strokeWidth="3" opacity="0.85" transform={`rotate(-14 ${C} ${C})`} filter="url(#glow)" />
        </g>

        {/* sombra e dente */}
        <ellipse cx={C} cy="354" rx="84" ry="11" fill="#0E1A4A" opacity="0.22" filter="url(#soft)" />
        <g transform="translate(160 128)">
          <g className="dial__tooth">
          <path d={TOOTH_PATH} fill="url(#toothBody)" />
          <path d={TOOTH_PATH} fill="url(#toothShine)" />
          <path d="M48 46c10-18 30-24 46-18" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity="0.95" />
          <path d={TOOTH_PATH} fill="none" stroke="#A9C6E6" strokeWidth="2" opacity="0.7" />
          </g>
        </g>
        {/* frente da órbita passa na frente do dente */}
        <g className="dial__orbit">
          <path
            d={`M ${C - 168} ${C + 6} A 168 46 0 0 0 ${C + 168} ${C + 6}`}
            fill="none"
            stroke="#9ED8F7"
            strokeWidth="3.5"
            transform={`rotate(-14 ${C} ${C})`}
            filter="url(#glow)"
          />
        </g>

        {/* brilhos */}
        {[
          [372, 150, 1],
          [140, 196, 0.7],
          [380, 330, 0.55]
        ].map(([x, y, s], i) => (
          <path
            key={i}
            className="dial__spark"
            style={{ animationDelay: `${i * 0.9}s` }}
            d="M0-14C2-4 4-2 14 0 4 2 2 4 0 14-2 4-4 2-14 0-4-2-2-4 0-14Z"
            transform={`translate(${x} ${y}) scale(${s})`}
            fill="#fff"
          />
        ))}

        {/* ponteiro da hora atual */}
        <circle cx={dot.x} cy={dot.y} r="16" fill="#34D399" opacity="0.25" className="dial__pulse" />
        <circle cx={dot.x} cy={dot.y} r="8" fill="#34D399" stroke="#fff" strokeWidth="3" />
      </svg>
      <figcaption className="dial__chip">
        <span className="live-dot" aria-hidden="true" />
        Agora, {label} em Santos: <strong>aberto</strong>
      </figcaption>
    </figure>
  );
}

/** Cena noturna da Ponta da Praia: o canal do porto, um navio e a clínica acesa. */
export function NightScene() {
  const stars = [
    [40, 40], [120, 70], [210, 30], [300, 90], [420, 44], [520, 76], [600, 28], [80, 130], [260, 140], [470, 120]
  ];
  return (
    <svg viewBox="0 0 640 480" className="scene" role="img" aria-label="Ilustração: a clínica iluminada à noite em frente ao mar da Ponta da Praia">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#081236" />
          <stop offset="0.75" stopColor="#1B2F72" />
          <stop offset="1" stopColor="#2B5FA8" />
        </linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0D2253" />
          <stop offset="1" stopColor="#060F2E" />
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
      <circle cx="532" cy="88" r="28" fill="#0E1A4A" opacity="0.18" />

      {/* serra ao fundo */}
      <path d="M0 270 C90 220 160 250 230 228 C300 206 360 240 430 222 C510 200 580 236 640 226 V300 H0Z" fill="#0A1A47" />
      {/* navio entrando no canal */}
      <g className="scene__ship">
        <path d="M60 296 h170 l-18 22 h-140Z" fill="#060F2E" />
        <rect x="84" y="270" width="26" height="26" fill="#2B5FA8" />
        <rect x="112" y="276" width="26" height="20" fill="#7FC3EA" />
        <rect x="140" y="272" width="26" height="24" fill="#1E3F86" />
        <rect x="168" y="266" width="34" height="30" fill="#EEF4FC" />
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
          stroke="#7FC3EA"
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
        <rect x="300" y="150" width="200" height="190" rx="6" fill="#EEF4FC" />
        <rect x="300" y="150" width="200" height="22" rx="6" fill="#D6E7F7" />
        <rect x="290" y="336" width="220" height="12" rx="3" fill="#BCD7F0" />
        {[0, 1, 2].map(r =>
          [0, 1, 2, 3].map(c => (
            <rect key={`${r}${c}`} x={318 + c * 44} y={186 + r * 44} width="30" height="30" rx="3" fill="url(#window)" className="scene__win" style={{ animationDelay: `${(r * 4 + c) * 0.25}s` }} />
          ))
        )}
        <rect x="380" y="290" width="40" height="46" rx="3" fill="#0E1A4A" />
        <rect x="384" y="294" width="32" height="40" rx="2" fill="url(#window)" opacity="0.9" />
        {/* letreiro 24h */}
        <rect x="430" y="118" width="80" height="40" rx="20" fill="#0E1A4A" />
        <text x="474" y="146" textAnchor="middle" className="scene__sign">24h</text>
        <circle cx="446" cy="138" r="5" fill="#34D399" className="scene__signdot" />
      </g>
      {/* calçadão */}
      <rect y="348" width="640" height="10" fill="#060F2E" opacity="0.6" />
    </svg>
  );
}

export function MiniMap() {
  return (
    <svg viewBox="0 0 480 360" className="minimap" role="img" aria-label="Mapa ilustrativo: a clínica fica perto da orla da Ponta da Praia">
      <rect width="480" height="360" fill="#E8F1FB" />
      <path d="M0 300 C120 280 220 310 320 270 C390 242 440 250 480 230 V360 H0Z" fill="#A9D6F2" />
      <path d="M0 318 C120 298 220 328 320 288 C390 260 440 268 480 248" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
      <g stroke="#fff" strokeWidth="14" strokeLinecap="round">
        <path d="M40 40 L60 270" />
        <path d="M160 20 L170 280" />
        <path d="M290 20 L300 250" />
        <path d="M410 30 L420 220" />
        <path d="M20 90 L460 70" />
        <path d="M20 190 L460 160" />
      </g>
      <text x="24" y="344" className="minimap__label">Orla · Ponta da Praia</text>
      <g transform="translate(232 128)">
        <circle r="34" fill="#34D399" opacity="0.22" className="dial__pulse" />
        <path d="M0 18 C-16 -2 -22 -10 -22 -22 a22 22 0 1 1 44 0 c0 12 -6 20 -22 40Z" fill="#0E1A4A" transform="translate(0 -14)" />
        <circle cy="-36" r="8" fill="#fff" />
      </g>
      <rect x="140" y="52" width="190" height="34" rx="17" fill="#fff" />
      <text x="235" y="74" textAnchor="middle" className="minimap__name">R. República do Peru, 56</text>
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
