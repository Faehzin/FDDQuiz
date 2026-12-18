import { Reveal, Item, Kicker, Card } from './Reveal';
import { BrushStroke, PaintBlob, Star } from './Paint';

const PILLARS = [
  {
    titulo: 'Os deuses estão aqui',
    texto:
      'Alguns governam o Monte Olimpo e cuidam da vida humana e da natureza do jeito caprichoso deles. Outros julgam as almas no pós-vida. E há os Deuses Menores, bem mais gentis e justos. Talvez por isso sejam chamados de menores.',
    c: 'var(--fv-ciano)',
    s: 'var(--fv-rosa)',
  },
  {
    titulo: 'Meio humanos, meio divinos',
    texto:
      'Os semideuses nascem de deuses com mortais. Num mundo onde todo mundo sabe que os deuses existem, carregar esse sangue é mais fardo do que bênção.',
    c: 'var(--fv-rosa-forte)',
    s: 'var(--fv-limao)',
  },
  {
    titulo: 'Uma era de ouro',
    texto:
      'Graças a uns certos semideuses, o Olimpo ganhou regras novas. Agora todo deus precisa reconhecer os próprios filhos e marcá-los com o seu símbolo.',
    c: 'var(--fv-violeta)',
    s: 'var(--fv-ciano)',
  },
];

export default function UniversoSection() {
  return (
    <section id="universo" className="fv-day fv-grain relative scroll-mt-6 overflow-hidden py-20 sm:py-28">
      <PaintBlob color="var(--fv-limao)" className="pointer-events-none absolute -right-24 -top-16 h-80 w-96 opacity-60" opacity={0.55} />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <Kicker>O universo</Kicker>
            <Item as="h2" className="fv-display fv-title-shadow-soft mt-5 text-[clamp(2.4rem,6vw,4.4rem)]">
              Um mundo onde o mito <span className="fv-underline">nunca ficou</span> no passado
            </Item>
          </div>
          <Item as="p" className="text-lg leading-relaxed text-[var(--fv-ultramar)]/85">
            Filhos do Destino se passa em <strong className="text-[var(--fv-rosa-forte)]">Pandora</strong>: o nome que damos à nossa
            própria Terra, com os mesmos continentes, países e cidades. Só que aqui os antigos deuses gregos são reais e governam o
            universo com as próprias mãos.
          </Item>
        </Reveal>

        <Reveal className="mt-14 grid gap-7 md:grid-cols-3" amount={0.15}>
          {PILLARS.map((p, i) => (
            <Card
              key={p.titulo}
              className="bg-white/70 p-7 backdrop-blur-sm"
              style={{ '--fv-c': p.c, '--fv-s': p.s }}
              tilt={[-1, 0.8, -0.5][i]}
            >
              <Star size={26} color={p.c} />
              <h3 className="fv-display mt-4 text-2xl">{p.titulo}</h3>
              <p className="mt-3 leading-relaxed text-[var(--fv-ultramar)]/80">{p.texto}</p>
            </Card>
          ))}
        </Reveal>

        <Reveal className="relative mx-auto mt-20 max-w-3xl text-center">
          <BrushStroke className="pointer-events-none absolute -left-10 top-2 h-24 w-[110%] opacity-50" color="var(--fv-rosa)" width={44} />
          <Item as="blockquote" className="fv-display relative text-[clamp(1.5rem,3.6vw,2.3rem)] leading-snug">
            “Eu acredito em tudo até que seja refutado. Eu acredito em fadas, em mitos, em dragões.”
          </Item>
          <Item as="p" className="relative mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--fv-violeta)]">
            John Lennon, na abertura do livro
          </Item>
        </Reveal>
      </div>
    </section>
  );
}
