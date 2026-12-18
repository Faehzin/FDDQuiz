import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import GreekFrame from '../components/GreekFrame';
import LaurelDivider from '../components/LaurelDivider';
import EntityImage from '../components/EntityImage';
import { fetchResultCounts } from '../lib/supabaseClient';
import { godImageMap, orgImageMap } from '../lib/assetImages';
import { RESULT_KINDS, resultPath } from '../lib/resultLinks';
import { staggerContainer, fadeUp } from '../lib/motionVariants';

const TABS = [
  { kind: 'deus', label: 'Parentes divinos', images: godImageMap, subtitulo: (e) => e.dominio },
  { kind: 'organizacao', label: 'Organizações', images: orgImageMap, subtitulo: (e) => e.foco },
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
      className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center gap-8 py-8"
      variants={staggerContainer}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={fadeUp} className="text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-fdd-gold-light">Estatísticas</p>
        <h1 className="mt-3 font-display text-3xl text-fdd-cream fdd-glow-text sm:text-4xl">
          Os destinos mais revelados
        </h1>
        <LaurelDivider className="mx-auto mt-4 h-6 w-40 text-fdd-gold" />
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-fdd-cream-dark">
          Quantos jogadores caíram em cada parente divino e em cada organização, do mais comum ao mais raro.
        </p>
      </motion.div>

      <motion.div variants={fadeUp} role="tablist" className="flex gap-2 rounded-full bg-black/25 p-1">
        {TABS.map((t) => (
          <button
            key={t.kind}
            type="button"
            role="tab"
            aria-selected={active === t.kind}
            onClick={() => setActive(t.kind)}
            className={`rounded-full px-4 py-1.5 font-display text-sm transition sm:px-5 ${
              active === t.kind ? 'bg-fdd-gold text-fdd-ink' : 'text-fdd-cream-dark hover:text-fdd-gold-light'
            }`}
          >
            {t.label}
          </button>
        ))}
      </motion.div>

      <motion.div
        variants={fadeUp}
        className="relative w-full overflow-hidden rounded-3xl bg-fdd-cream p-5 text-fdd-ink shadow-2xl shadow-black/50 sm:p-8"
      >
        <GreekFrame thickness={10} tile={22} className="text-fdd-gold" />
        <div className="relative z-10">
          {!data && <p className="py-10 text-center text-sm text-fdd-ink/70">Consultando os oráculos…</p>}

          {data === 'erro' && (
            <p className="py-10 text-center text-sm text-fdd-ink/70">
              Não deu pra carregar as estatísticas agora. Tente de novo daqui a pouco.
            </p>
          )}

          {ranking && (
            <>
              <p className="mb-4 text-center text-xs uppercase tracking-[0.25em] text-fdd-gold-dark">
                {formatNumber(data.total)} resultados revelados
              </p>
              <ol className="flex flex-col gap-2">
                {ranking.map(({ entity, count, percent }, i) => (
                  <li key={entity.id}>
                    <Link
                      to={resultPath(active, entity.id)}
                      className="flex items-center gap-3 rounded-2xl px-2 py-2 transition hover:bg-fdd-gold/10 sm:gap-4 sm:px-3"
                    >
                      <span className="w-6 shrink-0 text-right font-display text-sm text-fdd-gold-dark">{i + 1}</span>
                      <EntityImage
                        src={tab.images[entity.id]}
                        nome={entity.nome}
                        className="h-10 w-10 shrink-0 rounded-full border-2 border-fdd-gold object-cover text-sm sm:h-12 sm:w-12"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <p className="truncate font-display text-base text-fdd-ink sm:text-lg">{entity.nome}</p>
                          <p className="shrink-0 font-display text-sm font-semibold text-fdd-gold-dark">
                            {formatPercent(percent)}
                          </p>
                        </div>
                        <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-fdd-ink/10">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-fdd-gold-dark to-fdd-gold"
                            initial={{ width: 0 }}
                            animate={{ width: `${(count / top) * 100}%` }}
                            transition={{ duration: 0.6, delay: 0.05 * i }}
                          />
                        </div>
                        <p className="mt-1 truncate text-xs text-fdd-ink/60">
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
        <p className="text-sm text-fdd-cream-dark">Ainda não sabe o seu?</p>
        <Link
          to={RESULT_KINDS[active].quizPath}
          className="rounded-full border-2 border-fdd-gold-dark bg-fdd-gold px-6 py-2 font-display text-sm text-fdd-ink transition hover:bg-fdd-gold-light"
        >
          {active === 'deus' ? 'Descobrir meu parente divino' : 'Descobrir minha organização'}
        </Link>
      </motion.div>
    </motion.div>
  );
}
