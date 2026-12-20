'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, GitCommitHorizontal } from 'lucide-react';
import { getPublicProfile, type PublicProfile } from '@/lib/github-profile';

export default function GitHubActivity({ initial, es }: { initial: PublicProfile | null; es: boolean }) {
  const [profile, setProfile] = useState(initial);
  useEffect(() => {
    async function refresh() {
      if (document.hidden) return;
      const next = await getPublicProfile();
      if (next) setProfile(next);
    }
    if (!initial) void refresh();
    const timer = window.setInterval(refresh, 120000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [initial]);

  if (!profile) return null;
  return <div className="code-stats">
    <LanguageChart languages={profile.languages} es={es}/>
    <Calendar days={profile.days} es={es}/>
  </div>;
}

function LanguageChart({ languages, es }: { languages: PublicProfile['languages']; es: boolean }) {
  const total = languages.reduce((sum, lang) => sum + lang.lines, 0);
  return <div className="language-chart">
    <div className="language-heading">{es ? 'Lenguajes más usados' : 'Most used languages'}
      <span>{total.toLocaleString(es ? 'es-PE' : 'en-US')} {es ? 'líneas de código · repositorios públicos propios' : 'lines of code · public repositories I own'}</span>
    </div>
    <div className="language-bars">
      {languages.slice(0, 6).map(({name, lines, color}, i) => <div key={name} title={lines + (es ? ' líneas' : ' lines')}>
        <span>{name} <b>{(lines / total * 100).toFixed(1)}%</b></span>
        <div><i style={{ background: color, width: lines / total * 100 + '%', animationDelay: i * 85 + 'ms' }} /></div>
      </div>)}
    </div>
    <p>{es ? 'Sin forks, comentarios ni líneas en blanco.' : 'Excludes forks, comments and blank lines.'}</p>
  </div>;
}

function Calendar({ days, es }: { days: PublicProfile['days']; es: boolean }) {
  const locale = es ? 'es-PE' : 'en-US';
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' });
  const month = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' });
  const total = days.reduce((sum, day) => sum + day[2], 0);
  const offset = new Date(days[0][0]).getUTCDay();
  const columns = Math.ceil((days.length + offset) / 7);
  const label = es ? 'contribuciones' : 'contributions';
  return <section className="activity">
    <div className="activity-heading">
      <h2><GitCommitHorizontal size={20}/>{total.toLocaleString(locale)} {label}</h2>
      <a href="https://github.com/lucast1574" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>
    </div>
    <div className="calendar">
      <svg role="img" aria-label={es ? 'Actividad diaria en GitHub' : 'Daily activity on GitHub'} viewBox={'0 0 ' + (columns * 15 - 3) + ' 124'}>
        {days.map(([day, level, count], i) => {
          const week = Math.floor((i + offset) / 7);
          const x = week * 15;
          return <g key={day}>
            {day.endsWith('-01') && week < columns - 2 && <text x={x} y="11">{month.format(new Date(day))}</text>}
            <rect x={x} y={21 + ((i + offset) % 7) * 15} width="12" height="12" rx="2.5" className={'day level-' + level} style={{ animationDelay: week * 18 + 'ms' }}>
              <title>{date.format(new Date(day)) + " · " + count + " " + label}</title>
            </rect>
          </g>;
        })}
      </svg>
      <div className="calendar-key">
        <span>{date.format(new Date(days[0][0]))} – {date.format(new Date(days[days.length - 1][0]))}</span>
        <span>{es ? 'Menos' : 'Less'}{[0,1,2,3,4].map(n => <i key={n} className={'level-' + n} />)}{es ? 'Más' : 'More'}</span>
      </div>
    </div>
  </section>;
}
