import { Download, FileText } from 'lucide-react';

type Props = { locale: 'es' | 'en' };
const cvPath = (locale: Props['locale']) => `/Lucas-Santillan-${locale}.pdf`;

export function ViewCv({ locale, floating = false }: Props & { floating?: boolean }) {
  const es = locale === 'es';
  return (
    <a className={floating ? 'cv-button floating-cv' : 'cv-button'} href={cvPath(locale)} target="_blank" rel="noopener noreferrer"
      aria-label={es ? 'Ver CV en otra pestaña (PDF)' : 'View CV in a new tab (PDF)'}>
      <FileText size={17} aria-hidden="true"/>{es ? 'Ver CV' : 'View CV'}
    </a>
  );
}

export default function CvLink({ locale }: Props) {
  const es = locale === 'es';

  return <>
    <ViewCv locale={locale} />
    <a className="cv-download" href={cvPath(locale)} download>
      <Download size={17} aria-hidden="true"/>{es ? 'Descargar CV' : 'Download CV'}
    </a>
    <a className="cv-download letter-download" href={`/Lucas-Santillan-cover-letter-${locale}.pdf`} download
      aria-label={es ? 'Descargar carta de presentación (PDF)' : 'Download cover letter (PDF)'}>
      <Download size={17} aria-hidden="true"/>{es ? 'Descargar carta' : 'Download cover letter'}
    </a>
  </>;
}
