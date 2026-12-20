import { ArrowRight } from 'lucide-react';
import type { PublicProfile } from '@/lib/github-profile';


export default function BrandEntrance({ locale, profile }: { locale: 'es' | 'en'; profile: PublicProfile | null }) {
  const es = locale === 'es';
  return <div className="brand-entrance">
    <div className="brand-entrance-art">
      <div className="launch-mark" aria-hidden="true">
        <div className="trajectory"/>
        <strong>LS<span>.</span></strong>
      </div>
      <div className="launch-languages">
        {profile?.languages.map(({name, color}, i) => <span key={name} style={{animationDelay:i * 95 + 'ms'}}>
          <i style={{background:color}}/>{name}
        </span>)}
      </div>
    </div>
    <button type="button" className="brand-entrance-skip">{es ? 'Entrar al portafolio' : 'Enter portfolio'} <ArrowRight size={18} aria-hidden="true"/></button>
  </div>;
}
