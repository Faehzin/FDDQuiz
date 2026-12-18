import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaYoutube } from 'react-icons/fa6';
import { GODS } from '../../data/gods';
import { godImageMap } from '../../lib/assetImages';
import { CAMPAIGN_PLAYLIST } from '../../data/landing';
import { setChaos, useChaos } from '../../lib/useChaos';
import chaosImg from '../../assets/imagens/fauve/chaos.webp';
import BookRelease from './BookRelease';
import { BrushStroke, PaintBlob, Sparkles, SunBurst } from './Paint';
import { staggerContainer, fadeUp } from '../../lib/motionVariants';

const HERO_STARS = [
  [6, 18, 16, 'var(--fv-limao)', 0],
  [14, 62, 10, 'var(--fv-ciano)', 1.1],
  [28, 12, 12, 'var(--fv-rosa)', 0.6],
  [46, 80, 14, 'var(--fv-limao)', 1.8],
  [58, 10, 9, 'var(--fv-ciano)', 0.3],
  [88, 16, 18, 'var(--fv-limao)', 1.4],
  [94, 58, 11, 'var(--fv-rosa)', 0.9],
  [80, 86, 13, 'var(--fv-ciano)', 2.2],
  [36, 44, 8, 'var(--fv-rosa-claro)', 1.6],
  [68, 52, 9, 'var(--fv-rosa-claro)', 2.6],
];

const FILLS = [
  'linear-gradient(135deg, var(--fv-limao), var(--fv-ouro))',
  'linear-gradient(135deg, var(--fv-rosa), var(--fv-rosa-forte))',
  'linear-gradient(135deg, var(--fv-ciano), #7af4ff)',
];

const SUN_STEPS = [
  'radial-gradient(circle at 38% 34%, #fffbe0 0%, var(--fv-limao) 32%, var(--fv-ouro) 58%, var(--fv-rosa-forte) 100%)',
  'radial-gradient(circle at 38% 34%, #fff3c4 0%, var(--fv-ouro) 34%, #ff9a3d 60%, var(--fv-rosa-forte) 100%)',
  'radial-gradient(circle at 38% 34%, #ffd7a8 0%, #ff9a3d 30%, var(--fv-rosa-forte) 62%, var(--fv-violeta) 100%)',
  'radial-gradient(circle at 38% 34%, #ffb3d9 0%, var(--fv-rosa-forte) 34%, var(--fv-violeta) 68%, #22137a 100%)',
  'radial-gradient(circle at 38% 34%, #c9a8ff 0%, var(--fv-violeta) 36%, #22137a 72%, #0c0530 100%)',
];
const TAPS_TO_CHAOS = SUN_STEPS.length;
const HINTS = ['toque no sol', 'de novo…', 'ele está apagando', 'mais uma vez', 'última chance de parar'];
const CHAOS_RAYS = ['var(--fv-violeta)', 'var(--fv-rosa-forte)', 'var(--fv-ciano)', '#b48cff'];

/**
 * Sol pintado com os 16 parentes divinos girando numa órbita fina.
 * Segredo: tocar no sol várias vezes apaga a luz dele, até o Chaos tomar o
 * lugar e a página inteira virar noite. Tocar no Chaos devolve o sol.
 */
function DivineOrbit() {
  const chaos = useChaos();
  const [taps, setTaps] = useState(0);
  const [hit, setHit] = useState(false);
  const gods = GODS.filter((g) => godImageMap[g.id]);
  const outer = gods.slice(0, 10);
  const inner = gods.slice(10);

  function tapSun(e) {
    const next = taps + 1;
    setHit(false);
    requestAnimationFrame(() => setHit(true));
    if (next >= TAPS_TO_CHAOS) {
      setTaps(0);
      setChaos(true, e.currentTarget);
    } else {
      setTaps(next);
    }
  }

  function tapChaos(e) {
    setTaps(0);
    setChaos(false, e.currentTarget);
  }

  const hint = chaos ? 'toque no Chaos pra trazer o sol de volta' : HINTS[taps];

  return (
    <div className="relative mx-auto w-full max-w-[30rem]">
      <div className="relative aspect-square w-full">
        <SunBurst
          className="absolute inset-[-8%] h-[116%] w-[116%] fv-orbit-reverse opacity-80"
          colors={chaos ? CHAOS_RAYS : undefined}
        />
        <PaintBlob color={chaos ? 'var(--fv-violeta)' : 'var(--fv-rosa)'} className="absolute left-[2%] top-[6%] h-[80%] w-[80%]" opacity={0.75} />
        <PaintBlob color={chaos ? 'var(--fv-rosa-forte)' : 'var(--fv-ciano)'} variant={1} className="absolute bottom-[0%] right-[0%] h-[62%] w-[62%]" opacity={chaos ? 0.45 : 0.7} />

        {/* órbitas finas */}
        <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
          <circle cx="200" cy="200" r="182" fill="none" stroke="var(--fv-ciano)" strokeWidth="1.2" strokeDasharray="2 7" />
          <circle cx="200" cy="200" r="128" fill="none" stroke={chaos ? 'var(--fv-rosa)' : 'var(--fv-limao)'} strokeWidth="1" />
          <ellipse cx="200" cy="200" rx="196" ry="70" fill="none" stroke="var(--fv-rosa-claro)" strokeWidth="1" opacity="0.7" transform="rotate(-24 200 200)" />
        </svg>

        <div aria-hidden="true" className="absolute inset-0 fv-orbit">
          {outer.map((g, i) => {
            const a = (i / outer.length) * Math.PI * 2;
            return (
              <span
                key={g.id}
                className="absolute h-[11%] w-[11%] -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${50 + Math.cos(a) * 45.5}%`, top: `${50 + Math.sin(a) * 45.5}%` }}
              >
                <span
                  className="fv-mask h-full w-full fv-orbit-reverse"
                  style={{ '--fv-img': `url(${godImageMap[g.id]})`, '--fv-fill': FILLS[i % 3] }}
                />
              </span>
            );
          })}
        </div>
        <div aria-hidden="true" className="absolute inset-0 fv-orbit-reverse">
          {inner.map((g, i) => {
            const a = (i / inner.length) * Math.PI * 2 + 0.4;
            return (
              <span
                key={g.id}
                className="absolute h-[8%] w-[8%] -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${50 + Math.cos(a) * 32}%`, top: `${50 + Math.sin(a) * 32}%` }}
              >
                <span
                  className="fv-mask h-full w-full fv-orbit"
                  style={{ '--fv-img': `url(${godImageMap[g.id]})`, '--fv-fill': FILLS[(i + 1) % 3] }}
                />
              </span>
            );
          })}
        </div>

        {chaos ? (
          <button
            type="button"
            onClick={tapChaos}
            aria-label="Chaos. Toque pra trazer o sol de volta"
            className="fv-chaos-in absolute left-1/2 top-1/2 z-10 h-[78%] cursor-pointer rounded-3xl focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[var(--fv-ciano)]"
          >
            <img
              src={chaosImg}
              alt=""
              width="542"
              height="900"
              className="h-full w-auto drop-shadow-[7px_7px_0_rgba(255,61,154,0.75)]"
              style={{ filter: 'drop-shadow(-5px -4px 0 rgba(0,229,255,0.6))' }}
            />
          </button>
        ) : (
          <button
            type="button"
            onClick={tapSun}
            onAnimationEnd={() => setHit(false)}
            aria-label="Sol. Toque nele"
            className={`absolute left-1/2 top-1/2 z-10 h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full transition-[background] duration-500 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[var(--fv-ciano)] ${hit ? 'fv-sun-hit' : ''}`}
            style={{
              background: SUN_STEPS[taps],
              boxShadow: `0 0 ${60 - taps * 10}px ${18 - taps * 3}px rgba(255,232,31,${0.55 - taps * 0.1}), 14px 14px 0 rgba(0,229,255,0.65)`,
            }}
          />
        )}
      </div>
      <p aria-live="polite" className="fv-hand mt-2 text-center text-2xl text-[var(--fv-rosa-claro)]/80">
        {hint}
      </p>
    </div>
  );
}

export default function FauveHero() {
  return (
    <section className="fv-night fv-grain relative overflow-hidden pt-28 pb-24 sm:pt-32 sm:pb-32">
      <Sparkles stars={HERO_STARS} />
      <BrushStroke
        className="pointer-events-none absolute -left-24 top-20 h-44 w-[56rem] max-w-none opacity-55"
        color="var(--fv-violeta)"
        width={60}
        d="M40 80 C 140 20, 250 115, 360 45"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div variants={staggerContainer} initial="hidden" animate="show">

          <motion.h1 variants={fadeUp} className="fv-display fv-title-shadow text-[clamp(3.2rem,10.5vw,6.4rem)] text-[var(--fv-rosa-claro)]">
            Filhos
            <span className="block whitespace-nowrap pl-[0.45em] text-[var(--fv-limao)]">do Destino</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="fv-display mt-6 max-w-xl text-[clamp(1.5rem,3.4vw,2.1rem)] leading-tight text-[var(--fv-rosa)]">
            Os deuses gregos existem, e toda Pandora sabe disso.
          </motion.p>

          <motion.p variants={fadeUp} className="mt-5 max-w-lg text-base leading-relaxed text-[var(--fv-rosa-claro)]/90 sm:text-lg">
            Em Pandora, o Olimpo governa de perto, monstros têm fome de sangue divino e os semideuses carregam um destino que
            ninguém escolheu por eles. Qual é o seu?
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link to="/quiz/deuses" className="fv-btn fv-btn-ouro">
              Descobrir meu parente divino
            </Link>
            <a href={CAMPAIGN_PLAYLIST} target="_blank" rel="noopener noreferrer" className="fv-btn fv-btn-linha text-[var(--fv-rosa-claro)]">
              <FaYoutube className="h-5 w-5" aria-hidden="true" /> Assistir à campanha
            </a>
          </motion.div>

          <motion.div variants={fadeUp}>
            <BookRelease className="mt-10 text-base font-medium text-[var(--fv-rosa-claro)]/85" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <DivineOrbit />
        </motion.div>
      </div>
    </section>
  );
}
