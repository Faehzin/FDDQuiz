import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PaintBlob } from '../components/fauve/Paint';
import { staggerContainer, fadeUp } from '../lib/motionVariants';

const QUIZZES = [
  {
    to: '/quiz/deuses',
    titulo: 'Qual seu parente divino?',
    descricao:
      'Descubra qual deus da mitologia grega originou o sangue dourado que percorre suas veias, dentre os 15 disponíveis no sistema de Filhos do Destino.',
    cta: 'Descobrir meu deus',
    cor: 'var(--fv-limao)',
    sombra: 'var(--fv-rosa-forte)',
    tilt: '-1deg',
  },
  {
    to: '/quiz/organizacoes',
    titulo: 'Qual organização você integraria?',
    descricao:
      'Semideuses nunca caminham sozinhos, mas também não vão se prender à pessoas que odeiam. Descubra qual organização do mundo de Pandora mais combina com você!',
    cta: 'Descobrir minha organização',
    cor: 'var(--fv-ciano)',
    sombra: 'var(--fv-violeta)',
    tilt: '1deg',
  },
];

export default function Home() {
  return (
    <motion.div className="flex flex-1 flex-col" variants={staggerContainer} initial="hidden" animate="show">
      <div className="relative mt-6 max-w-3xl">
        <PaintBlob
          color="var(--fv-rosa-forte)"
          variant={2}
          className="pointer-events-none absolute -left-16 -top-10 -z-10 h-56 w-80"
          opacity={0.35}
        />
        <motion.h1
          variants={fadeUp}
          className="fv-display fv-title-shadow text-[clamp(2.3rem,6vw,4.2rem)] leading-[1.02] text-[var(--fv-rosa-claro)]"
        >
          Para todo Semideus, existe um destino pré-determinado. Descubra o seu!
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--fv-rosa-claro)]/85 sm:text-lg"
        >
          Em um mundo onde a mitologia grega é real, filhos de deuses com mortais caminham
          pela terra de Pandora e enfrentam diversos desafios. Aqui, o mundo INTEIRO sabe sobre a existência
          dos deuses, obrigando a humanidade a se adaptar à nova realidade. Descubra qual seria seu Parente Divino em
          Filhos do Destino, além de qual organização você defenderia, com base na sua personalidade e seus ideais!
        </motion.p>
      </div>

      <div className="mt-12 grid w-full gap-8 md:grid-cols-2">
        {QUIZZES.map((quiz, i) => (
          <motion.div
            key={quiz.to}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.35 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link
              to={quiz.to}
              className="fv-card group flex h-full flex-col bg-[var(--fv-rosa-claro)] p-7 text-[var(--fv-ultramar)] sm:p-9"
              style={{ '--fv-c': quiz.sombra, '--fv-s': quiz.sombra, '--fv-tilt': quiz.tilt }}
            >
              <span aria-hidden="true" className="block h-3 w-16 rounded-full" style={{ background: quiz.cor }} />
              <h2 className="fv-display mt-5 text-3xl leading-tight sm:text-[2.1rem]">{quiz.titulo}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-[var(--fv-ultramar)]/80">{quiz.descricao}</p>
              <span className="fv-btn fv-btn-ultramar mt-7 self-start !px-6 !py-3 text-sm">{quiz.cta}</span>
            </Link>
          </motion.div>
        ))}
      </div>

      <motion.p variants={fadeUp} className="mt-12 text-center">
        <Link
          to="/resultado"
          className="font-semibold text-[var(--fv-limao)] underline decoration-[var(--fv-rosa)] decoration-2 underline-offset-[6px] hover:text-[var(--fv-rosa-claro)]"
        >
          Já respondi — ver meu resultado
        </Link>
      </motion.p>
      <motion.p variants={fadeUp} className="mt-4 text-center">
        <Link
          to="/estatisticas"
          className="font-semibold text-[var(--fv-limao)] underline decoration-[var(--fv-rosa)] decoration-2 underline-offset-[6px] hover:text-[var(--fv-rosa-claro)]"
        >
          Ver o ranking dos jogadores
        </Link>
      </motion.p>
    </motion.div>
  );
}
