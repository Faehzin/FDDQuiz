import { Link } from 'react-router-dom';
import '../../styles/fauve.css';
import { useChaos } from '../../lib/useChaos';
import { FauveDefs, PaintBlob, Sparkles, SunBurst } from './Paint';

const QUIZ_STARS = [
  [6, 14, 14, 'var(--fv-limao)', 0.2],
  [92, 10, 16, 'var(--fv-ciano)', 1.1],
  [12, 78, 10, 'var(--fv-rosa)', 1.8],
  [88, 70, 12, 'var(--fv-limao)', 0.7],
  [50, 92, 9, 'var(--fv-rosa-claro)', 2.4],
];

/** Moldura dos quizzes e dos resultados no estilo da landing: noite pintada, sol girando ao fundo. */
export default function FauveQuizLayout({ titulo, children, sair = 'Sair do quiz', largura = 'max-w-3xl' }) {
  const chaos = useChaos();
  return (
    <div className="fv min-h-svh" data-chaos={chaos ? 'on' : 'off'}>
      <FauveDefs />
      <div className="fv-night fv-grain relative flex min-h-svh flex-col overflow-hidden">
        <Sparkles stars={QUIZ_STARS} />
        <SunBurst className="pointer-events-none absolute -right-48 -top-48 h-[36rem] w-[36rem] fv-orbit-reverse opacity-35" />
        <PaintBlob color="var(--fv-violeta)" className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-[30rem]" opacity={0.6} />
        <PaintBlob color="var(--fv-rosa-forte)" variant={1} className="pointer-events-none absolute -right-24 bottom-10 h-72 w-80" opacity={0.3} />

        <header className={`relative z-10 mx-auto flex w-full ${largura === 'max-w-7xl' ? 'max-w-7xl' : 'max-w-5xl'} items-center justify-between gap-4 px-5 py-5 text-[var(--fv-rosa-claro)] sm:px-8`}>
          <Link to="/" className="fv-display text-xl tracking-wide sm:text-2xl" aria-label="Filhos do Destino, voltar ao início">
            Filhos <span className="text-[var(--fv-limao)]">do</span> Destino
          </Link>
          <Link to="/" className="fv-nav-link">
            {sair}
          </Link>
        </header>

        <main className={`relative z-10 mx-auto flex w-full ${largura} flex-1 flex-col px-5 pb-16 sm:px-8`}>
          {titulo && <p className="fv-hand mt-2 -rotate-1 text-3xl text-[var(--fv-limao)] sm:text-4xl">{titulo}</p>}
          {children}
        </main>
      </div>
    </div>
  );
}
