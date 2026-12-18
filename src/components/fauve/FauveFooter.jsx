import { Link } from 'react-router-dom';
import { FaInstagram, FaTiktok, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import { SOCIAL_LINKS } from '../../data/socialLinks';
import { CAMPAIGN_PLAYLIST } from '../../data/landing';
import BookRelease from './BookRelease';
import { Reveal, Item } from './Reveal';
import { BrushStroke, Sparkles } from './Paint';

const SOCIALS = [
  { href: SOCIAL_LINKS.instagram, label: 'Instagram', Icon: FaInstagram },
  { href: SOCIAL_LINKS.tiktok, label: 'TikTok', Icon: FaTiktok },
  { href: SOCIAL_LINKS.twitter, label: 'X (Twitter)', Icon: FaXTwitter },
  { href: CAMPAIGN_PLAYLIST, label: 'YouTube', Icon: FaYoutube },
];

const FOOT_STARS = [
  [10, 20, 14, 'var(--fv-limao)', 0.3],
  [86, 30, 16, 'var(--fv-ciano)', 1.1],
  [60, 12, 10, 'var(--fv-rosa)', 1.8],
];

export default function FauveFooter() {
  return (
    <footer className="fv-night fv-grain relative overflow-hidden pt-20 pb-10">
      <Sparkles stars={FOOT_STARS} />
      <div className="relative z-10 mx-auto max-w-6xl px-5 text-center sm:px-8">
        <Reveal>
          <Item className="flex justify-center">
            <BookRelease className="justify-center text-lg font-medium text-[var(--fv-limao)]" />
          </Item>
          <div className="relative mx-auto mt-4 max-w-3xl">
            <BrushStroke className="pointer-events-none absolute -left-8 top-6 h-24 w-[110%] opacity-70" color="var(--fv-rosa-forte)" width={50} />
            <Item as="h2" className="fv-display fv-title-shadow relative text-[clamp(2.4rem,6vw,4.4rem)] text-[var(--fv-rosa-claro)]">
              A sua mesa é o próximo capítulo
            </Item>
          </div>
          <Item as="p" className="mx-auto mt-6 max-w-xl text-lg text-[var(--fv-rosa-claro)]/90">
            Enquanto o livro completo não chega, dá pra começar pelo fastplay.
          </Item>
          <Item className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={SOCIAL_LINKS.fastplay} target="_blank" rel="noopener noreferrer" className="fv-btn fv-btn-ouro">
              Adquirir o fastplay
            </a>
            <a href="#quiz" className="fv-btn fv-btn-linha text-[var(--fv-rosa-claro)]">
              Fazer o quiz
            </a>
          </Item>
        </Reveal>

        <div className="mt-16 flex items-center justify-center gap-3">
          {SOCIALS.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="grid h-11 w-11 place-items-center rounded-full border border-[var(--fv-ciano)] text-[var(--fv-rosa-claro)] transition hover:bg-[var(--fv-ciano)] hover:text-[var(--fv-ultramar)]"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        <nav aria-label="Rodapé" className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[var(--fv-rosa-claro)]">
          <Link to="/quizes" className="fv-nav-link">Quiz</Link>
          <Link to="/mapa" className="fv-nav-link">Mapa de Lua Nova</Link>
          <Link to="/profecias" className="fv-nav-link">Profecias</Link>
        </nav>

        <p className="mt-10 text-xs text-[var(--fv-rosa-claro)]/60">
          Feito por Faezinyae, todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
