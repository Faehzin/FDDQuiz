import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import ResultDetail from '../components/ResultDetail';
import ResultStat from '../components/ResultStat';
import LaurelDivider from '../components/LaurelDivider';
import { godImageMap, orgImageMap } from '../lib/assetImages';
import { RESULT_KINDS, findResult } from '../lib/resultLinks';
import { staggerContainer, fadeUp } from '../lib/motionVariants';

/**
 * Página aberta por quem recebe um link de resultado
 * (/resultado/deus/atena, /resultado/organizacao/lua-nova).
 */
export default function SharedResult() {
  const { kind, slug } = useParams();
  const entity = findResult(kind, slug);

  if (!entity) return <Navigate to="/quizes" replace />;

  const { tipoQuiz, quizPath } = RESULT_KINDS[kind];
  const isGod = kind === 'deus';

  return (
    <motion.div
      className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center gap-10 py-8"
      variants={staggerContainer}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={fadeUp} className="text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-fdd-gold-light">Te mandaram um resultado</p>
        <h1 className="mt-3 font-display text-3xl text-fdd-cream fdd-glow-text sm:text-4xl">
          Um destino foi revelado
        </h1>
        <LaurelDivider className="mx-auto mt-4 h-6 w-40 text-fdd-gold" />
      </motion.div>

      <motion.div variants={fadeUp} className="w-full">
        <ResultDetail
          kicker={isGod ? 'Parente divino' : 'Organização'}
          entity={entity}
          subtitulo={isGod ? entity.dominio : entity.foco}
          imageSrc={(isGod ? godImageMap : orgImageMap)[entity.id]}
        >
          <ResultStat tipoQuiz={tipoQuiz} entity={entity} />
        </ResultDetail>
      </motion.div>

      <motion.div variants={fadeUp} className="flex flex-col items-center gap-3 text-center">
        <p className="text-sm text-fdd-cream-dark">
          {isGod ? 'E você, de qual deus é filho?' : 'E você, de qual organização faria parte?'}
        </p>
        <Link
          to={quizPath}
          className="rounded-full border-2 border-fdd-gold-dark bg-fdd-gold px-6 py-2 font-display text-sm text-fdd-ink transition hover:bg-fdd-gold-light"
        >
          {isGod ? 'Descobrir meu parente divino' : 'Descobrir minha organização'}
        </Link>
        <Link
          to="/estatisticas"
          className="text-xs uppercase tracking-[0.2em] text-fdd-cream-dark underline decoration-fdd-gold-dark underline-offset-4 hover:text-fdd-gold-light"
        >
          Ver o ranking dos jogadores
        </Link>
      </motion.div>
    </motion.div>
  );
}
