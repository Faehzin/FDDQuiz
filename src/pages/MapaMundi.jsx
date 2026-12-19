import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FaCompress, FaExpand, FaMinus, FaPlus } from 'react-icons/fa6';
import { FaRegMap } from 'react-icons/fa';
import { MAP_LOCATIONS } from '../data/mapLocations';
import { mapImage } from '../lib/mapImage';
import { useMapCamera, MAX_ZOOM, MIN_ZOOM } from '../components/mapa/useMapCamera';
import MapPin from '../components/mapa/MapPin';
import PlaceGuide from '../components/mapa/PlaceGuide';
import Compass from '../components/mapa/Compass';
import { BrushStroke, PaintBlob } from '../components/fauve/Paint';

// Tamanho da arte do mapa (src/assets/imagens/backgrounds/map.webp).
const MAP_W = 1105;
const MAP_H = 829;

function useFullscreen(ref) {
  const [ativo, setAtivo] = useState(false);
  const suportado = typeof document !== 'undefined' && !!document.fullscreenEnabled;
  useEffect(() => {
    const onChange = () => setAtivo(document.fullscreenElement === ref.current);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, [ref]);
  const alternar = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen();
    else ref.current?.requestFullscreen?.();
  }, [ref]);
  return { ativo, suportado, alternar };
}

/** Mapa de Lua Nova: a arte do mapa com pinos numerados e um guia dos lugares ao lado. */
export default function MapaMundi() {
  const [params, setParams] = useSearchParams();
  const ativo = MAP_LOCATIONS.find((l) => l.id === params.get('lugar')) ?? null;
  const camera = useMapCamera(MAP_W / MAP_H);
  const frameRef = useRef(null);
  const guiaRef = useRef(null);
  const tituloRef = useRef(null);
  const listaRefs = useRef({});
  const focoPendente = useRef(null);
  const tela = useFullscreen(frameRef);
  const { viewportRef, handlers, flyTo, reset, zoomIn, zoomOut, wasDragged, cam, base, dragging } = camera;

  // Abriu a página com ?lugar=...: leva o mapa até o lugar assim que o visor tiver tamanho.
  const primeiroVoo = useRef(false);
  useEffect(() => {
    if (primeiroVoo.current || !ativo || !base.width) return;
    primeiroVoo.current = true;
    flyTo(ativo.x, ativo.y);
  }, [ativo, base.width, flyTo]);

  // Depois de trocar de lugar ou voltar à lista, põe o foco onde a pessoa continua.
  useEffect(() => {
    const alvo = focoPendente.current;
    if (!alvo) return;
    focoPendente.current = null;
    if (alvo === 'titulo') tituloRef.current?.focus({ preventScroll: true });
    else listaRefs.current[alvo]?.focus();
  });

  const escolher = useCallback(
    (loc, origem) => {
      setParams({ lugar: loc.id }, { replace: true });
      flyTo(loc.x, loc.y);
      if (origem === 'pino') {
        // Em telas estreitas o guia fica embaixo do mapa: rola até ele se estiver fora da vista.
        const guia = guiaRef.current;
        if (guia && !document.fullscreenElement) {
          const r = guia.getBoundingClientRect();
          if (r.top > window.innerHeight - 80) {
            const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            guia.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' });
          }
        }
      } else {
        focoPendente.current = 'titulo';
      }
    },
    [setParams, flyTo],
  );

  const voltar = useCallback(() => {
    if (ativo) focoPendente.current = ativo.id;
    setParams({}, { replace: true });
  }, [ativo, setParams]);

  const onPino = useCallback(
    (loc) => {
      if (wasDragged()) return;
      escolher(loc, 'pino');
    },
    [wasDragged, escolher],
  );

  const numeroAtivo = ativo ? MAP_LOCATIONS.indexOf(ativo) + 1 : null;

  return (
    <div className="pt-6">
      <header className="relative max-w-3xl">
        <PaintBlob color="var(--fv-rosa-forte)" variant={1} className="pointer-events-none absolute -left-20 -top-16 -z-10 h-56 w-80" opacity={0.3} />
        <p className="fv-hand -rotate-1 text-3xl text-[var(--fv-limao)] sm:text-4xl">Cidade de Lua Nova</p>
        <h1 className="fv-display fv-title-shadow mt-3 text-[clamp(2.6rem,7vw,4.8rem)] text-[var(--fv-rosa-claro)]">
          O mapa de Lua Nova
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--fv-rosa-claro)]/90">
          Escondida numa dimensão própria no interior do Brasil, Lua Nova é a casa dos semideuses. Ninguém chega lá de carro ou
          de avião: é a própria cidade que escolhe quem entra. Por dentro, cada deus tem o seu bairro.
        </p>
      </header>

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
        <section aria-label="Mapa" className="relative lg:sticky lg:top-6">
          <div className="relative">
            <BrushStroke
              className="pointer-events-none absolute -bottom-8 -left-12 hidden h-24 w-[70%] opacity-70 sm:block"
              color="var(--fv-violeta)"
              width={64}
              d="M10 70 C 120 30, 260 100, 390 50"
            />
            <Compass className="pointer-events-none absolute -right-5 -top-10 z-20 hidden h-24 w-24 overflow-visible sm:block" />

            <div ref={frameRef} className={`mapa-frame ${tela.ativo ? 'is-cheia' : ''}`}>
              <div
                ref={viewportRef}
                className={`mapa-visor ${dragging ? 'is-arrastando' : ''} ${cam.zoom > MIN_ZOOM ? 'is-zoom' : ''}`}
                style={tela.ativo ? undefined : { aspectRatio: `${MAP_W} / ${MAP_H}` }}
                tabIndex={0}
                role="group"
                aria-roledescription="mapa"
                aria-label="Mapa de Lua Nova"
                aria-describedby="mapa-ajuda"
                {...handlers}
              >
                <div
                  className={`mapa-palco ${dragging ? '' : 'is-suave'}`}
                  style={{
                    width: base.width || '100%',
                    height: base.height || '100%',
                    transform: `translate(-50%, -50%) translate(${cam.x}px, ${cam.y}px) scale(${cam.zoom})`,
                  }}
                >
                  {mapImage && (
                    <img
                      src={mapImage}
                      width={MAP_W}
                      height={MAP_H}
                      alt="Arte do mapa de Lua Nova: uma ilha coberta de mata, com bairros, ruas e a estrada da Entrada no sul. Os lugares marcados estão na lista ao lado."
                      draggable={false}
                      fetchPriority="high"
                      className="mapa-arte"
                    />
                  )}
                  {MAP_LOCATIONS.map((loc, i) => (
                    <MapPin key={loc.id} numero={i + 1} location={loc} ativo={ativo?.id === loc.id} zoom={cam.zoom} onEscolher={onPino} />
                  ))}
                </div>
                <div aria-hidden="true" className="mapa-vinheta" />
              </div>

              <div className="mapa-controles" role="toolbar" aria-label="Controles do mapa">
                <button type="button" className="mapa-ctl" onClick={zoomIn} disabled={cam.zoom >= MAX_ZOOM} aria-label="Aproximar" title="Aproximar">
                  <FaPlus aria-hidden="true" />
                </button>
                <button type="button" className="mapa-ctl" onClick={zoomOut} disabled={cam.zoom <= MIN_ZOOM} aria-label="Afastar" title="Afastar">
                  <FaMinus aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="mapa-ctl"
                  onClick={reset}
                  disabled={cam.zoom <= MIN_ZOOM && cam.x === 0 && cam.y === 0}
                  aria-label="Ver o mapa inteiro"
                  title="Ver o mapa inteiro"
                >
                  <FaRegMap aria-hidden="true" />
                </button>
                {tela.suportado && (
                  <button
                    type="button"
                    className="mapa-ctl"
                    onClick={tela.alternar}
                    aria-label={tela.ativo ? 'Sair da tela cheia' : 'Tela cheia'}
                    title={tela.ativo ? 'Sair da tela cheia' : 'Tela cheia'}
                  >
                    {tela.ativo ? <FaCompress aria-hidden="true" /> : <FaExpand aria-hidden="true" />}
                  </button>
                )}
              </div>

              {tela.ativo && ativo && (
                <div className="mapa-legenda" aria-live="polite">
                  <p className="mapa-tag text-sm font-semibold uppercase tracking-[0.14em]">
                    {numeroAtivo}. {ativo.tag}
                  </p>
                  <p className="fv-display mt-1 text-2xl">{ativo.nome}</p>
                  <p className="mt-2 text-[0.95rem] leading-relaxed">{ativo.resumo}</p>
                </div>
              )}
            </div>
          </div>

          <p id="mapa-ajuda" className="mt-8 max-w-xl text-[0.95rem] leading-relaxed text-[var(--fv-rosa-claro)]/85">
            Arraste para andar pelo mapa e toque num número para ler sobre o lugar. Para aproximar, use os botões, dois dedos ou
            Ctrl com a rolagem do mouse. No teclado, selecione o mapa e use as setas, + e −.
          </p>
        </section>

        <aside ref={guiaRef} aria-label="Guia dos lugares" className="scroll-mt-6">
          <div className="fv-card is-quieto mapa-guia bg-[var(--fv-rosa-claro)] p-6 text-[var(--fv-ultramar)] sm:p-8" style={{ '--fv-c': 'var(--fv-ciano)', '--fv-s': 'var(--fv-limao)' }}>
            <PlaceGuide ref={tituloRef} lugares={MAP_LOCATIONS} ativo={ativo} onEscolher={(loc) => escolher(loc, 'guia')} onVoltar={voltar} listaRefs={listaRefs} />
          </div>
        </aside>
      </div>

      <nav aria-label="Continuar" className="mt-24 flex flex-col items-start gap-4 border-t border-[var(--fv-rosa-claro)]/20 pt-10 sm:flex-row sm:items-center sm:gap-6">
        <p className="fv-display text-2xl text-[var(--fv-rosa-claro)]">Já sabe em que bairro moraria?</p>
        <div className="flex flex-wrap gap-4">
          <Link to="/quiz/deuses" className="fv-btn fv-btn-ouro">
            Descobrir meu parente divino
          </Link>
          <Link to="/profecias" className="fv-btn fv-btn-linha text-[var(--fv-rosa-claro)]">
            Ler a minha profecia
          </Link>
        </div>
      </nav>
    </div>
  );
}
