import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../../lib/motionVariants';

/** Bloco que entra ao aparecer na tela (uma vez). */
export function Reveal({ as = 'div', className = '', children, amount = 0.25 }) {
  const M = motion[as] ?? motion.div;
  return (
    <M className={className} variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount }}>
      {children}
    </M>
  );
}

export function Item({ as = 'div', className = '', children, style }) {
  const M = motion[as] ?? motion.div;
  return (
    <M className={className} style={style} variants={fadeUp}>
      {children}
    </M>
  );
}

/** Cartão com borda fina e sombra colorida; `tilt` inclina um pouco, como papel colado. */
export function Card({ className = '', style, tilt = 0, children }) {
  return (
    <Item className="h-full">
      <div className={`fv-card h-full ${className}`} style={{ ...style, '--fv-tilt': `${tilt}deg` }}>
        {children}
      </div>
    </Item>
  );
}
