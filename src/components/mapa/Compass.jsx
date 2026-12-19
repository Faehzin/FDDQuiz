/** Rosa dos ventos pintada em código, com as cores da landing. */
export default function Compass({ className = '' }) {
  const ponta = (rot, cor) => (
    <path d="M50 6 L57 50 L50 44 L43 50 Z" fill={cor} transform={`rotate(${rot} 50 50)`} />
  );
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={className}>
      <circle cx="50" cy="50" r="30" fill="none" stroke="var(--fv-rosa-claro)" strokeWidth="1.4" strokeDasharray="1.5 4" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="var(--fv-ciano)" strokeWidth="1" opacity="0.8" />
      {ponta(45, 'var(--fv-ciano)')}
      {ponta(135, 'var(--fv-rosa)')}
      {ponta(225, 'var(--fv-ciano)')}
      {ponta(315, 'var(--fv-rosa)')}
      <g transform="scale(1.25) translate(-10 -10)">
        {ponta(90, 'var(--fv-rosa-claro)')}
        {ponta(180, 'var(--fv-rosa-claro)')}
        {ponta(270, 'var(--fv-rosa-claro)')}
        {ponta(0, 'var(--fv-limao)')}
      </g>
      <circle cx="50" cy="50" r="4" fill="var(--fv-ultramar)" stroke="var(--fv-limao)" strokeWidth="1.5" />
      <text x="50" y="-2" textAnchor="middle" fontFamily="Gloock, Georgia, serif" fontSize="15" fill="var(--fv-limao)">
        N
      </text>
    </svg>
  );
}
