import gynga from '../../assets/imagens/fauve/gynga.webp';
import { BOOK_RELEASE } from '../../data/landing';

/** "O livro chega em 2027 pela" + logo da Gynga Editora. */
export default function BookRelease({ className = '' }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${className}`}>
      <span>{BOOK_RELEASE}</span>
      <img src={gynga} alt="Gynga Editora" width="337" height="152" className="h-11 w-auto sm:h-12" />
    </p>
  );
}
