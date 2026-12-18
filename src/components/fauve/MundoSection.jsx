import { Link } from 'react-router-dom';
import { orgImageMap } from '../../lib/assetImages';
import { LANDING_ORGS } from '../../data/landing';
import { Reveal, Item, Kicker, Card } from './Reveal';
import { BrushStroke, PaintBlob, Sparkles, Star } from './Paint';

const MUNDO_STARS = [
  [8, 12, 14, 'var(--fv-limao)', 0.2],
  [92, 8, 18, 'var(--fv-ciano)', 1],
  [50, 48, 10, 'var(--fv-rosa-claro)', 1.7],
  [4, 70, 12, 'var(--fv-ciano)', 2.1],
  [96, 64, 10, 'var(--fv-limao)', 0.7],
];

export default function MundoSection() {
  return (
    <section id="mundo" className="fv-sunset fv-grain relative scroll-mt-6 overflow-hidden py-20 sm:py-28">
      <Sparkles stars={MUNDO_STARS} />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <Kicker color="var(--fv-limao)">O mundo</Kicker>
            <Item as="h2" className="fv-display fv-title-shadow mt-5 text-[clamp(2.6rem,6.5vw,4.8rem)]">
              Brasil, a Nação-Casa
            </Item>
            <Item as="p" className="mt-6 text-lg leading-relaxed text-[var(--fv-rosa-claro)]/95">
              Quando a magia divina deixou de ser segredo, o planeta se dividiu entre aceitar ou não esses deuses cruéis. O Brasil
              foi a primeira nação a abrir as portas para todas as criaturas, mágicas ou não. Aqui, semideuses são protegidos por lei
              e podem construir a vida como qualquer pessoa.
            </Item>
            <Item as="p" className="mt-4 text-lg leading-relaxed text-[var(--fv-rosa-claro)]/95">
              Claro que ainda há problemas. Monstros gigantes têm fome de carne divina, os deuses ainda mandam seus filhos em missões
              e alguns humanos ainda os odeiam.
            </Item>
          </div>

          <Card
            className="relative overflow-hidden bg-[var(--fv-ultramar)] p-8 text-[var(--fv-rosa-claro)] sm:p-10"
            style={{ '--fv-c': 'var(--fv-ciano)', '--fv-s': 'var(--fv-limao)' }}
            tilt={1}
          >
            <PaintBlob color="var(--fv-violeta)" className="pointer-events-none absolute -right-20 -top-20 h-72 w-80" opacity={0.7} />
            <PaintBlob color="var(--fv-rosa-forte)" variant={1} className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-72" opacity={0.45} />
            {/* lua crescente fininha */}
            <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute right-8 top-8 h-16 w-16">
              <path d="M62 10 A 42 42 0 1 0 62 90 A 34 34 0 1 1 62 10 Z" fill="none" stroke="var(--fv-limao)" strokeWidth="1.6" />
            </svg>
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--fv-ciano)]">Cidade de Lua Nova</p>
              <h3 className="fv-display mt-4 text-[clamp(2rem,4.5vw,3rem)]">Feita por e para semideuses</h3>
              <p className="mt-5 leading-relaxed text-[var(--fv-rosa-claro)]/90">
                Uma cidade-estado escondida no interior do Brasil. Lá, todos aprendem a lutar, cozinhar, coletar recursos e sobreviver
                por conta própria. Um campo eletromagnético a esconde das tecnologias humanas, e Nyx, a deusa da noite, cuida dela de
                perto.
              </p>
              <p className="mt-5 leading-relaxed text-[var(--fv-rosa-claro)]/90">
                Lua Nova escolhe quem entra. Pra chegar até ela, todo semideus precisa responder a uma única pergunta:
              </p>
              <p className="fv-display mt-3 text-3xl text-[var(--fv-limao)]">Quem você realmente é?</p>
              <Link to="/mapa" className="fv-btn fv-btn-linha mt-8 text-[var(--fv-rosa-claro)]">
                Explorar o mapa de Lua Nova
              </Link>
            </div>
          </Card>
        </Reveal>

        <Reveal className="mt-24" amount={0.1}>
          <div className="relative">
            <BrushStroke className="pointer-events-none absolute -left-6 -top-2 h-20 w-80 opacity-80" color="var(--fv-ultramar)" width={56} d="M10 60 C 120 30, 260 90, 390 50" />
            <Item as="h3" className="fv-display relative text-[clamp(2rem,5vw,3.4rem)] text-[var(--fv-rosa-claro)]">
              De que lado você estaria?
            </Item>
          </div>
          <Item as="p" className="mt-4 max-w-2xl text-lg text-[var(--fv-rosa-claro)]/90">
            Em Pandora, ninguém fica neutro por muito tempo. Estas são algumas das organizações que disputam o futuro de deuses,
            humanos e semideuses.
          </Item>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {LANDING_ORGS.map((org, i) => (
              <Card
                key={org.id}
                className="flex flex-col bg-[var(--fv-rosa-claro)] p-6 text-[var(--fv-ultramar)]"
                style={{ '--fv-c': org.cor, '--fv-s': org.cor }}
                tilt={[-1.2, 0.8, -0.4, 1, -0.8][i]}
              >
                <div
                  className="grid h-20 w-20 place-items-center rounded-full"
                  style={{ background: `radial-gradient(circle at 35% 30%, #fff, ${org.cor})` }}
                >
                  {orgImageMap[org.img] ? (
                    <span
                      className="fv-mask h-12 w-12"
                      style={{ '--fv-img': `url(${orgImageMap[org.img]})`, '--fv-fill': 'var(--fv-ultramar)' }}
                      aria-hidden="true"
                    />
                  ) : (
                    <Star size={30} color="var(--fv-ultramar)" />
                  )}
                </div>
                <h4 className="fv-display mt-5 text-2xl">{org.nome}</h4>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-[var(--fv-rosa-forte)]">{org.foco}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--fv-ultramar)]/80">{org.texto}</p>
              </Card>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
