import { ArrowRight } from 'lucide-react';
import type { PublicProfile } from '@/lib/github-profile';
import { LanguageChart } from './GitHubActivity';

export default function BrandEntrance({ locale, profile }: { locale: 'es' | 'en'; profile: PublicProfile | null }) {
  const es = locale === 'es';
  return <div className="brand-entrance">
    <div className="brand-entrance-art">
      <strong>Lucas Santillan</strong>
      {profile && <LanguageChart languages={profile.languages} es={es} />}
    </div>
    <button type="button" className="brand-entrance-skip">{es ? 'Entrar al portafolio' : 'Enter portfolio'} <ArrowRight size={18} aria-hidden="true"/></button>
  </div>;
}
