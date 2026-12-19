import { useEffect, useId, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaCopy, FaShareNodes } from 'react-icons/fa6';
import { GODS } from '../data/gods';
import { ORGANIZATIONS } from '../data/orgs';
import { gerarProfecia } from '../lib/prophecyTemplate';
import { insertProphecy, fetchProphecyByUsername } from '../lib/supabaseClient';
import { useResults } from '../context/ResultsContext';
import { PaintBlob, Star } from '../components/fauve/Paint';
import { fadeUp, staggerContainer } from '../lib/motionVariants';

const ABAS = [
  { id: 'receber', rotulo: 'Receber uma profecia' },
  { id: 'ler', rotulo: 'Ler uma profecia' },
];

/** Fio dourado que atravessa o título, como o fio que as Moiras tecem. */
function Fio({ className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 60" preserveAspectRatio="none" className={className}>
      <path d="M0 40 C 80 5, 140 58, 220 30 S 360 4, 420 34 S 540 58, 600 18" fill="none" stroke="var(--fv-limao)" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M0 44 C 90 14, 150 60, 230 36 S 370 12, 430 40 S 545 60, 600 26" fill="none" stroke="var(--fv-rosa)" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}

function Campo({ id, rotulo, dica, erro, children }) {
  return (
    <div>
      <label htmlFor={id} className="block font-semibold">
        {rotulo}
      </label>
      {dica && (
        <p id={`${id}-dica`} className="mt-1 text-sm leading-snug text-[var(--fv-ultramar)]/75">
          {dica}
        </p>
      )}
      <div className="mt-2">{children}</div>
      {erro && (
        <p id={`${id}-erro`} className="prof-erro mt-2 text-sm font-semibold">
          {erro}
        </p>
      )}
    </div>
  );
}

function describedBy(id, temDica, temErro) {
  return [temDica && `${id}-dica`, temErro && `${id}-erro`].filter(Boolean).join(' ') || undefined;
}

function CartaoProfecia({ nome, texto, username }) {
  const [aviso, setAviso] = useState('');
  const ref = useRef(null);

  // Quando a profecia aparece, rola até ela se tiver ficado abaixo da tela.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top > window.innerHeight * 0.6) {
      const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' });
    }
  }, [texto]);
  const podeCompartilhar = typeof navigator !== 'undefined' && !!navigator.share;

  async function copiar() {
    try {
      await navigator.clipboard.writeText(`A profecia de ${nome}: "${texto}"`);
      setAviso('Texto copiado.');
    } catch {
      setAviso('Não deu para copiar. Selecione o texto e copie à mão.');
    }
  }

  async function compartilhar() {
    try {
      await navigator.share({ title: `A profecia de ${nome}`, text: `"${texto}"`, url: `${window.location.origin}/profecias` });
    } catch {
      // a pessoa fechou a janela de compartilhar: nada a fazer
    }
  }

  return (
    <motion.figure
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate="show"
      className="fv-card is-quieto prof-cartao relative scroll-mt-8 overflow-hidden bg-[var(--fv-ultramar)] px-6 py-10 text-[var(--fv-rosa-claro)] sm:px-12 sm:py-14"
      style={{ '--fv-c': 'var(--fv-limao)', '--fv-s': 'var(--fv-rosa-forte)' }}
    >
      <PaintBlob color="var(--fv-violeta)" className="pointer-events-none absolute -right-24 -top-24 h-72 w-80" opacity={0.6} />
      <PaintBlob color="var(--fv-rosa-forte)" variant={1} className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-72" opacity={0.35} />
      <div className="relative">
        <p className="fv-hand text-3xl text-[var(--fv-limao)]">A profecia de {nome}</p>
        <Fio className="mt-2 h-8 w-48" />
        <blockquote className="fv-display prof-texto mt-6 max-w-3xl text-[clamp(1.45rem,3.2vw,2.1rem)]">
          “{texto.replace(/\n\s*/g, ' ').trim()}”
        </blockquote>
        {username && (
          <figcaption className="mt-8 max-w-xl leading-relaxed text-[var(--fv-rosa-claro)]/85">
            Para ler de novo, abra a aba “Ler uma profecia” e procure por <strong className="text-[var(--fv-limao)]">{username}</strong>.
          </figcaption>
        )}
        <div className="mt-8 flex flex-wrap gap-4">
          <button type="button" onClick={copiar} className="fv-btn fv-btn-ouro !px-5 !py-3 text-sm">
            <FaCopy aria-hidden="true" /> Copiar o texto
          </button>
          {podeCompartilhar && (
            <button type="button" onClick={compartilhar} className="fv-btn fv-btn-linha !px-5 !py-3 text-sm">
              <FaShareNodes aria-hidden="true" /> Compartilhar
            </button>
          )}
        </div>
        <p role="status" className="mt-3 min-h-6 text-sm text-[var(--fv-limao)]">
          {aviso}
        </p>
      </div>
    </motion.figure>
  );
}

function ReceberProfecia() {
  const { godResult, orgResult } = useResults();
  const veioDoQuiz = !!(godResult || orgResult);
  const [username, setUsername] = useState('');
  const [nome, setNome] = useState('');
  const [deus, setDeus] = useState(godResult?.entity.id ?? '');
  const [org, setOrg] = useState(orgResult?.entity.id ?? '');
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState(null);
  const userRef = useRef(null);
  const nomeRef = useRef(null);
  const deusRef = useRef(null);
  const orgRef = useRef(null);

  async function enviar(e) {
    e.preventDefault();
    const u = username.trim();
    const n = nome.trim();
    const novos = {};
    if (!n) novos.nome = 'Escreva o nome do seu semideus.';
    if (!u) novos.username = 'Escolha um nome de usuário.';
    else if (/\s/.test(u)) novos.username = 'Use um nome sem espaços, como filho-de-atena-23.';
    if (!deus) novos.deus = 'Escolha o parente divino.';
    if (!org) novos.org = 'Escolha a organização.';
    setErros(novos);
    setErroGeral('');
    const refs = { username: userRef, nome: nomeRef, deus: deusRef, org: orgRef };
    const primeiro = Object.keys(novos)[0];
    if (primeiro) {
      refs[primeiro].current?.focus();
      return;
    }

    const texto = gerarProfecia({ nomeExibicao: n, parenteDivino: deus, organizacao: org });
    setEnviando(true);
    setResultado(null);
    const { error } = await insertProphecy({ username: u, nomeExibicao: n, parenteDivino: deus, organizacao: org, textoProfecia: texto });
    setEnviando(false);

    if (error) {
      if (error.code === '23505') {
        setErros({ username: 'Esse nome de usuário já tem uma profecia. Escolha outro, ou leia a dele na outra aba.' });
        userRef.current?.focus();
      } else {
        setErroGeral('As Moiras não responderam agora. Tente de novo daqui a pouco.');
      }
      return;
    }
    setResultado({ nome: n, texto, username: u });
  }

  const input = 'prof-campo';

  return (
    <div className="space-y-12">
      <form onSubmit={enviar} noValidate className="fv-card is-quieto prof-papel bg-[var(--fv-rosa-claro)] p-6 text-[var(--fv-ultramar)] sm:p-10" style={{ '--fv-c': 'var(--fv-ciano)', '--fv-s': 'var(--fv-limao)' }}>
        <div className="grid gap-7 sm:grid-cols-2">
          <Campo id="prof-nome" rotulo="Nome do semideus" dica="É assim que as Moiras vão chamar o seu semideus." erro={erros.nome}>
            <input
              ref={nomeRef}
              id="prof-nome"
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              maxLength={60}
              autoComplete="off"
              aria-invalid={!!erros.nome}
              aria-describedby={describedBy('prof-nome', true, !!erros.nome)}
              className={input}
            />
          </Campo>
          <Campo id="prof-user" rotulo="Nome de usuário" dica="Sem espaços. É com ele que você acha a profecia depois." erro={erros.username}>
            <input
              ref={userRef}
              id="prof-user"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              maxLength={40}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="filho-de-atena-23"
              aria-invalid={!!erros.username}
              aria-describedby={describedBy('prof-user', true, !!erros.username)}
              className={input}
            />
          </Campo>
          <Campo id="prof-deus" rotulo="Parente divino" erro={erros.deus}>
            <select
              ref={deusRef}
              id="prof-deus"
              value={deus}
              onChange={(e) => setDeus(e.target.value)}
              aria-invalid={!!erros.deus}
              aria-describedby={describedBy('prof-deus', false, !!erros.deus)}
              className={`${input} prof-select`}
            >
              <option value="" disabled>
                Escolha um deus
              </option>
              {GODS.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.nome}
                </option>
              ))}
            </select>
          </Campo>
          <Campo id="prof-org" rotulo="Organização" erro={erros.org}>
            <select
              ref={orgRef}
              id="prof-org"
              value={org}
              onChange={(e) => setOrg(e.target.value)}
              aria-invalid={!!erros.org}
              aria-describedby={describedBy('prof-org', false, !!erros.org)}
              className={`${input} prof-select`}
            >
              <option value="" disabled>
                Escolha uma organização
              </option>
              {ORGANIZATIONS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.nome}
                </option>
              ))}
            </select>
          </Campo>
        </div>

        {veioDoQuiz && (
          <p className="mt-6 flex items-center gap-2 text-sm text-[var(--fv-ultramar)]/80">
            <Star size={14} color="var(--fv-rosa-forte)" /> Preenchi o que deu com o seu resultado no quiz.
          </p>
        )}

        <div className="mt-9 flex flex-wrap items-center gap-5">
          <button type="submit" disabled={enviando} className="fv-btn fv-btn-ultramar disabled:cursor-wait disabled:opacity-70">
            {enviando ? 'As Moiras estão tecendo…' : 'Pedir a profecia'}
          </button>
          <p role="status" className="sr-only">
            {enviando ? 'Enviando.' : ''}
          </p>
        </div>
        {erroGeral && (
          <p role="alert" className="prof-erro mt-5 font-semibold">
            {erroGeral}
          </p>
        )}
      </form>

      <div aria-live="polite">{resultado && <CartaoProfecia {...resultado} />}</div>
    </div>
  );
}

function LerProfecia() {
  const [busca, setBusca] = useState('');
  const [estado, setEstado] = useState({ tipo: 'inicio' });
  const campoRef = useRef(null);

  async function procurar(e) {
    e.preventDefault();
    const u = busca.trim();
    if (!u) {
      setEstado({ tipo: 'vazio' });
      campoRef.current?.focus();
      return;
    }
    setEstado({ tipo: 'carregando' });
    const { data, error } = await fetchProphecyByUsername(u);
    if (error) setEstado({ tipo: 'erro' });
    else if (!data) setEstado({ tipo: 'nada', u });
    else setEstado({ tipo: 'achou', data });
  }

  const erroCampo = estado.tipo === 'vazio' ? 'Escreva um nome de usuário.' : null;

  return (
    <div className="space-y-12">
      <form onSubmit={procurar} noValidate className="fv-card is-quieto prof-papel bg-[var(--fv-rosa-claro)] p-6 text-[var(--fv-ultramar)] sm:p-10" style={{ '--fv-c': 'var(--fv-ciano)', '--fv-s': 'var(--fv-limao)' }}>
        <Campo id="prof-busca" rotulo="Nome de usuário" dica="O mesmo que foi usado para pedir a profecia." erro={erroCampo}>
          <div className="flex flex-col gap-4 sm:flex-row">
            <input
              ref={campoRef}
              id="prof-busca"
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="filho-de-atena-23"
              aria-invalid={!!erroCampo}
              aria-describedby={describedBy('prof-busca', true, !!erroCampo)}
              className="prof-campo sm:flex-1"
            />
            <button type="submit" disabled={estado.tipo === 'carregando'} className="fv-btn fv-btn-ultramar shrink-0 disabled:cursor-wait disabled:opacity-70">
              {estado.tipo === 'carregando' ? 'Procurando…' : 'Procurar'}
            </button>
          </div>
        </Campo>
      </form>

      <div aria-live="polite">
        {estado.tipo === 'achou' && <CartaoProfecia nome={estado.data.nome_exibicao} texto={estado.data.texto_profecia} />}
        {estado.tipo === 'nada' && (
          <p className="max-w-xl text-lg leading-relaxed text-[var(--fv-rosa-claro)]">
            Nenhuma profecia com o nome <strong className="text-[var(--fv-limao)]">{estado.u}</strong>. Confira se escreveu igualzinho,
            com as mesmas letras maiúsculas e minúsculas.
          </p>
        )}
        {estado.tipo === 'erro' && (
          <p role="alert" className="max-w-xl text-lg leading-relaxed text-[var(--fv-rosa-claro)]">
            Não deu para procurar agora. Tente de novo daqui a pouco.
          </p>
        )}
      </div>
    </div>
  );
}

export default function Profecias() {
  const [aba, setAba] = useState('receber');
  const base = useId();
  const tabRefs = useRef({});

  function teclaNaAba(e) {
    const i = ABAS.findIndex((a) => a.id === aba);
    let j = null;
    if (e.key === 'ArrowRight') j = (i + 1) % ABAS.length;
    else if (e.key === 'ArrowLeft') j = (i - 1 + ABAS.length) % ABAS.length;
    else if (e.key === 'Home') j = 0;
    else if (e.key === 'End') j = ABAS.length - 1;
    if (j === null) return;
    e.preventDefault();
    setAba(ABAS[j].id);
    tabRefs.current[ABAS[j].id]?.focus();
  }

  return (
    <motion.div className="mx-auto w-full max-w-3xl pt-6" variants={staggerContainer} initial="hidden" animate="show">
      <motion.header variants={fadeUp} className="relative">
        <PaintBlob color="var(--fv-violeta)" className="pointer-events-none absolute -left-24 -top-16 -z-10 h-64 w-96" opacity={0.45} />
        <p className="fv-hand -rotate-1 text-3xl text-[var(--fv-limao)] sm:text-4xl">O fio das Moiras</p>
        <h1 className="fv-display fv-title-shadow mt-3 text-[clamp(2.8rem,8vw,5rem)] text-[var(--fv-rosa-claro)]">Profecias</h1>
        <Fio className="mt-4 h-10 w-full max-w-md" />
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--fv-rosa-claro)]/90">
          Em Pandora, as Moiras tecem um fio para cada ser vivo, e quase ninguém percebe que caminha preso a ele. Conte quem é o seu
          semideus e elas revelam o que o fio dele guarda. A profecia fica salva no nome de usuário que você escolher, e qualquer
          pessoa pode lê-la depois.
        </p>
      </motion.header>

      <motion.div variants={fadeUp} className="mt-14">
        <div role="tablist" aria-label="O que você quer fazer" className="prof-abas">
          {ABAS.map((a) => (
            <button
              key={a.id}
              ref={(el) => {
                tabRefs.current[a.id] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-aba-${a.id}`}
              aria-selected={aba === a.id}
              aria-controls={`${base}-painel-${a.id}`}
              tabIndex={aba === a.id ? 0 : -1}
              onClick={() => setAba(a.id)}
              onKeyDown={teclaNaAba}
              className="prof-aba"
            >
              {a.rotulo}
            </button>
          ))}
        </div>

        {ABAS.map((a) => (
          <div
            key={a.id}
            role="tabpanel"
            id={`${base}-painel-${a.id}`}
            aria-labelledby={`${base}-aba-${a.id}`}
            hidden={aba !== a.id}
            className="mt-8"
          >
            {a.id === 'receber' ? <ReceberProfecia /> : <LerProfecia />}
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
