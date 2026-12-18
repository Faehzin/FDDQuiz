import { Link } from 'react-router-dom';
import { GODS } from '../../data/gods';
import { godImageMap } from '../../lib/assetImages';
import { QUIZ_RESULTS_LABEL } from '../../data/landing';
import { Reveal, Item, Kicker, Card } from './Reveal';
import { PaintBlob, Star, SunBurst } from './Paint';

const QUIZZES = [
  {
    to: '/quiz/deuses',
    rotulo: '15 perguntas',
    titulo: 'Seu parente divino',
    texto: 'Qual dos 16 deuses é seu pai ou sua mãe? Coragem, astúcia, preguiça: cada resposta puxa o fio pra um lado.',
    cor: 'var(--fv-limao)',
    sombra: 'var(--fv-rosa-forte)',
  },
  {
    to: '/quiz/organizacoes',
    rotulo: '11 perguntas',
    titulo: 'Sua organização',
    texto: 'Lua Nova, Anthros, Imitheos, Legião 83 ou Taurinos. Descubra de que lado da história você ficaria.',
    cor: 'var(--fv-ciano)',
    sombra: 'var(--fv-violeta)',
  },
];

const FILLS = ['var(--fv-rosa-forte)', 'var(--fv-violeta)', '#00a9c7', '#e0a800'];

function GodsMarquee() {
  const gods = GODS.filter((g) => godImageMap[g.id]);
  const row = [...gods, ...gods];
  return (
    <div className="fv-marquee-wrap relative -mx-5 mt-16 overflow-hidden py-4 sm:-mx-8" aria-label="Os 16 parentes divinos">
      <div className="fv-marquee gap-4 pr-4">
        {row.map((g, i) => (
          <div
            key={`${g.id}-${i}`}
            aria-hidden={i >= gods.length}
            className="flex shrink-0 items-center gap-3 rounded-full border border-[var(--fv-ultramar)]/25 bg-white/70 py-2 pl-2 pr-5"
          >
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--fv-rosa-claro)]">
              <span
                className="fv-mask h-7 w-7"
                style={{ '--fv-img': `url(${godImageMap[g.id]})`, '--fv-fill': FILLS[i % FILLS.length] }}
              />
            </span>
            <span>
              <span className="fv-display block text-lg leading-none">{g.nome}</span>
              <span className="mt-1 block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[var(--fv-ultramar)]/60">
                {g.dominio}
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function QuizSection() {
  return (
    <section id="quiz" className="fv-day fv-grain relative scroll-mt-6 overflow-hidden py-20 sm:py-28">
      <SunBurst className="pointer-events-none absolute -left-40 -top-40 h-[34rem] w-[34rem] opacity-50" />
      <PaintBlob color="var(--fv-rosa)" variant={1} className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-[28rem]" opacity={0.4} />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <Kicker>O quiz</Kicker>
          </div>
          <Item as="h2" className="fv-display fv-title-shadow-soft mt-5 text-[clamp(2.5rem,6.5vw,4.6rem)]">
            De quem é o sangue que corre em você?
          </Item>
          <Item as="p" className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--fv-ultramar)]/85">
            Responda com o coração e descubra qual deus é seu parente divino e em qual organização você estaria em Pandora.
          </Item>
          <Item as="p" className="fv-hand mt-5 rotate-1 text-2xl text-[var(--fv-violeta)]">
            {QUIZ_RESULTS_LABEL}
          </Item>
        </Reveal>

        <Reveal className="mx-auto mt-14 grid max-w-4xl gap-8 md:grid-cols-2" amount={0.15}>
          {QUIZZES.map((q, i) => (
            <Card key={q.to} className="overflow-hidden bg-white p-0" style={{ '--fv-c': q.sombra, '--fv-s': q.sombra }} tilt={i ? 1 : -1}>
              <Link to={q.to} className="group flex h-full flex-col p-8">
                <span
                  className="self-start rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[var(--fv-ultramar)]"
                  style={{ background: q.cor }}
                >
                  {q.rotulo}
                </span>
                <h3 className="fv-display mt-5 text-3xl sm:text-4xl">{q.titulo}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-[var(--fv-ultramar)]/80">{q.texto}</p>
                <span className="mt-7 inline-flex items-center gap-2 font-bold text-[var(--fv-rosa-forte)]">
                  Começar
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </Card>
          ))}
        </Reveal>

        <Reveal className="mt-10 text-center">
          <Item as="p">
            <Link
              to="/profecias"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-[var(--fv-violeta)] underline decoration-[var(--fv-ciano)] decoration-2 underline-offset-[6px]"
            >
              <Star size={14} color="var(--fv-ciano)" /> Conferir a sua profecia
            </Link>
          </Item>
        </Reveal>

        <GodsMarquee />
      </div>
    </section>
  );
}
