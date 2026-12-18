import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import EntityImage from '../components/EntityImage';
import { fetchResultCounts } from '../lib/supabaseClient';
import { godImageMap, orgImageMap } from '../lib/assetImages';
import { RESULT_KINDS, resultPath } from '../lib/resultLinks';
import { staggerContainer, fadeUp } from '../lib/motionVariants';

const TABS = [
  { kind: 'deus', label: 'Parentes divinos', images: godImageMap, subtitulo: (e) => e.dominio, sombra: 'var(--fv-rosa-forte)', barra: 'var(--fv-limao)' },
  { kind: 'organizacao', label: 'Organizações', images: orgImageMap, subtitulo: (e) => e.foco, sombra: 'var(--fv-violeta)', barra: 'var(--fv-ciano)' },
];

function formatPercent(percent) {
  if (percent > 0 && percent < 1) return '<1%';
  return `${percent.toFixed(1).replace('.', ',')}%`;
}

function formatNumber(n) {
  return n.toLocaleString('pt-BR');
}

/** Junta as contagens do banco com a lista de deuses/organizações, do mais comum ao mais raro. */
function buildRanking(entities, data) {
  return entities
    .map((entity) => {
      const count = data.counts[entity.id] ?? 0;
      return { entity, count, percent: (count / data.total) * 100 };
    })
    .sort((a, b) => b.count - a.count);
}

/**
 * /estatisticas — ranking de todos os resultados dos dois quizzes,
 * calculado pela função quiz_result_counts do Supabase.
 */
export default function Estatisticas() {
  const [active, setActive] = useState('deus');
  const [results, setResults] = useState({});

  useEffect(() => {
    let alive = true;
    for (const tab of TABS) {
      const { tipoQuiz } = RESULT_KINDS[tab.kind];
      fetchResultCounts(tipoQuiz).then((data) => {
        if (alive) setResults((prev) => ({ ...prev, [tab.kind]: data ?? 'erro' }));
      });
    }
    return () => {
      alive = false;
    };
  }, []);

  const tab = TABS.find((t) => t.kind === active);
  const data = results[active];
  const ranking = data && data !== 'erro' ? buildRanking(RESULT_KINDS[active].entities, data) : null;
  const top = ranking?.[0]?.count || 1;

  return (
    <motion.div
      className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center gap-10 py-6"
      variants={staggerContainer}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={fadeUp} className="text-center">
        <p className="fv-hand -rotate-1 text-3xl text-[var(--fv-limao)] sm:text-4xl">Ranking dos jogadores</p>
        <h1 className="fv-display fv-title-shadow mt-2 text-[clamp(2.4rem,6vw,4rem)] leading-[1.02] text-[var(--fv-rosa-claro)]">
          Os destinos mais revelados
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[var(--fv-rosa-claro)]/85 sm:text-lg">
          Quantos jogadores caíram em cada parente divino e em cada organização, do mais comum ao mais raro.
        </p>
      </motion.div>

      <motion.div variants={fadeUp} role="tablist" className="flex gap-2 rounded-full border-2 border-[var(--fv-rosa-claro)]/40 p-1">
        {TABS.map((t) => (
          <button
            key={t.kind}
            type="button"
            role="tab"
            aria-selected={active === t.kind}
            onClick={() => setActive(t.kind)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition sm:px-6 ${
              active === t.kind
                ? 'bg-[var(--fv-limao)] text-[var(--fv-ultramar)]'
                : 'text-[var(--fv-rosa-claro)]/85 hover:text-[var(--fv-limao)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </motion.div>

      <motion.div
        variants={fadeUp}
        className="fv-card w-full bg-[var(--fv-rosa-claro)] p-5 text-[var(--fv-ultramar)] sm:p-8"
        style={{ '--fv-c': tab.sombra, '--fv-s': tab.sombra, '--fv-tilt': '-0.4deg' }}
      >
        <div>
          {!data && <p className="py-10 text-center text-[var(--fv-ultramar)]/70">Consultando os oráculos…</p>}

          {data === 'erro' && (
            <p className="py-10 text-center text-[var(--fv-ultramar)]/70">
              Não deu pra carregar as estatísticas agora. Tente de novo daqui a pouco.
            </p>
          )}

          {ranking && (
            <>
              <p className="fv-hand mb-5 -rotate-1 text-center text-2xl text-[var(--fv-violeta)]">
                {formatNumber(data.total)} resultados revelados
              </p>
              <ol className="flex flex-col gap-2">
                {ranking.map(({ entity, count, percent }, i) => (
                  <li key={entity.id}>
                    <Link
                      to={resultPath(active, entity.id)}
                      className="flex items-center gap-3 rounded-2xl px-2 py-2 transition hover:bg-[var(--fv-rosa)]/15 sm:gap-4 sm:px-3"
                    >
                      <span className="w-6 shrink-0 text-right fv-display text-lg text-[var(--fv-rosa-forte)]">{i + 1}</span>
                      <EntityImage
                        src={tab.images[entity.id]}
                        nome={entity.nome}
                        className="h-10 w-10 shrink-0 rounded-full border-2 border-[var(--fv-ultramar)] bg-white object-cover text-sm sm:h-12 sm:w-12"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <p className="fv-display truncate text-lg leading-tight sm:text-xl">{entity.nome}</p>
                          <p className="fv-display shrink-0 text-lg leading-tight">
                            {formatPercent(percent)}
                          </p>
                        </div>
                        <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[var(--fv-ultramar)]/10">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: tab.barra }}
                            initial={{ width: 0 }}
                            animate={{ width: `${(count / top) * 100}%` }}
                            transition={{ duration: 0.6, delay: 0.05 * i }}
                          />
                        </div>
                        <p className="mt-1 truncate text-xs text-[var(--fv-ultramar)]/65">
                          {tab.subtitulo(entity)} · {formatNumber(count)} {count === 1 ? 'jogador' : 'jogadores'}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="flex flex-col items-center gap-3 text-center">
        <p className="text-lg text-[var(--fv-rosa-claro)]/85">Ainda não sabe o seu?</p>
        <Link
          to={RESULT_KINDS[active].quizPath}
          className="fv-btn fv-btn-ouro"
        >
          {active === 'deus' ? 'Descobrir meu parente divino' : 'Descobrir minha organização'}
        </Link>
      </motion.div>
    </motion.div>
  );
}
