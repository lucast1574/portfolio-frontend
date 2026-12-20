import { Download } from 'lucide-react';

export default function CvLink({ locale }: { locale: 'es' | 'en' }) {
  return <a className="cv-button" href={'/Lucas-Santillan-' + locale + '.pdf'} download>
    <Download size={17}/>{locale === 'es' ? 'Descargar CV' : 'Download CV'}
  </a>;
}
