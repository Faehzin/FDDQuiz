import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

function initSupabase() {
  if (!supabaseUrl || !supabaseAnonKey) return null;
  try {
    return createClient(supabaseUrl, supabaseAnonKey);
  } catch (error) {
    console.warn('[supabase] Falha ao inicializar o client — verifique VITE_SUPABASE_URL em .env.local:', error.message);
    return null;
  }
}

export const supabase = initSupabase();

/**
 *
 * @param {'deuses' | 'organizacoes'} tipoQuiz
 * @param {string} resultadoId
 * @param {Record<string, number>} vetorUsuario
 */
// Guarda a gravação mais recente para que a contagem de jogadores
// (fetchResultShare) espere o resultado do próprio usuário entrar antes de contar.
let pendingSave = Promise.resolve();

export function saveQuizResult(tipoQuiz, resultadoId, vetorUsuario) {
  pendingSave = insertQuizResult(tipoQuiz, resultadoId, vetorUsuario).catch(() => {});
  countsCache.delete(tipoQuiz);
  return pendingSave;
}

async function insertQuizResult(tipoQuiz, resultadoId, vetorUsuario) {
  if (!supabase) {
    console.warn('[supabase] Client não inicializado — verifique VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY em .env.local');
    return;
  }

  const { error } = await supabase.from('quiz_results').insert({
    tipo_quiz: tipoQuiz,
    resultado_id: resultadoId,
    vetor_usuario: vetorUsuario,
  });

  if (error) {
    console.warn('[supabase] Falha ao salvar resultado (a tabela quiz_results existe no seu projeto?):', error.message);
  }
}

/**
 * Quantos jogadores tiveram o mesmo resultado, em porcentagem do total do quiz.
 *
 * `quiz_results` só aceita insert do público (RLS), então a leitura passa pela
 * função `quiz_result_counts`, que devolve só as contagens por resultado, sem
 * expor nenhuma linha. Se a função não existir, o banco estiver fora do ar ou
 * a tabela estiver vazia, devolve `null` e a interface não mostra a linha.
 * As contagens de cada quiz ficam guardadas na sessão (uma chamada por quiz).
 *
 * SQL da função (rodar uma vez no Supabase):
 *
 * create or replace function public.quiz_result_counts(p_tipo_quiz text)
 * returns table (resultado_id text, total bigint)
 * language sql stable security definer set search_path = ''
 * as $$
 *   select q.resultado_id, count(*)::bigint
 *   from public.quiz_results q
 *   where q.tipo_quiz = p_tipo_quiz
 *   group by q.resultado_id
 * $$;
 * revoke all on function public.quiz_result_counts(text) from public;
 * grant execute on function public.quiz_result_counts(text) to anon, authenticated;
 *
 * @param {'deuses' | 'organizacoes'} tipoQuiz
 * @param {string} resultadoId
 * @returns {Promise<{ percent: number, total: number } | null>}
 */
const countsCache = new Map();

function loadCounts(tipoQuiz) {
  if (!countsCache.has(tipoQuiz)) {
    const request = pendingSave
      .then(() => supabase.rpc('quiz_result_counts', { p_tipo_quiz: tipoQuiz }))
      .then(({ data, error }) => {
        if (error) {
          console.warn('[supabase] Não foi possível contar os resultados:', error.message);
          countsCache.delete(tipoQuiz);
          return null;
        }
        return data ?? [];
      })
      .catch((error) => {
        console.warn('[supabase] Falha ao contar os resultados:', error?.message);
        countsCache.delete(tipoQuiz);
        return null;
      });
    countsCache.set(tipoQuiz, request);
  }
  return countsCache.get(tipoQuiz);
}

export async function fetchResultShare(tipoQuiz, resultadoId) {
  if (!supabase) return null;

  const rows = await loadCounts(tipoQuiz);
  if (!rows) return null;

  let total = 0;
  let same = 0;
  for (const row of rows) {
    const n = Number(row.total) || 0;
    total += n;
    if (row.resultado_id === resultadoId) same += n;
  }
  if (total === 0) return null;

  return { percent: (same / total) * 100, total };
}

/**
 * Ranking de um quiz inteiro: quantos jogadores caíram em cada resultado.
 * Usa a mesma função `quiz_result_counts` (e o mesmo cache) de fetchResultShare.
 *
 * @param {'deuses' | 'organizacoes'} tipoQuiz
 * @returns {Promise<{ total: number, counts: Record<string, number> } | null>}
 */
export async function fetchResultCounts(tipoQuiz) {
  if (!supabase) return null;

  const rows = await loadCounts(tipoQuiz);
  if (!rows) return null;

  const counts = {};
  let total = 0;
  for (const row of rows) {
    const n = Number(row.total) || 0;
    counts[row.resultado_id] = (counts[row.resultado_id] ?? 0) + n;
    total += n;
  }
  if (total === 0) return null;

  return { total, counts };
}

/*
 * Tabela `profecias` (criar manualmente no Supabase):
 *
 * create table profecias (
 *   id uuid primary key default gen_random_uuid(),
 *   username text not null unique,
 *   nome_exibicao text not null,
 *   parente_divino text not null,
 *   organizacao text not null,
 *   texto_profecia text not null,
 *   created_at timestamptz not null default now()
 * );
 *
 * alter table profecias enable row level security;
 *
 * create policy "Leitura publica de profecias"
 *   on profecias for select using (true);
 *
 * create policy "Escrita publica de profecias"
 *   on profecias for insert with check (true);
 *
 * `username` como `unique` já garante índice único (B-tree) no Postgres —
 * a busca por igualdade em fetchProphecyByUsername é O(log n) por conta
 * desse índice, sem precisar de nada manual.
 */

/**
 * Não pede a linha de volta (sem `.select()`) — quem chama já tem o texto
 * gerado localmente antes de inserir, então a única coisa que importa da
 * resposta é se deu erro (ex: username duplicado). Isso evita o round-trip
 * extra de "insert + select" e deixa a chamada mais leve.
 *
 * @param {{ username: string, nomeExibicao: string, parenteDivino: string, organizacao: string, textoProfecia: string }} params
 */
export async function insertProphecy({ username, nomeExibicao, parenteDivino, organizacao, textoProfecia }) {
  if (!supabase) {
    return { error: { message: 'Client não inicializado — verifique VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY em .env.local' } };
  }

  const { error } = await supabase.from('profecias').insert({
    username,
    nome_exibicao: nomeExibicao,
    parente_divino: parenteDivino,
    organizacao,
    texto_profecia: textoProfecia,
  });

  return { error };
}

/**
 * @param {string} username
 */
export async function fetchProphecyByUsername(username) {
  if (!supabase) {
    return { data: null, error: { message: 'Client não inicializado — verifique VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY em .env.local' } };
  }

  const { data, error } = await supabase
    .from('profecias')
    .select('nome_exibicao, texto_profecia')
    .eq('username', username)
    .maybeSingle();

  return { data, error };
}
