// Primitivas "pintadas" da landing fauvista. Tudo é SVG feito em código:
// nenhuma imagem gerada. Os filtros dão bordas irregulares e fibras de pincel
// às formas, pra parecer guache/aquarela e não vetor liso.

/** Filtros SVG usados pelas pinceladas. Renderizar uma vez no topo da página. */
export function FauveDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }} focusable="false">
      <defs>
        {/* Borda irregular, como tinta que escorreu do pincel */}
        <filter id="fv-rough" x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="22" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        {/* Borda irregular + fibras do pincel (faixas finas de transparência).
            Região em unidades do desenho: o traço grosso passa da caixa da linha. */}
        <filter id="fv-brush" filterUnits="userSpaceOnUse" x="-60" y="-80" width="520" height="280">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="3" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="14" xChannelSelector="R" yChannelSelector="G" result="shape" />
          <feTurbulence type="fractalNoise" baseFrequency="0.01 0.35" numOctaves="2" seed="11" result="fibers" />
          <feColorMatrix in="fibers" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.55" result="fiberAlpha" />
          <feComposite in="shape" in2="fiberAlpha" operator="in" />
        </filter>
        {/* Mesmo efeito para as faixas largas entre seções (desenho de 1440 x 160) */}
        <filter id="fv-brush-band" filterUnits="userSpaceOnUse" x="-40" y="-40" width="1520" height="240">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="5" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="12" xChannelSelector="R" yChannelSelector="G" result="shape" />
          <feTurbulence type="fractalNoise" baseFrequency="0.004 0.3" numOctaves="2" seed="9" result="fibers" />
          <feColorMatrix in="fibers" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.5" result="fiberAlpha" />
          <feComposite in="shape" in2="fiberAlpha" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}

/**
 * Pincelada solta: um traço largo com fibras. `d` é o caminho do traço no
 * viewBox 0 0 400 120; `color` a tinta; `width` a largura do pincel.
 */
export function BrushStroke({ d = 'M10 70 C 90 20, 200 110, 390 45', color = 'var(--fv-rosa)', width = 34, className = '', style, opacity = 0.9 }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 120" preserveAspectRatio="none" className={className} style={{ overflow: 'visible', ...style }}>
      <g filter="url(#fv-brush)">
        <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" opacity={opacity} />
        <path d={d} fill="none" stroke={color} strokeWidth={width * 0.45} strokeLinecap="round" opacity={opacity * 0.6} transform="translate(6 -7)" />
      </g>
    </svg>
  );
}

/** Mancha de tinta (blob) com borda irregular. */
export function PaintBlob({ color = 'var(--fv-ciano)', className = '', style, opacity = 0.85, variant = 0 }) {
  const shapes = [
    'M200 30 C 290 20, 380 80, 360 160 C 345 230, 250 280, 170 260 C 80 240, 20 180, 40 110 C 55 60, 120 35, 200 30 Z',
    'M190 25 C 300 40, 370 120, 330 200 C 300 260, 190 285, 110 240 C 40 200, 15 120, 70 70 C 105 40, 150 22, 190 25 Z',
  ];
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" className={className} style={{ overflow: 'visible', ...style }}>
      <path d={shapes[variant % shapes.length]} fill={color} opacity={opacity} filter="url(#fv-rough)" />
    </svg>
  );
}

/**
 * Transição entre seções: três faixas onduladas de cor (rosa, ouro, ciano)
 * pintadas por cima da emenda. Fica sobreposta ao fim da seção de cima, que
 * aparece por trás da onda; `to` é a cor do topo da seção de baixo.
 */
export function PaintBand({ to = 'var(--fv-rosa-claro)', flip = false }) {
  return (
    <div aria-hidden="true" className="pointer-events-none relative z-10 -mt-16 h-20 w-full sm:-mt-24 sm:h-28">
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        style={{ overflow: 'visible', ...(flip ? { transform: 'scaleX(-1)' } : {}) }}
      >
        <path d="M0 80 C 180 40, 400 115, 640 70 C 900 20, 1180 110, 1440 40 V161 H0 Z" fill={to} />
        <path d="M0 78 C 200 40, 380 112, 640 72 C 900 28, 1150 118, 1440 46" fill="none" stroke="var(--fv-rosa)" strokeWidth="22" strokeLinecap="round" filter="url(#fv-brush-band)" />
        <path d="M0 102 C 260 60, 470 132, 720 96 C 980 60, 1210 130, 1440 82" fill="none" stroke="var(--fv-limao)" strokeWidth="14" strokeLinecap="round" filter="url(#fv-brush-band)" />
        <path d="M0 124 C 300 96, 560 150, 820 120 C 1060 92, 1260 140, 1440 112" fill="none" stroke="var(--fv-ciano)" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
      </svg>
    </div>
  );
}

const STAR = 'M12 0 C 13 8, 16 11, 24 12 C 16 13, 13 16, 12 24 C 11 16, 8 13, 0 12 C 8 11, 11 8, 12 0 Z';

/** Estrela de quatro pontas, como as do moodboard. */
export function Star({ size = 18, color = 'var(--fv-limao)', className = '', style }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} className={className} style={style}>
      <path d={STAR} fill={color} />
    </svg>
  );
}

/** Campo de estrelas cintilando, posicionado em % dentro do pai (relative). */
export function Sparkles({ stars }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      {stars.map(([x, y, size, color, delay], i) => (
        <span key={i} className="absolute" style={{ left: `${x}%`, top: `${y}%` }}>
          <Star
            size={size}
            color={color}
            className="fv-twinkle"
            style={{ '--fv-delay': `${delay}s`, '--fv-dur': `${2.6 + (i % 4) * 0.7}s` }}
          />
        </span>
      ))}
    </div>
  );
}

/** Explosão de luz: raios finos coloridos saindo de um centro. */
const SUN_RAYS = ['var(--fv-limao)', 'var(--fv-rosa)', 'var(--fv-ciano)', 'var(--fv-ouro)'];

export function SunBurst({ className = '', rays = 36, colors = SUN_RAYS }) {
  return (
    <svg aria-hidden="true" viewBox="-200 -200 400 400" className={className}>
      {Array.from({ length: rays }, (_, i) => {
        const a = (i / rays) * Math.PI * 2;
        const long = i % 3 === 0 ? 195 : i % 3 === 1 ? 150 : 120;
        return (
          <line
            key={i}
            x1={Math.cos(a) * 40}
            y1={Math.sin(a) * 40}
            x2={Math.cos(a) * long}
            y2={Math.sin(a) * long}
            stroke={colors[i % colors.length]}
            strokeWidth={i % 3 === 0 ? 2.2 : 1.1}
            strokeLinecap="round"
            opacity={0.9}
          />
        );
      })}
    </svg>
  );
}
