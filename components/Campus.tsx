'use client';

import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function Campus({ es }: { es: boolean }) {
  const [night, setNight] = useState(false);
  const Mode = night ? Sun : Moon;
  return <button type="button" className="campus-scene" aria-pressed={night}
    aria-label={es ? 'Vista nocturna del campus' : 'Campus night view'}
    onClick={() => setNight(!night)}>
    <Mode className="campus-mode" size={18} aria-hidden="true"/>
    <svg className="campus" viewBox="0 0 520 280" fill="none" aria-hidden="true">
    <defs>
      <pattern id="campus-grid" width="28" height="28" patternUnits="userSpaceOnUse">
        <path d="M28 0H0V28" stroke="#c8fa73" opacity=".15"/>
      </pattern>
      <pattern id="campus-glass" width="18" height="25" patternUnits="userSpaceOnUse">
        <path fill="#244038" stroke="#79a479" strokeWidth=".6" d="M1 1h14v17H1z"/>
        <path stroke="#89ae87" strokeWidth=".6" d="M8 1v17"/>
      </pattern>
      <linearGradient id="campus-wall" x2="0" y2="1">
        <stop stopColor="#46644a"/><stop offset="1" stopColor="#172c28"/>
      </linearGradient>
      <g id="campus-tree" stroke="#85af77" strokeWidth="1.2">
        <path fill="#192f27" d="M0 0C-23 0-6-52 0-52S23 0 0 0Z"/>
        <path d="M0 10v-46m0 24 6-8M0-20l-5-6"/>
      </g>
    </defs>
    <rect width="520" height="280" fill="url(#campus-grid)"/>
    <g className="campus-sky">
      <circle cx="334" cy="119" r="83" fill="#c8fa73"/>
      <circle className="campus-shadow" cx="308" cy="100" r="76" fill="var(--bg)"/>
    </g>
    <g stroke="#c8fa73" opacity=".45">
      <circle cx="334" cy="119" r="99" strokeDasharray="2 6"/>
      <ellipse cx="287" cy="132" rx="220" ry="67" transform="rotate(-22 287 132)"/>
      <path d="M40 223h438M82 236h274m-196 11h251"/>
    </g>
    <g className="campus-orbit"><circle cx="334" cy="20" r="4" fill="#c8fa73"/></g>
    <g stroke="#87ac82" strokeWidth="1.2" strokeLinejoin="round">
      <path fill="#172624" d="M70 223v-76l88-29 77 16 108-22 111 30v81Z"/>
      <path fill="url(#campus-wall)" d="M342 223V112l112 30v81Z"/>
      <g transform="matrix(1 .22 0 1 344 124)">
        {[0,26,52].map(y => <rect key={y} y={y} width="106" height="19" fill="url(#campus-glass)" stroke="none"/>)}
        <WindowLights/>
      </g>
      <path fill="#142520" d="M197 223V96l96-37 66 22v142Z"/>
      <path fill="url(#campus-wall)" d="M293 59l66 22v142h-66Z"/>
      <path d="M304 73v150m11-146v146m11-142v142m11-138v138m11-134v134" opacity=".65"/>
      <path fill="#253e31" d="M192 97v-9l101-38 71 23v10l-71-24Z"/>
      <text transform="translate(228 125) skewY(-14)" fontFamily="Arial,sans-serif" fontSize="28" letterSpacing="-2" fontWeight="900" fill="#c8fa73" stroke="none">UPN</text>
      <path fill="#172e28" d="M64 223v-80l125-29 34 13v96Z"/>
      <path fill="url(#campus-wall)" d="M189 114v109h34v-96Z"/>
      <g transform="matrix(1 -.19 0 1 76 153)" stroke="none">
        <rect width="107" height="67" fill="url(#campus-glass)"/>
        <WindowLights/>
      </g>
      <path fill="#0c191b" d="M221 175h110v48H221z"/>
      <path d="M231 178v45m13-45v45m51-45v45m13-45v45m13-45v45M255 223v-34h29v34m-15-34v34"/>
      <path fill="#4b6344" d="M203 174l83-12 64 7v7H203Z"/>
      <path d="M210 179v44m129-44v44M219 228h111m-124 5h138"/>
    </g>
    <use href="#campus-tree" x="93" y="214"/><use href="#campus-tree" x="118" y="219"/>
    <use href="#campus-tree" x="406" y="218"/><use href="#campus-tree" x="433" y="210"/>
    <path className="campus-trace" pathLength="1" stroke="#dcffa0" strokeWidth="2" d="M30 223h34v-80l125-29 8 3V96l-5 1v-9l101-38 71 23v10l-5-2v36l95 25v81h34"/>
  </svg>
  </button>;
}

function WindowLights() {
  return <g stroke="none" fill="#e3ff99" aria-hidden="true">
    {[1, 5, 9, 6, 14, 17, 3].map((cell, i) =>
      <rect className="campus-light" key={cell} x={cell % 6 * 18 + 1} y={Math.floor(cell / 6) * 25 + 1}
        width="14" height="16" style={{ transitionDelay: i * 65 + 'ms' }}/>)}
  </g>;
}
