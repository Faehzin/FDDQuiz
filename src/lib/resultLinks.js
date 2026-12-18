import { GODS } from '../data/gods.js';
import { ORGANIZATIONS } from '../data/orgs.js';

/**
 * Links próprios por resultado: /resultado/deus/{id} e /resultado/organizacao/{id}.
 * O id vai em minúsculas na URL (ex: "Lua-nova" vira "lua-nova").
 *
 * O build (plugin em vite.config.js) gera um HTML estático para cada um desses
 * caminhos com as tags Open Graph certas e a imagem em public/og/{tipo}/{slug}.png,
 * porque o WhatsApp e as redes não rodam JavaScript para ler a prévia.
 */
export const RESULT_KINDS = {
  deus: { tipoQuiz: 'deuses', entities: GODS, quizPath: '/quiz/deuses' },
  organizacao: { tipoQuiz: 'organizacoes', entities: ORGANIZATIONS, quizPath: '/quiz/organizacoes' },
};

export function resultSlug(id) {
  return String(id).toLowerCase();
}

export function resultPath(kind, id) {
  return `/resultado/${kind}/${resultSlug(id)}`;
}

export function findResult(kind, slug) {
  const config = RESULT_KINDS[kind];
  if (!config || !slug) return null;
  return config.entities.find((entity) => resultSlug(entity.id) === slug.toLowerCase()) ?? null;
}

/** URL absoluta do resultado no site em que a pessoa está (produção ou prévia). */
export function resultUrl(kind, id) {
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://www.filhosdodestino.app';
  return `${origin}${resultPath(kind, id)}`;
}
