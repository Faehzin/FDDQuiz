import { FaYoutube } from 'react-icons/fa6';
import { CAMPAIGN_HEROES } from '../../data/campaignHeroes';
import { campaignImageMap, campaignModulesByPath } from '../../lib/campaignImages';
import { CAMPAIGN_PLAYLIST } from '../../data/landing';
import { Reveal, Item, Kicker, Card } from './Reveal';
import { BrushStroke, PaintBlob, Sparkles } from './Paint';

// Retratos finais de Lelio e Dakota em versão leve (900px, webp), feitos a
// partir de lelio.PNG e dakotanovak.png, que têm 6500px e ~7 MB cada.
const PORTRAIT_OVERRIDES = { dakota: 'dakota-retrato', lelio: 'lelio-retrato' };
const PORTRAIT_PATHS = {};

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

export default function CampanhaSection() {
  const logo = campaignImageMap.LogoRender;

  return (
    <section id="campanha" className="fv-sea fv-grain relative scroll-mt-6 overflow-hidden py-20 sm:py-28">
      <Sparkles stars={CAMP_STARS} />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <Kicker color="var(--fv-limao)">A campanha</Kicker>
            <Item as="h2" className="fv-display fv-title-shadow mt-5 text-[clamp(2.5rem,6.5vw,4.6rem)]">
              Filhos do Destino: Origens
            </Item>
            <Item as="p" className="mt-6 text-lg leading-relaxed text-[var(--fv-rosa-claro)]/95">
              1964, sul da Inglaterra. Seis semideuses recebem uma missão estranha do Olimpo: viajar de trem.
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
          {logo && (
            <Item className="relative mx-auto w-full max-w-md">
              <PaintBlob color="var(--fv-rosa-forte)" className="absolute inset-[-12%] h-[124%] w-[124%]" opacity={0.6} />
              <BrushStroke className="absolute -bottom-6 left-0 h-16 w-full" color="var(--fv-limao)" width={26} d="M20 70 C 140 40, 260 95, 380 55" />
              <img src={logo} alt="Logo de Filhos do Destino: Origens" className="fv-float relative w-full drop-shadow-[8px_8px_0_rgba(0,229,255,0.7)]" />
            </Item>
          )}
        </Reveal>

        <Reveal className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6" amount={0.1}>
          {CAMPAIGN_HEROES.filter((h) => h.unlocked).map((hero, i) => {
            const img = portraitOf(hero);
            const [bg, shadow] = SWATCHES[i % SWATCHES.length];
            return (
              <Card
                key={hero.id}
                className="overflow-hidden bg-[var(--fv-rosa-claro)] text-[var(--fv-ultramar)]"
                style={{ '--fv-c': shadow, '--fv-s': shadow }}
                tilt={[-1.5, 1, -0.6, 1.4, -1, 0.7][i % 6]}
              >
                <div className="relative aspect-[3/4] overflow-hidden" style={{ background: `radial-gradient(circle at 50% 30%, #fff8, ${bg})` }}>
                  {img ? (
                    <img src={img} alt={hero.nome} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
                  ) : (
                    <span className="fv-display grid h-full place-items-center text-6xl opacity-40">?</span>
                  )}
                </div>
                <div className="px-3 py-4 text-center">
                  <p className="fv-display text-lg leading-tight">{hero.nome}</p>
                  <p className="mt-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-[var(--fv-rosa-forte)]">{hero.origem}</p>
                  {hero.ator && <p className="mt-2 text-xs text-[var(--fv-ultramar)]/70">com {hero.ator}</p>}
                </div>
              </Card>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
