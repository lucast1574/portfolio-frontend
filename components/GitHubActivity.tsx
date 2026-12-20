'use client';

import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useInView } from 'framer-motion';
import Counter from './Counter';
import { ArrowUpRight, CodeXml, GitCommitHorizontal } from 'lucide-react';
import type { PublicProfile } from '@/lib/github-profile';

type Props = { initial: PublicProfile | null; es: boolean; projectIds: string[] };

export default function GitHubActivity({ initial, es, projectIds }: Props) {
  const [profile, setProfile] = useState(initial);
  const router = useRouter();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    if (!root.hasAttribute('data-brand-arrival')) {
      setReady(true);
      return;
    }
    const observer = new MutationObserver(() => {
      setReady(true);
      observer.disconnect();
    });
    observer.observe(root, { attributes: true, attributeFilter: ['data-brand-arrival'] });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    let busy = false;
    async function refresh() {
      if (document.hidden || busy) return;
      busy = true;
      try {
        const response = await fetch('/api/activity?lang=' + (es ? 'es' : 'en'), { signal: controller.signal });
        if (!response.ok) return;
        const { profile: next, ids } = await response.json();
        if (next) setProfile(next);
        if (ids && ids.join() !== projectIds.join()) router.refresh();
      } catch {
        // Keep the last successful snapshot while offline.
      } finally {
        busy = false;
      }
    }
    if (!initial) void refresh();
    const timer = window.setInterval(refresh, 30000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      controller.abort();
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [initial, es, projectIds, router]);

  if (!profile) return null;
  return <div className="code-stats">
    <LanguageChart languages={profile.languages} es={es} ready={ready}/>
    <Calendar days={profile.days} es={es} ready={ready}/>
  </div>;
}

function LanguageChart({ languages, es, ready }: { languages: PublicProfile['languages']; es: boolean; ready: boolean }) {
  const section = useRef<HTMLDivElement>(null);
  const active = useInView(section, { once: true, amount: .35 }) && ready;
  const total = languages.reduce((sum, lang) => sum + lang.lines, 0);
  const peak = Math.max(...languages.map(lang => lang.lines));
  const locale = es ? 'es-PE' : 'en-US';
  return <div ref={section} data-active={active} className="language-chart">
    <h2><CodeXml size={20}/><span><Counter value={total} active={active} es={es}/> {es ? 'líneas de código' : 'lines of code'}</span></h2>
    <p>{es ? 'Porcentaje del código en mis repositorios públicos' : 'Share of code in my public repositories'}</p>
    <div className="language-bars">
      {languages.slice(0, 6).map(({name, lines, color}, i) => <div key={name} title={lines.toLocaleString(locale) + (es ? ' líneas' : ' lines')}>
        <span>{name} <b>{(lines / total * 100).toFixed(1)}%</b></span>
        <div style={{color}}><i style={{ width: lines / peak * 100 + '%', animationDelay: i * 85 + 'ms' }} /></div>
      </div>)}
    </div>
    <p>{es ? 'Barras relativas al lenguaje con más líneas.' : 'Bars scaled to the largest language by line count.'}</p>
  </div>;
}

function Calendar({ days, es, ready }: { days: PublicProfile['days']; es: boolean; ready: boolean }) {
  const section = useRef<HTMLElement>(null);
  const active = useInView(section, { once: true, amount: .35 }) && ready;
  const locale = es ? 'es-PE' : 'en-US';
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' });
  const month = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' });
  const total = days.reduce((sum, day) => sum + day[2], 0);
  const offset = new Date(days[0][0]).getUTCDay();
  const columns = Math.ceil((days.length + offset) / 7);
  const label = es ? 'contribuciones' : 'contributions';
  const [selected, select] = useState<number | null>(null);
  const last = days.length - 1;
  const index = Math.min(selected ?? last, last);
  const [day, , count] = days[index];
  const unit = count === 1 ? (es ? 'contribución' : 'contribution') : label;
  const detail = count.toLocaleString(locale) + ' ' + unit + ' · ' + date.format(new Date(day));
  const width = columns * 15 - 3;
  const x = Math.floor((index + offset) / 7) * 15 + 6;
  const y = 21 + ((index + offset) % 7) * 15;

  return <section ref={section} data-active={active} className="activity">
    <div className="activity-heading">
      <h2><GitCommitHorizontal size={20}/><span><Counter value={total} active={active} es={es}/> {label}</span></h2>
      <a href="https://github.com/lucast1574" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>
    </div>
    <div className="calendar">
      <div className="calendar-plot" role="slider" tabIndex={0}
        aria-label={es ? 'Actividad diaria en GitHub' : 'Daily activity on GitHub'}
        aria-valuemin={0} aria-valuemax={last} aria-valuenow={index} aria-valuetext={detail}
        onFocus={() => select(current => current ?? last)}
        onBlur={() => select(null)}
        onPointerLeave={event => { if (event.pointerType === 'mouse') select(null); }}
        onKeyDown={event => {
          if (event.key === 'Escape') return select(null);
          const moves: Record<string, number> = {
            ArrowLeft: index - 7, ArrowRight: index + 7, ArrowUp: index - 1, ArrowDown: index + 1,
            Home: 0, End: last
          };
          if (!(event.key in moves)) return;
          event.preventDefault();
          select(Math.max(0, Math.min(last, moves[event.key])));
        }}>
        <svg aria-hidden="true" viewBox={'0 0 ' + width + ' 124'}>
          {days.map(([dateKey, level, value], i) => {
            const week = Math.floor((i + offset) / 7);
            const top = 21 + ((i + offset) % 7) * 15;
            return <g key={dateKey + value}>
              {dateKey.endsWith('-01') && week < columns - 2 && <text x={week * 15} y="11">{month.format(new Date(dateKey))}</text>}
              <rect x={week * 15} y={top} width="12" height="12" rx="2.5" className={'day level-' + level} style={{ animationDelay: week * 18 + 'ms' }}
                stroke="transparent" strokeWidth="3" pointerEvents="all"
                onPointerEnter={() => select(i)} onClick={() => select(i)}/>
            </g>;
          })}
          {selected !== null && <rect x={x - 6} y={y} width="12" height="12" rx="2.5" fill="white" pointerEvents="none"/>}
        </svg>
        {selected !== null && <div className="day-detail" aria-hidden="true"
          style={{ '--day-x': x / width * 100 + '%', top: y / 124 * 100 + '%' } as CSSProperties}>
          {detail}
        </div>}
      </div>
      <div className="calendar-key">
        <span>{date.format(new Date(days[0][0]))} – {date.format(new Date(days[days.length - 1][0]))}</span>
        <span>{es ? 'Menos' : 'Less'}{[0,1,2,3,4].map(n => <i key={n} className={'level-' + n} />)}{es ? 'Más' : 'More'}</span>
      </div>
    </div>
  </section>;
}
