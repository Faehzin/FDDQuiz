import { useState } from 'react';
import { FaWhatsapp, FaLink } from 'react-icons/fa6';
import { resultUrl } from '../lib/resultLinks';

/** Botões para mandar o link próprio do resultado (com prévia no WhatsApp). */
export default function ResultLinkShare({ kind, entity }) {
  const [copied, setCopied] = useState(false);
  const url = resultUrl(kind, entity.id);
  const texto =
    kind === 'deus'
      ? `Meu parente divino em Filhos do Destino é ${entity.nome}! Descubra o seu:`
      : `Minha organização em Filhos do Destino é ${entity.nome}! Descubra a sua:`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copie o link do seu resultado:', url);
    }
  }

  return (
    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${texto} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fv-btn fv-btn-ouro !px-5 !py-2.5 text-sm"
      >
        <FaWhatsapp className="h-4 w-4" />
        Mandar no WhatsApp
      </a>
      <button
        type="button"
        onClick={copyLink}
        className="fv-btn fv-btn-linha !px-5 !py-2.5 text-sm text-[var(--fv-ultramar)]"
      >
        <FaLink className="h-3.5 w-3.5" />
        {copied ? 'Link copiado!' : 'Copiar link'}
      </button>
    </div>
  );
}
