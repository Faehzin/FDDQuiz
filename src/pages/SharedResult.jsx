import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import ResultDetail from '../components/ResultDetail';
import ResultStat from '../components/ResultStat';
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
      className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center gap-12 py-6"
      variants={staggerContainer}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={fadeUp} className="text-center">
        <p className="fv-hand -rotate-1 text-3xl text-[var(--fv-limao)] sm:text-4xl">Te mandaram um resultado</p>
        <h1 className="fv-display fv-title-shadow mt-2 text-[clamp(2.4rem,6vw,4rem)] leading-[1.02] text-[var(--fv-rosa-claro)]">
          Um destino foi revelado
        </h1>
      </motion.div>

      <motion.div variants={fadeUp} className="w-full">
        <ResultDetail
          kicker={isGod ? 'Parente divino' : 'Organização'}
          entity={entity}
          subtitulo={isGod ? entity.dominio : entity.foco}
          imageSrc={(isGod ? godImageMap : orgImageMap)[entity.id]}
          sombra={isGod ? 'var(--fv-rosa-forte)' : 'var(--fv-violeta)'}
          anel={isGod ? 'var(--fv-limao)' : 'var(--fv-ciano)'}
        >
          <ResultStat tipoQuiz={tipoQuiz} entity={entity} />
        </ResultDetail>
      </motion.div>

      <motion.div variants={fadeUp} className="flex flex-col items-center gap-3 text-center">
        <p className="text-lg text-[var(--fv-rosa-claro)]/85">
          {isGod ? 'E você, de qual deus é filho?' : 'E você, de qual organização faria parte?'}
        </p>
        <Link
          to={quizPath}
          className="fv-btn fv-btn-ouro"
        >
          {isGod ? 'Descobrir meu parente divino' : 'Descobrir minha organização'}
        </Link>
        <Link
          to="/estatisticas"
          className="font-semibold text-[var(--fv-limao)] underline decoration-[var(--fv-rosa)] decoration-2 underline-offset-[6px] hover:text-[var(--fv-rosa-claro)]"
        >
          Ver o ranking dos jogadores
        </Link>
      </motion.div>
    </motion.div>
  );
}
