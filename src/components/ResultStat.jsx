import { useEffect, useState } from 'react';
import { fetchResultShare } from '../lib/supabaseClient';

function formatPercent(percent) {
  if (percent > 0 && percent < 1) return 'Menos de 1%';
  return `${Math.round(percent)}%`;
}

/**
 * Linha "12% dos jogadores são filhos de Atena", calculada a partir de
 * quiz_results. Some sem aviso quando o banco não responde.
 */
export default function ResultStat({ tipoQuiz, entity }) {
  const [state, setState] = useState({ key: null, stat: null });
  const key = `${tipoQuiz}:${entity.id}`;

  useEffect(() => {
    let active = true;
    fetchResultShare(tipoQuiz, entity.id).then((stat) => {
      if (active) setState({ key, stat });
    });
    return () => {
      active = false;
    };
  }, [key, tipoQuiz, entity.id]);

  const stat = state.key === key ? state.stat : null;
  if (!stat) return null;

  const texto =
    tipoQuiz === 'deuses'
      ? `dos jogadores são filhos de ${entity.nome}`
      : `dos jogadores também caíram em ${entity.nome}`;

  return (
    <p className="mt-6 inline-flex items-baseline gap-2 rounded-full bg-[var(--fv-limao)] px-5 py-2 text-sm font-medium text-[var(--fv-ultramar)] shadow-[4px_4px_0_var(--fv-ciano)]">
      <span className="fv-display text-xl leading-none">{formatPercent(stat.percent)}</span> {texto}
    </p>
  );
}
