import { useState } from 'react';
import { FaYoutube } from 'react-icons/fa6';
import { CAMPAIGN_HEROES } from '../../data/campaignHeroes';
import { campaignImageMap, campaignModulesByPath } from '../../lib/campaignImages';
import { CAMPAIGN_PLAYLIST } from '../../data/landing';
import olimpo from '../../assets/imagens/fauve/olimpo.webp';
import monstro from '../../assets/imagens/fauve/monstro.webp';
import { Reveal, Item } from './Reveal';
import { Sparkles } from './Paint';

// Retratos finais de Lelio e Dakota em versão leve (900px, webp), feitos a
// partir de lelio.PNG e dakotanovak.png, que têm 6500px e ~7 MB cada.
const PORTRAIT_OVERRIDES = { dakota: 'dakota-retrato', lelio: 'lelio-retrato' };
const PORTRAIT_PATHS = {};

// Foto de quem joga cada herói, no verso do card (mesmas fotos da landing
// antiga). atrizlelio-foto.webp é a versão leve de atrizlelio.png (1,5 MB).
const ACTOR_IMAGES = {
  sophia: 'atrizsophia',
  fissao: 'athorfissao',
  cassius: 'atorcassius',
  diana: 'atrizdiana',
  lelio: 'atrizlelio-foto',
  dakota: 'atrizdakota',
};

const SWATCHES = [
  ['var(--fv-rosa)', 'var(--fv-ciano)'],
  ['var(--fv-ciano)', 'var(--fv-limao)'],
  ['var(--fv-limao)', 'var(--fv-rosa-forte)'],
  ['var(--fv-violeta)', 'var(--fv-rosa)'],
  ['var(--fv-rosa-forte)', 'var(--fv-limao)'],
  ['var(--fv-ouro)', 'var(--fv-ciano)'],
];

const CAMP_STARS = [
  [5, 10, 16, 'var(--fv-limao)', 0.4],
  [94, 14, 12, 'var(--fv-rosa)', 1.2],
  [12, 90, 10, 'var(--fv-ciano)', 2],
  [88, 82, 15, 'var(--fv-limao)', 0.9],
];

function portraitOf(hero) {
  return campaignModulesByPath[PORTRAIT_PATHS[hero.id]] ?? campaignImageMap[PORTRAIT_OVERRIDES[hero.id] ?? hero.id];
}

/** Card do herói: frente com o retrato, verso com a foto de quem joga. */
function CastCard({ hero, index }) {
  const [flipped, setFlipped] = useState(false);
  const img = portraitOf(hero);
  const actor = campaignImageMap[ACTOR_IMAGES[hero.id]];
  const [bg, shadow] = SWATCHES[index % SWATCHES.length];
  const tilt = [-1.5, 1, -0.6, 1.4, -1, 0.7][index % 6];
  const canFlip = Boolean(actor && hero.ator);

  const face = (content, extra = '') => (
    <div
      className={`fv-card fv-flip-face flex h-full flex-col overflow-hidden bg-[var(--fv-rosa-claro)] text-[var(--fv-ultramar)] ${extra}`}
      style={{ '--fv-c': shadow, '--fv-s': shadow, '--fv-tilt': `${tilt}deg` }}
    >
      {content}
    </div>
  );

  const front = face(
    <>
      <div className="relative aspect-[3/4] overflow-hidden" style={{ background: `radial-gradient(circle at 50% 30%, #fff8, ${bg})` }}>
        {img ? (
          <img src={img} alt={hero.nome} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
        ) : (
          <span className="fv-display grid h-full place-items-center text-6xl opacity-40">?</span>
        )}
      </div>
      <div className="flex-1 px-3 py-4 text-center">
        <p className="fv-display text-lg leading-tight">{hero.nome}</p>
        <p className="mt-1 text-sm text-[var(--fv-rosa-forte)]">{hero.origem}</p>
      </div>
    </>,
  );

  if (!canFlip) {
    return <Item className="h-full">{front}</Item>;
  }

  return (
    <Item className="h-full">
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        aria-label={`${hero.nome}, com ${hero.ator}. Virar o card`}
        className={`fv-flip block h-full w-full cursor-pointer text-left ${flipped ? 'is-flipped' : ''}`}
        style={{ '--fv-tilt': `${tilt}deg` }}
      >
        <div className="fv-flip-inner">
          {front}
          {face(
            <>
              <div className="relative aspect-[3/4] overflow-hidden" style={{ background: bg }}>
                <img src={actor} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
              </div>
              <div className="flex-1 px-3 py-4 text-center">
                <p className="fv-display text-lg leading-tight">{hero.ator}</p>
                <p className="mt-1 text-sm text-[var(--fv-rosa-forte)]">joga com {hero.nome.split(' ')[0]}</p>
              </div>
            </>,
            'fv-flip-back',
          )}
        </div>
      </button>
    </Item>
  );
}

export default function CampanhaSection() {
  const logo = campaignImageMap.LogoRender;

  return (
    <section id="campanha" className="fv-sea fv-grain relative scroll-mt-6 overflow-hidden py-20 sm:py-28">
      <Sparkles stars={CAMP_STARS} />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <Item as="h2" className="fv-display fv-title-shadow text-[clamp(2.5rem,6.5vw,4.6rem)]">
              Filhos do Destino: Origens
            </Item>
            <Item as="p" className="mt-6 text-lg leading-relaxed text-[var(--fv-rosa-claro)]/95">
              1964 (ou 3964 DT, no calendário dos deuses), sul da Inglaterra. Seis semideuses recebem uma missão estranha do Olimpo: viajar de trem.
            </Item>
            <Item as="p" className="mt-4 text-lg leading-relaxed text-[var(--fv-rosa-claro)]/95">
              É a primeira história do universo canônico de Filhos do Destino, com personagens e acontecimentos que vão estar no
              livro. Todos os episódios estão no YouTube.
            </Item>
            <Item className="mt-9">
              <a href={CAMPAIGN_PLAYLIST} target="_blank" rel="noopener noreferrer" className="fv-btn fv-btn-ouro">
                <FaYoutube className="h-5 w-5" aria-hidden="true" /> Assistir à campanha
              </a>
            </Item>
          </div>

          {/* O Olimpo emoldurado, com a logo flutuando no céu e o monstro saindo da moldura */}
          <Item className="relative mx-auto w-full max-w-xl pb-10 sm:pb-14">
            <div
              className="relative -rotate-1 overflow-hidden rounded-[1.6rem] border-[3px] border-[var(--fv-rosa-claro)]"
              style={{ boxShadow: '12px 12px 0 var(--fv-rosa-forte), -8px -8px 0 rgba(255,232,31,0.7)' }}
            >
              <img src={olimpo} alt="O Monte Olimpo, pintado por cima das montanhas" width="1920" height="1080" loading="lazy" className="aspect-[4/3] w-full object-cover object-[30%_50%]" />
            </div>
            {logo && (
              <img
                src={logo}
                alt="Logo de Filhos do Destino: Origens"
                className="fv-float absolute left-[6%] top-[-6%] w-[62%] drop-shadow-[6px_6px_0_rgba(255,61,154,0.75)]"
              />
            )}
            <img
              src={monstro}
              alt="Uma serpente alada de duas cabeças, um dos monstros de Pandora"
              width="900"
              height="1008"
              loading="lazy"
              className="fv-float-slow absolute -bottom-2 -right-4 w-[46%] drop-shadow-[8px_8px_0_rgba(0,229,255,0.7)] sm:-right-10"
            />
          </Item>
        </Reveal>

        <Reveal className="mt-20" amount={0.1}>
          <Item as="h3" className="fv-display text-[clamp(1.8rem,4vw,2.6rem)] text-[var(--fv-rosa-claro)]">
            Quem está na mesa
          </Item>
          <Item as="p" className="mt-2 text-[var(--fv-rosa-claro)]/85">
            Passe o mouse ou toque num herói pra ver quem joga com ele.
          </Item>
          <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {CAMPAIGN_HEROES.filter((h) => h.unlocked).map((hero, i) => (
              <CastCard key={hero.id} hero={hero} index={i} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
