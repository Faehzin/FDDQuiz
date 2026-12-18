import { motion } from 'framer-motion';

const DOTS = ['var(--fv-rosa)', 'var(--fv-ciano)', 'var(--fv-limao)', 'var(--fv-violeta)', 'var(--fv-rosa-forte)', 'var(--fv-ouro)'];

/** Barra de progresso pintada. */
export function FauveProgress({ current, total }) {
  const percent = Math.round((current / total) * 100);
  return (
    <div className="mt-6">
      <div className="flex items-baseline justify-between text-sm text-[var(--fv-rosa-claro)]/85">
        <span>
          Pergunta {current} de {total}
        </span>
      </div>
      <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[var(--fv-rosa-claro)]/15" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={current} aria-label="Progresso do quiz">
        <div
          className="h-full rounded-full transition-[width] duration-500"
          style={{ width: `${percent}%`, background: 'linear-gradient(90deg, var(--fv-rosa-forte), var(--fv-ouro) 55%, var(--fv-limao))' }}
        />
      </div>
    </div>
  );
}

/** Pergunta num cartão de papel, com as respostas uma embaixo da outra. */
export function FauveQuestion({ questionNumber, titulo, opcoes, onSelect }) {
  return (
    <motion.div
      key={questionNumber}
      initial={{ opacity: 0, y: 24, rotate: 1.5 }}
      animate={{ opacity: 1, y: 0, rotate: -0.5 }}
      exit={{ opacity: 0, y: -16, rotate: -1.5 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fv-card mt-8 bg-[var(--fv-rosa-claro)] p-6 text-[var(--fv-ultramar)] sm:p-10"
      style={{ '--fv-c': 'var(--fv-ciano)', '--fv-s': questionNumber % 2 ? 'var(--fv-rosa-forte)' : 'var(--fv-ciano)' }}
    >
      <h1 className="fv-display text-[clamp(1.6rem,4.2vw,2.4rem)] leading-tight">{titulo}</h1>
      <div className="mt-8 flex flex-col gap-3">
        {opcoes.map((opcao, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onSelect(opcao)}
            className="fv-option group flex w-full items-center gap-4 rounded-2xl border-[1.5px] border-[var(--fv-ultramar)]/25 bg-white/60 px-4 py-3.5 text-left text-base font-medium leading-snug sm:px-5 sm:text-lg"
            style={{ '--fv-dot': DOTS[i % DOTS.length] }}
          >
            <span aria-hidden="true" className="h-4 w-4 shrink-0 rounded-full" style={{ background: 'var(--fv-dot)' }} />
            {opcao.texto}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
