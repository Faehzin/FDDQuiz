import '../styles/fauve.css';
import { FauveDefs, PaintBand } from '../components/fauve/Paint';
import FauveNav from '../components/fauve/FauveNav';
import FauveHero from '../components/fauve/FauveHero';
import UniversoSection from '../components/fauve/UniversoSection';
import MundoSection from '../components/fauve/MundoSection';
import QuizSection from '../components/fauve/QuizSection';
import CampanhaSection from '../components/fauve/CampanhaSection';
import FauveFooter from '../components/fauve/FauveFooter';

/**
 * Landing "Fauvismo Digital": saturada, solar, contraste alto e sombras
 * sempre coloridas. As cores e os efeitos ficam em src/styles/fauve.css; os
 * textos e links em src/data/landing.js. A landing antiga (tema verde e
 * dourado) continua em src/components/landing/, sem uso por enquanto.
 */
export default function Landing() {
  return (
    <div className="fv min-h-svh">
      <FauveDefs />
      <FauveNav />
      <main>
        <FauveHero />
        <PaintBand from="#3a0f8f" to="var(--fv-rosa-claro)" />
        <UniversoSection />
        <PaintBand from="var(--fv-rosa-claro)" to="#ff5fae" flip />
        <MundoSection />
        <PaintBand from="#8a2be2" to="var(--fv-rosa-claro)" />
        <QuizSection />
        <PaintBand from="var(--fv-rosa-claro)" to="#00b8e6" flip />
        <CampanhaSection />
        <PaintBand from="var(--fv-ultramar-fundo)" to="#2a16a0" />
      </main>
      <FauveFooter />
    </div>
  );
}
