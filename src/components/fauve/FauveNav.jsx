import { Link } from 'react-router-dom';
import { SOCIAL_LINKS } from '../../data/socialLinks';

const ANCHORS = [
  { href: '#universo', label: 'Universo' },
  { href: '#mundo', label: 'Mundo' },
  { href: '#quiz', label: 'Quiz' },
  { href: '#campanha', label: 'Campanha' },
];

export default function FauveNav() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 text-[var(--fv-rosa-claro)] sm:px-8">
        <Link to="/" className="fv-display text-xl tracking-wide sm:text-2xl" aria-label="Filhos do Destino, início">
          Filhos <span className="text-[var(--fv-limao)]">do</span> Destino
        </Link>

        <nav aria-label="Seções" className="hidden items-center gap-7 md:flex">
          {ANCHORS.map((a) => (
            <a key={a.href} href={a.href} className="fv-nav-link">
              {a.label}
            </a>
          ))}
          <Link to="/mapa" className="fv-nav-link">
            Mapa
          </Link>
          <Link to="/profecias" className="fv-nav-link">
            Profecias
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={SOCIAL_LINKS.fastplay}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-xs font-semibold uppercase tracking-[0.14em] text-[var(--fv-limao)] underline decoration-[var(--fv-rosa)] decoration-2 underline-offset-4 lg:inline"
          >
            Fastplay
          </a>
          <Link to="/quizes" className="fv-btn fv-btn-ouro !px-5 !py-2.5 text-sm">
            Fazer o quiz
          </Link>
        </div>
      </div>
    </header>
  );
}
