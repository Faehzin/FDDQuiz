import '../styles/fauve.css';
import { useChaos } from '../lib/useChaos';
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
  const chaos = useChaos();
  return (
    <div className="fv min-h-svh" data-chaos={chaos ? 'on' : 'off'}>
      <FauveDefs />
      <FauveNav />
      <main>
        <FauveHero />
        <PaintBand to="var(--fv-top-day)" />
        <UniversoSection />
        <PaintBand to="var(--fv-top-sunset)" flip />
        <MundoSection />
        <PaintBand to="var(--fv-top-day)" />
        <QuizSection />
        <PaintBand to="var(--fv-top-sea)" flip />
        <CampanhaSection />
        <PaintBand to="var(--fv-top-night)" />
      </main>
      <FauveFooter />
    </div>
  );
}
