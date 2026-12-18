import { forwardRef } from 'react';
import Tilt from 'react-parallax-tilt';
import EntityImage from './EntityImage';
import { godImageMap, orgImageMap } from '../lib/assetImages';

function EntityMedallion({ kicker, entity, imageSrc, anel }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-24 w-24 sm:h-28 sm:w-28">
        <span aria-hidden="true" className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-full" style={{ background: anel }} />
        <EntityImage
          src={imageSrc}
          nome={entity.nome}
          className="relative h-full w-full rounded-full border-[3px] border-[var(--fv-ultramar)] bg-white object-cover"
        />
      </div>
      <div>
        <p className="text-xs font-semibold text-[var(--fv-rosa-forte)]">{kicker}</p>
        <p className="fv-display text-xl leading-tight sm:text-2xl">{entity.nome}</p>
      </div>
    </div>
  );
}

/**
 * Card compartilhável combinando deus + organização, no papel pintado da landing.
 * `ref` aponta para o nó capturado por html-to-image — deve ficar no
 * conteúdo plano do card, não no wrapper de tilt (que aplica transform).
 */
const ShareCard = forwardRef(function ShareCard({ god, org }, ref) {
  return (
    <Tilt
      tiltMaxAngleX={8}
      tiltMaxAngleY={8}
      perspective={1200}
      scale={1.02}
      transitionSpeed={1200}
      className="mx-auto w-full max-w-md sm:max-w-lg"
    >
      <div className="rounded-[28px] shadow-[9px_9px_0_var(--fv-ciano)]">
        <div
          ref={ref}
          className="relative overflow-hidden rounded-[28px] border-2 border-[var(--fv-rosa-forte)] p-8 text-center text-[var(--fv-ultramar)] sm:p-10"
          style={{
            background:
              'radial-gradient(40% 45% at 0% 0%, rgba(255,232,31,0.55), transparent 70%), radial-gradient(45% 50% at 100% 100%, rgba(255,133,192,0.55), transparent 70%), radial-gradient(35% 40% at 100% 0%, rgba(0,229,255,0.35), transparent 70%), #fff0f7',
          }}
        >
          <p className="fv-display text-lg">
            Filhos <span className="text-[var(--fv-rosa-forte)]">do</span> Destino
          </p>
          <p className="fv-hand mt-1 -rotate-1 text-4xl text-[var(--fv-violeta)] sm:text-5xl">Meu resultado</p>

          <div className="mt-8 flex items-center justify-center gap-6 sm:gap-10">
            {god && (
              <EntityMedallion kicker="Parente divino" entity={god} imageSrc={godImageMap[god.id]} anel="var(--fv-limao)" />
            )}
            {god && org && <span className="fv-hand text-4xl text-[var(--fv-rosa-forte)]">&</span>}
            {org && (
              <EntityMedallion kicker="Organização" entity={org} imageSrc={orgImageMap[org.id]} anel="var(--fv-ciano)" />
            )}
          </div>
        </div>
      </div>
    </Tilt>
  );
});

export default ShareCard;
