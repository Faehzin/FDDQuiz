import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FaCompress, FaExpand, FaListUl, FaMinus, FaPause, FaPlay, FaPlus, FaXmark } from 'react-icons/fa6';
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

const PASSO_MS = 7000;
const GUIA_LARGURA = 384; // 22rem do guia + 1rem de margem de cada lado

function useTelaLarga() {
  const query = '(min-width: 1024px)';
  const [larga, setLarga] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setLarga(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return larga;
}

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

/**
 * Mapa de Lua Nova: a arte do mapa grande, com pinos numerados, um guia dos
 * lugares por cima (no computador) ou logo abaixo (no celular) e um passeio
 * que percorre a cidade sozinho.
 */
export default function MapaMundi() {
  const [params, setParams] = useSearchParams();
  const ativo = MAP_LOCATIONS.find((l) => l.id === params.get('lugar')) ?? null;
  const telaLarga = useTelaLarga();
  const [guiaAberto, setGuiaAberto] = useState(true);
  const [passeio, setPasseio] = useState(false);
  const guiaPorCima = telaLarga && guiaAberto;
  const camera = useMapCamera(MAP_W / MAP_H, guiaPorCima ? GUIA_LARGURA : 0);
  const frameRef = useRef(null);
  const guiaRef = useRef(null);
  const tituloRef = useRef(null);
  const listaRefs = useRef({});
  const focoPendente = useRef(null);
  const tela = useFullscreen(frameRef);
  const { viewportRef, handlers, flyTo, reset, zoomIn, zoomOut, wasDragged, cam, base, dragging, centerX } = camera;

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

  const mostrar = useCallback(
    (loc) => {
      setParams({ lugar: loc.id }, { replace: true });
      flyTo(loc.x, loc.y);
    },
    [setParams, flyTo],
  );

  const escolher = useCallback(
    (loc, origem) => {
      setPasseio(false);
      mostrar(loc);
      if (origem === 'pino') {
        if (telaLarga) {
          setGuiaAberto(true);
          return;
        }
        // No celular o guia fica logo embaixo do mapa: rola até ele se estiver fora da vista.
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
    [mostrar, telaLarga],
  );

  const voltar = useCallback(() => {
    setPasseio(false);
    if (ativo) focoPendente.current = ativo.id;
    setParams({}, { replace: true });
  }, [ativo, setParams]);

  // Passeio: anda sozinho pelos lugares, na ordem da lista, até a pessoa pausar ou mexer no mapa.
  useEffect(() => {
    if (!passeio) return undefined;
    const t = window.setTimeout(() => {
      const i = ativo ? MAP_LOCATIONS.indexOf(ativo) : -1;
      mostrar(MAP_LOCATIONS[(i + 1) % MAP_LOCATIONS.length]);
    }, PASSO_MS);
    return () => window.clearTimeout(t);
  }, [passeio, ativo, mostrar]);

  const alternarPasseio = () => {
    if (passeio) {
      setPasseio(false);
      return;
    }
    if (telaLarga) setGuiaAberto(true);
    mostrar(ativo ?? MAP_LOCATIONS[0]);
    setPasseio(true);
  };

  const onPino = useCallback(
    (loc) => {
      if (wasDragged()) return;
      escolher(loc, 'pino');
    },
    [wasDragged, escolher],
  );

  // Arrastar, apertar ou usar o teclado no mapa pausa o passeio.
  const visorHandlers = {
    ...handlers,
    onPointerDown: (e) => {
      setPasseio(false);
      handlers.onPointerDown(e);
    },
    onKeyDown: (e) => {
      if (e.target === e.currentTarget) setPasseio(false);
      handlers.onKeyDown(e);
    },
  };

  return (
    <div className="pt-4">
      <header className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <PaintBlob color="var(--fv-rosa-forte)" variant={1} className="pointer-events-none absolute -left-20 -top-16 -z-10 h-56 w-80" opacity={0.3} />
        <div className="max-w-3xl">
          <p className="fv-hand -rotate-1 text-3xl text-[var(--fv-limao)] sm:text-4xl">Cidade de Lua Nova</p>
          <h1 className="fv-display fv-title-shadow mt-3 text-[clamp(2.6rem,7vw,4.8rem)] text-[var(--fv-rosa-claro)]">
            O mapa de Lua Nova
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--fv-rosa-claro)]/90">
            Escondida numa dimensão própria no interior do Brasil, Lua Nova é a casa dos semideuses. Ninguém chega lá de carro
            ou de avião: é a própria cidade que escolhe quem entra. Por dentro, cada deus tem o seu bairro.
          </p>
        </div>
        <button type="button" onClick={alternarPasseio} aria-pressed={passeio} className="fv-btn fv-btn-ouro justify-self-start">
          {passeio ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
          {passeio ? 'Pausar o passeio' : 'Fazer o passeio pela cidade'}
        </button>
      </header>

      <section aria-label="Mapa" className="relative -mx-5 mt-12 sm:mx-0">
        <BrushStroke
          className="pointer-events-none absolute -bottom-8 -left-12 hidden h-24 w-[45%] opacity-70 sm:block"
          color="var(--fv-violeta)"
          width={64}
          d="M10 70 C 120 30, 260 100, 390 50"
        />
        <Compass className="pointer-events-none absolute -left-6 -top-10 z-30 hidden h-24 w-24 overflow-visible sm:block" />

        <div ref={frameRef} className={`mapa-frame ${tela.ativo ? 'is-cheia' : ''}`}>
          <div
            ref={viewportRef}
            className={`mapa-visor ${dragging ? 'is-arrastando' : ''} ${cam.zoom > MIN_ZOOM ? 'is-zoom' : ''}`}
            tabIndex={0}
            role="group"
            aria-roledescription="mapa"
            aria-label="Mapa de Lua Nova"
            aria-describedby="mapa-ajuda"
            {...visorHandlers}
          >
            <div
              className={`mapa-palco ${dragging ? '' : 'is-suave'}`}
              style={{
                left: centerX || '50%',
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
                  alt="Arte do mapa de Lua Nova: uma ilha coberta de mata, com bairros, ruas e a estrada da Entrada no sul. Os lugares marcados estão no guia dos lugares."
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

          {telaLarga && !guiaAberto && (
            <button type="button" onClick={() => setGuiaAberto(true)} className="mapa-abrir-guia">
              <FaListUl aria-hidden="true" /> Guia dos lugares
            </button>
          )}

          <aside
            ref={guiaRef}
            aria-label="Guia dos lugares"
            hidden={telaLarga && !guiaAberto}
            className="mapa-guia fv-scroll scroll-mt-6"
          >
            {telaLarga && (
              <button type="button" onClick={() => setGuiaAberto(false)} className="mapa-fechar-guia" aria-label="Esconder o guia" title="Esconder o guia">
                <FaXmark aria-hidden="true" />
              </button>
            )}
            {passeio && ativo && <div key={ativo.id} aria-hidden="true" className="mapa-progresso" style={{ animationDuration: `${PASSO_MS}ms` }} />}
            <PlaceGuide ref={tituloRef} lugares={MAP_LOCATIONS} ativo={ativo} onEscolher={(loc) => escolher(loc, 'guia')} onVoltar={voltar} listaRefs={listaRefs} />
          </aside>
        </div>

        <p id="mapa-ajuda" className="mx-5 mt-8 max-w-2xl text-[0.95rem] leading-relaxed text-[var(--fv-rosa-claro)]/85 sm:mx-0">
          Arraste para andar pelo mapa e toque num número para ler sobre o lugar. Para aproximar, use os botões, toque duas vezes,
          use dois dedos ou Ctrl com a rolagem do mouse. No teclado, selecione o mapa e use as setas, + e −.
        </p>
      </section>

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
