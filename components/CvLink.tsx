import { Download, FileText } from 'lucide-react';

export default function CvLink({ locale }: { locale: 'es' | 'en' }) {
  const href = `/Lucas-Santillan-${locale}.pdf`;
  const es = locale === 'es';

  return <>
    <a className="cv-button" href={href} target="_blank" rel="noopener noreferrer"
      aria-label={es ? 'Ver CV en otra pestaña (PDF)' : 'View CV in a new tab (PDF)'}>
      <FileText size={17} aria-hidden="true"/>{es ? 'Ver CV' : 'View CV'}
    </a>
    <a className="cv-download" href={href} download>
      <Download size={17} aria-hidden="true"/>{es ? 'Descargar CV' : 'Download CV'}
    </a>
  </>;
}
