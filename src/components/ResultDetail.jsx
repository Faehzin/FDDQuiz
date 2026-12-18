import { Link } from 'react-router-dom';
import EntityImage from './EntityImage';

/** Bloco de detalhe para um único resultado (deus ou organização), em papel pintado. */
export default function ResultDetail({
  kicker,
  entity,
  subtitulo,
  imageSrc,
  retryTo,
  retryLabel,
  children,
  sombra = 'var(--fv-rosa-forte)',
  anel = 'var(--fv-limao)',
}) {
  return (
    <div
      className="fv-card w-full bg-[var(--fv-rosa-claro)] p-6 text-[var(--fv-ultramar)] sm:p-10"
      style={{ '--fv-c': sombra, '--fv-s': sombra, '--fv-tilt': '-0.4deg' }}
    >
      <div className="flex flex-col items-center text-center">
        <p className="fv-hand -rotate-1 text-2xl text-[var(--fv-violeta)] sm:text-3xl">{kicker}</p>

        <div className="relative mt-5">
          <span
            aria-hidden="true"
            className="absolute inset-0 translate-x-2 translate-y-2 rounded-full"
            style={{ background: anel }}
          />
          <EntityImage
            src={imageSrc}
            nome={entity.nome}
            className="relative h-28 w-28 rounded-full border-[3px] border-[var(--fv-ultramar)] bg-white object-cover sm:h-32 sm:w-32"
          />
        </div>

        <h2 className="fv-display mt-6 text-[clamp(2rem,6vw,2.8rem)] leading-none">{entity.nome}</h2>
        {subtitulo && <p className="mt-2 text-base font-semibold text-[var(--fv-rosa-forte)]">{subtitulo}</p>}

        <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--fv-ultramar)]/80 sm:text-lg">
          {entity.descricao}
        </p>

        {children}

        {retryTo && (
          <Link
            to={retryTo}
            className="mt-7 font-semibold text-[var(--fv-violeta)] underline decoration-[var(--fv-ciano)] decoration-2 underline-offset-[6px] hover:text-[var(--fv-rosa-forte)]"
          >
            {retryLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
