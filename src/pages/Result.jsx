import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useResults } from '../context/ResultsContext';
import ResultDetail from '../components/ResultDetail';
import ShareSection from '../components/ShareSection';
import ResultStat from '../components/ResultStat';
import ResultLinkShare from '../components/ResultLinkShare';
import { godImageMap, orgImageMap } from '../lib/assetImages';
import { staggerContainer, fadeUp } from '../lib/motionVariants';

export default function Result() {
  const { godResult, orgResult } = useResults();

  if (!godResult && !orgResult) {
    return (
      <motion.div
        className="mx-auto flex max-w-lg flex-1 flex-col items-center justify-center gap-6 text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="show"
      >
        <motion.h1 variants={fadeUp} className="fv-display fv-title-shadow text-[clamp(2rem,5vw,3rem)] leading-tight text-[var(--fv-rosa-claro)]">
          Você ainda não descobriu o destino que as Moiras traçaram para você!
        </motion.h1>
        <motion.p variants={fadeUp} className="text-lg text-[var(--fv-rosa-claro)]/85">
          Responda a um dos quizzes para revelar seu resultado abaixo.
        </motion.p>
        <motion.div variants={fadeUp} className="flex flex-col gap-3 sm:flex-row">
          <Link
            to="/quiz/deuses"
            className="fv-btn fv-btn-ouro"
          >
            Fazer quiz de Parentes Divinos
          </Link>
          <Link
            to="/quiz/organizacoes"
            className="fv-btn fv-btn-ouro"
          >
            Fazer quiz das organizações
          </Link>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center gap-12 py-6"
      variants={staggerContainer}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={fadeUp} className="text-center">
        <p className="fv-hand -rotate-1 text-3xl text-[var(--fv-limao)] sm:text-4xl">Seu destino</p>
        <h1 className="fv-display fv-title-shadow mt-2 text-[clamp(2.4rem,6vw,4rem)] leading-[1.02] text-[var(--fv-rosa-claro)]">
          O que os fios revelam
        </h1>
      </motion.div>

      {godResult && (
        <motion.div variants={fadeUp} className="w-full">
          <ResultDetail
            kicker="Seu parente divino"
            entity={godResult.entity}
            subtitulo={godResult.entity.dominio}
            imageSrc={godImageMap[godResult.entity.id]}
            retryTo="/quiz/deuses"
            retryLabel="Refazer este quiz"
          >
            <ResultStat tipoQuiz="deuses" entity={godResult.entity} />
            <ResultLinkShare kind="deus" entity={godResult.entity} />
          </ResultDetail>
        </motion.div>
      )}

      {orgResult && (
        <motion.div variants={fadeUp} className="w-full">
          <ResultDetail
            kicker="Sua organização"
            entity={orgResult.entity}
            subtitulo={orgResult.entity.foco}
            imageSrc={orgImageMap[orgResult.entity.id]}
            sombra="var(--fv-violeta)"
            anel="var(--fv-ciano)"
            retryTo="/quiz/organizacoes"
            retryLabel="Refazer este quiz"
          >
            <ResultStat tipoQuiz="organizacoes" entity={orgResult.entity} />
            <ResultLinkShare kind="organizacao" entity={orgResult.entity} />
          </ResultDetail>
        </motion.div>
      )}

      {!godResult && (
        <motion.div variants={fadeUp}>
          <Link
            to="/quiz/deuses"
            className="font-semibold text-[var(--fv-limao)] underline decoration-[var(--fv-rosa)] decoration-2 underline-offset-[6px] hover:text-[var(--fv-rosa-claro)]"
          >
            Ainda falta descobrir seu parente divino →
          </Link>
        </motion.div>
      )}
      {!orgResult && (
        <motion.div variants={fadeUp}>
          <Link
            to="/quiz/organizacoes"
            className="font-semibold text-[var(--fv-limao)] underline decoration-[var(--fv-rosa)] decoration-2 underline-offset-[6px] hover:text-[var(--fv-rosa-claro)]"
          >
            Ainda falta descobrir sua organização →
          </Link>
        </motion.div>
      )}

      {godResult && orgResult && (
        <motion.div variants={fadeUp} className="w-full pt-4">
          <p className="fv-hand mb-8 rotate-1 text-center text-3xl text-[var(--fv-limao)]">Card compartilhável</p>
          <ShareSection god={godResult.entity} org={orgResult.entity} />
        </motion.div>
      )}

      <motion.div variants={fadeUp}>
        <Link
          to="/mapa"
          viewTransition
          className="font-semibold text-[var(--fv-limao)] underline decoration-[var(--fv-rosa)] decoration-2 underline-offset-[6px] hover:text-[var(--fv-rosa-claro)]"
        >
          Explorar o mapa de Lua Nova →
        </Link>
      </motion.div>
    </motion.div>
  );
}
