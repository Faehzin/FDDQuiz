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
    <p className="mt-5 rounded-full border border-fdd-gold-dark/40 bg-fdd-gold/10 px-4 py-1.5 text-sm text-fdd-ink/80">
      <span className="font-display font-semibold text-fdd-gold-dark">{formatPercent(stat.percent)}</span> {texto}
    </p>
  );
}
