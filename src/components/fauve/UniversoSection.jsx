import { godImageMap } from '../../lib/assetImages';
import { Reveal, Item } from './Reveal';
import { BrushStroke, PaintBlob } from './Paint';

const PILLARS = [
  {
    titulo: 'Os deuses estão aqui',
    texto:
      'Alguns governam o Monte Olimpo e cuidam da vida humana e da natureza do jeito caprichoso deles. Outros julgam as almas no pós-vida. E há os Deuses Menores, bem mais gentis e justos. Talvez por isso sejam chamados de menores.',
    deus: 'zeus',
    c: 'var(--fv-ciano)',
    s: 'var(--fv-rosa)',
  },
  {
    titulo: 'Meio humanos, meio divinos',
    texto:
      'Os semideuses nascem de deuses com mortais. Num mundo onde todo mundo sabe que os deuses existem, carregar esse sangue é mais fardo do que bênção.',
    deus: 'hermes',
    c: 'var(--fv-rosa-forte)',
    s: 'var(--fv-limao)',
  },
  {
    titulo: 'A Era de Bronze',
    texto:
      'No ano zero, o mundo inteiro viu Zeus lutar contra monstros com o próprio corpo. Desde então, todo deus marca os filhos com o seu símbolo e tem um bairro em Lua Nova. Os semideuses chamam esse tempo de Era de Bronze Demihumana.',
    deus: 'apolo',
    c: 'var(--fv-violeta)',
    s: 'var(--fv-ciano)',
  },
];

export default function UniversoSection() {
  return (
    <section id="universo" className="fv-day fv-grain relative scroll-mt-6 overflow-hidden py-20 sm:py-28">
      <PaintBlob color="var(--fv-limao)" className="pointer-events-none absolute -right-24 top-16 h-80 w-96 opacity-60" opacity={0.55} />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <Item as="h2" className="fv-display fv-title-shadow-soft text-[clamp(2.4rem,6vw,4.4rem)]">
              Um mundo onde o mito <span className="fv-underline">nunca ficou</span> no passado
            </Item>
          </div>
          <Item as="p" className="text-lg leading-relaxed text-[var(--fv-ultramar)]/85">
            Filhos do Destino se passa em <strong className="text-[var(--fv-rosa-forte)]">Pandora</strong>: um mundo espelhado na nossa
            Terra, com os mesmos continentes, países e cidades. Só que aqui os antigos deuses gregos são reais e governam o
            universo com as próprias mãos.
          </Item>
        </Reveal>

        <Reveal className="mt-20 space-y-14 sm:space-y-16" amount={0.15}>
          {PILLARS.map((p, i) => (
            <Item
              key={p.titulo}
              className={`grid items-center gap-6 sm:grid-cols-[9rem_1fr] sm:gap-10 ${['', 'lg:ml-[14%]', 'lg:ml-[28%]'][i]} lg:max-w-3xl`}
            >
              <div className="relative mx-auto h-32 w-32 sm:mx-0 sm:h-36 sm:w-36">
                <PaintBlob color={p.s} variant={i % 2} className="absolute inset-[-14%] h-[128%] w-[128%]" opacity={0.55} />
                <span
                  aria-hidden="true"
                  className="fv-mask relative h-full w-full"
                  style={{ '--fv-img': `url(${godImageMap[p.deus]})`, '--fv-fill': p.c }}
                />
              </div>
              <div>
                <h3 className="fv-display text-[clamp(1.8rem,3.6vw,2.4rem)]">{p.titulo}</h3>
                <p className="mt-3 max-w-xl text-lg leading-relaxed text-[var(--fv-ultramar)]/80">{p.texto}</p>
              </div>
            </Item>
          ))}
        </Reveal>

        <Reveal className="relative mx-auto mt-20 max-w-3xl text-center">
          <BrushStroke className="pointer-events-none absolute -left-10 top-2 h-24 w-[110%] opacity-50" color="var(--fv-rosa)" width={44} />
          <Item as="blockquote" className="fv-display relative text-[clamp(1.5rem,3.6vw,2.3rem)] leading-snug">
            “Eu acredito em tudo até que seja refutado. Eu acredito em fadas, em mitos, em dragões.”
          </Item>
          <Item as="p" className="fv-hand relative mt-4 text-2xl text-[var(--fv-violeta)]">
            — John Lennon
          </Item>
        </Reveal>
      </div>
    </section>
  );
}
