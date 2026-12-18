import { useCardImage } from '../hooks/useCardImage';
import ShareCard from './ShareCard';
import ShareButtons from './ShareButtons';
import { resultUrl } from '../lib/resultLinks';

/** Combina o card compartilhável, o download e os botões de rede social. */
export default function ShareSection({ god, org }) {
  const { cardRef, generating, error, generateFile, download } = useCardImage();

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <ShareCard ref={cardRef} god={god} org={org} />

      <button
        type="button"
        onClick={download}
        disabled={generating}
        className="fv-btn fv-btn-ouro disabled:opacity-50"
      >
        {generating ? 'Gerando...' : 'Baixar card'}
      </button>

      <ShareButtons generateFile={generateFile} download={download} shareUrl={resultUrl('deus', god.id)} />

      {error && (
        <p className="text-sm text-[var(--fv-rosa-claro)]/80">
          Não foi possível gerar a imagem agora — tente novamente.
        </p>
      )}
    </div>
  );
}
