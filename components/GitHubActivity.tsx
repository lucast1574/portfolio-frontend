'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, GitCommitHorizontal } from 'lucide-react';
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

function Counter({ value, active, es }: { value: number; active: boolean; es: boolean }) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(value);
  const previous = useRef(0);
  useEffect(() => {
    if (!active || reduced) return;
    const controls = animate(previous.current, value, {
      duration: 1.3, ease: 'easeOut',
      onUpdate(n) { previous.current = Math.round(n); setShown(previous.current); }
    });
    return () => controls.stop();
  }, [active, reduced, value]);
  return <b>{(reduced ? value : shown).toLocaleString(es ? 'es-PE' : 'en-US')}</b>;
}

function LanguageChart({ languages, es, ready }: { languages: PublicProfile['languages']; es: boolean; ready: boolean }) {
  const section = useRef<HTMLDivElement>(null);
  const active = useInView(section, { once: true, amount: .35 }) && ready;
  const total = languages.reduce((sum, lang) => sum + lang.lines, 0);
  return <div ref={section} data-active={active} className="language-chart">
    <div className="language-heading">{es ? 'Lenguajes más usados' : 'Most used languages'}
      <span><Counter value={total} active={active} es={es}/> {es ? 'líneas de código · repositorios públicos propios' : 'lines of code · public repositories I own'}</span>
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
  return <section ref={section} data-active={active} className="activity">
    <div className="activity-heading">
      <h2><GitCommitHorizontal size={20}/><span><Counter value={total} active={active} es={es}/> {label}</span></h2>
      <a href="https://github.com/lucast1574" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>
    </div>
    <div className="calendar">
      <svg role="img" aria-label={es ? 'Actividad diaria en GitHub' : 'Daily activity on GitHub'} viewBox={'0 0 ' + (columns * 15 - 3) + ' 124'}>
        {days.map(([day, level, count], i) => {
          const week = Math.floor((i + offset) / 7);
          const x = week * 15;
          return <g key={day + count}>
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
