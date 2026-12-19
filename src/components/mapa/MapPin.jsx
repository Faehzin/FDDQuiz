/**
 * Pino numerado do mapa, em gota: a ponta fica no local (em % da arte), logo
 * acima do nome que já está desenhado na arte, sem cobri-lo. Contra-escala
 * com o zoom, então mantém o mesmo tamanho na tela. Não entra na ordem do Tab:
 * quem usa teclado escolhe os lugares pela lista ao lado, que faz a mesma coisa.
 */
export default function MapPin({ numero, location, ativo, zoom, onEscolher }) {
  return (
    <div className={`mapa-pin-lugar ${ativo ? 'is-ativo' : ''}`} style={{ left: `${location.x}%`, top: `${location.y}%`, '--i': numero }}>
      <div className="mapa-pin-wrap" style={{ transform: `translate(-50%, -100%) scale(${1 / zoom})` }}>
        <button
          type="button"
          tabIndex={-1}
          data-pin
          aria-label={`${numero}. ${location.nome}`}
          aria-pressed={ativo}
          onClick={(e) => onEscolher(location, e)}
          className={`mapa-pin ${ativo ? 'is-ativo' : ''}`}
        >
          <span aria-hidden="true">{numero}</span>
        </button>
        <span className={`mapa-pin-nome ${ativo ? 'is-visivel' : ''}`} aria-hidden="true">
          <span className="block">{location.nome}</span>
          {!ativo && <span className="mapa-pin-resumo">{location.resumo}</span>}
        </span>
      </div>
    </div>
  );
}
