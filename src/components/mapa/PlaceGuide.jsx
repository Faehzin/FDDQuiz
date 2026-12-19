import { forwardRef } from 'react';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6';

function Numero({ n, ativo = false }) {
  return (
    <span aria-hidden="true" className={`mapa-numero ${ativo ? 'is-ativo' : ''}`}>
      {n}
    </span>
  );
}

/**
 * Guia ao lado do mapa: a lista numerada dos lugares, ou o texto do lugar
 * escolhido com os botões de anterior e próximo. É o caminho completo pelo
 * mapa para quem usa teclado ou leitor de tela.
 */
const PlaceGuide = forwardRef(function PlaceGuide({ lugares, ativo, onEscolher, onVoltar, listaRefs }, tituloRef) {
  if (!ativo) {
    return (
      <div>
        <h2 className="fv-display text-3xl">Lugares da cidade</h2>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--fv-ultramar)]/80">
          Os números são os mesmos dos pinos no mapa.
        </p>
        <ol className="mt-6 space-y-1.5">
          {lugares.map((loc, i) => (
            <li key={loc.id}>
              <button
                type="button"
                ref={(el) => {
                  listaRefs.current[loc.id] = el;
                }}
                onClick={() => onEscolher(loc)}
                className="mapa-item group"
              >
                <Numero n={i + 1} />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold leading-snug">{loc.nome}</span>
                  <span className="block text-sm leading-snug text-[var(--fv-ultramar)]/75">{loc.tag}</span>
                </span>
                <FaArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 opacity-0 transition group-hover:opacity-70 group-focus-visible:opacity-70" />
              </button>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  const i = lugares.findIndex((l) => l.id === ativo.id);
  const anterior = lugares[(i - 1 + lugares.length) % lugares.length];
  const proximo = lugares[(i + 1) % lugares.length];

  return (
    <article aria-labelledby="mapa-lugar-titulo">
      <button type="button" onClick={onVoltar} className="mapa-voltar">
        <FaArrowLeft aria-hidden="true" className="h-3 w-3" /> Todos os lugares
      </button>

      <div className="mt-7 flex items-center gap-3">
        <Numero n={i + 1} ativo />
        <p className="mapa-tag text-sm font-semibold uppercase tracking-[0.14em]">{ativo.tag}</p>
      </div>
      <h2 id="mapa-lugar-titulo" ref={tituloRef} tabIndex={-1} className="fv-display mt-3 text-[clamp(2rem,4vw,2.6rem)] outline-none">
        {ativo.nome}
      </h2>
      <p className="mt-4 text-lg font-medium leading-relaxed">{ativo.resumo}</p>
      <p className="mt-4 leading-relaxed text-[var(--fv-ultramar)]/85">{ativo.conteudo}</p>

      <nav aria-label="Outros lugares" className="mt-10 grid grid-cols-2 gap-3 border-t border-[var(--fv-ultramar)]/15 pt-6">
        <button type="button" onClick={() => onEscolher(anterior)} className="mapa-passo text-left">
          <span className="flex items-center gap-1.5 text-sm text-[var(--fv-ultramar)]/75">
            <FaArrowLeft aria-hidden="true" className="h-3 w-3" /> Anterior
          </span>
          <span className="mt-1 block font-semibold leading-snug">{anterior.nome}</span>
        </button>
        <button type="button" onClick={() => onEscolher(proximo)} className="mapa-passo text-right">
          <span className="flex items-center justify-end gap-1.5 text-sm text-[var(--fv-ultramar)]/75">
            Próximo <FaArrowRight aria-hidden="true" className="h-3 w-3" />
          </span>
          <span className="mt-1 block font-semibold leading-snug">{proximo.nome}</span>
        </button>
      </nav>
    </article>
  );
});

export default PlaceGuide;
