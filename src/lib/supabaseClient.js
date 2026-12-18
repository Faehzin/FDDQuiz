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
 * Usa só contagens (`head: true`), sem baixar linhas. Precisa de leitura
 * pública em `quiz_results`; se o banco estiver fora do ar, sem permissão ou
 * vazio, devolve `null` e a interface simplesmente não mostra a linha.
 *
 * @param {'deuses' | 'organizacoes'} tipoQuiz
 * @param {string} resultadoId
 * @returns {Promise<{ percent: number, total: number } | null>}
 */
export async function fetchResultShare(tipoQuiz, resultadoId) {
  if (!supabase) return null;

  try {
    await pendingSave;

    const [totalRes, sameRes] = await Promise.all([
      supabase.from('quiz_results').select('*', { count: 'exact', head: true }).eq('tipo_quiz', tipoQuiz),
      supabase
        .from('quiz_results')
        .select('*', { count: 'exact', head: true })
        .eq('tipo_quiz', tipoQuiz)
        .eq('resultado_id', resultadoId),
    ]);

    if (totalRes.error || sameRes.error) {
      console.warn('[supabase] Não foi possível contar os resultados:', (totalRes.error || sameRes.error).message);
      return null;
    }

    const total = totalRes.count ?? 0;
    const same = sameRes.count ?? 0;
    if (total === 0) return null;

    return { percent: (same / total) * 100, total };
  } catch (error) {
    console.warn('[supabase] Falha ao contar os resultados:', error?.message);
    return null;
  }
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
