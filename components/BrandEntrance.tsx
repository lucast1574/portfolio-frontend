import { ArrowRight } from 'lucide-react';

export default function BrandEntrance({ locale }: { locale: 'es' | 'en' }) {
  const es = locale === 'es';
  return <div className="brand-entrance">
    <div className="brand-entrance-art">
      <div className="launch-mark" aria-hidden="true">
        <div className="trajectory"/>
        <strong>LS<span>.</span></strong>
      </div>
    </div>
    <button type="button" className="brand-entrance-skip">{es ? 'Entrar al portafolio' : 'Enter portfolio'} <ArrowRight size={18} aria-hidden="true"/></button>
  </div>;
}
