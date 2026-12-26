import type { ReactNode } from 'react';
import type { StageId } from './projectArchitectures';
import styles from './ProjectArchitectureArtifact.module.css';

const accent = 'var(--signal)';
const ink = 'var(--rim)';
const face = 'var(--face)';
const side = 'var(--side)';
const glass = 'var(--glass)';
const soft = 'var(--detail)';
const highlight = 'var(--highlight)';

function Window({ children }: { children: ReactNode }) {
  return (
    <g transform="translate(0 8) skewY(-7)">
      <rect x="17" y="17" width="96" height="72" rx="7" fill={side} stroke={soft} />
      <rect x="14" y="14" width="96" height="72" rx="7" fill={face} />
      <path d="M14 30h96" stroke={soft} />
      <path d="M23 22h.1m6 0h.1m6 0h.1" stroke={accent} strokeWidth="3.5" />
      <path d="M88 22h13" stroke={soft} />
      {children}
    </g>
  );
}

function Landscape() {
  return (
    <g stroke="none">
      <path d="M0 0h80v48H0z" fill={glass} />
      <circle cx="54" cy="15" r="8" fill={highlight} />
      <path d="M0 33 24 9l27 25 13-11 16 10v15H0Z" fill={soft} />
      <path d="m14 19 10-10 10 10-7-3-4 4-2-3z" fill={ink} />
      <path d="M0 31q18-5 40 6 22-12 40-8v19H0Z" fill={accent} />
      <path d="M0 34q24 0 35 6 24-9 45-3v11H0Z" fill={side} />
      <path d="M25 42h17m2-3h16" stroke={accent} strokeWidth="1" />
    </g>
  );
}

function Television({ children }: { children: ReactNode }) {
  return (
    <g transform="translate(0 -6) skewY(6)">
      <path d="m33 78-8 10m8-10 9 9m51-9-8 10m8-10 9 9" stroke={soft} strokeWidth="3" />
      <rect x="12" y="15" width="106" height="64" rx="4" fill={side} stroke={soft} />
      <rect x="9" y="14" width="106" height="64" rx="4" fill={face} />
      <rect x="14" y="19" width="96" height="53" fill={glass} stroke="none" />
      <path d="M59 75h6" stroke={highlight} />
      {children}
    </g>
  );
}

function Server() {
  return (
    <>
      {[43, 25, 7].map((y) => (
        <g transform={`translate(64 ${y})`} key={y}>
          <path d="M-47 20v10L0 51l47-21V20Z" fill={side} stroke={soft} />
          <path d="M-47 20 0 0l47 20L0 41Z" fill={face} />
          <path d="M0 42v8m-40-21 13 6" stroke={soft} />
          <path d="m30 33 .1 0m5-2 .1 0m5-2 .1 0" stroke={accent} strokeWidth="3" />
        </g>
      ))}
      <path d="M49 25l12 6 18-10" stroke={accent} strokeWidth="3" />
    </>
  );
}

function Code({ suggestion = false }: { suggestion?: boolean }) {
  return (
    <Window>
      <path d="M33 37v41m-10-36h3m-3 9h3m-3 9h3m-3 9h3" stroke={soft} />
      <path d="M41 41h23m-16 9h15m-15 9h24m-31 9h12" stroke={accent} strokeWidth="3" />
      <path d="M71 41h14m-14 9h21M79 59h8" stroke={highlight} strokeWidth="3" />
      {suggestion && (
        <>
          <rect x="56" y="55" width="60" height="24" rx="4" fill={side} stroke={accent} />
          <path d="M68 72V62m-4 4 4-4 4 4m7 1h26" stroke={accent} strokeWidth="2.5" />
        </>
      )}
    </Window>
  );
}

function Drawing({ id, alternate }: { id: StageId; alternate: boolean }) {
  switch (id) {
    case 'request':
      return (
        <Window>
          <path d="M27 41q0-5 5-5h32q5 0 5 5v20q0 5-5 5H44l-10 8v-8h-2q-5 0-5-5Z" fill={glass} stroke={accent} />
          <path d="m40 58 7-16 7 16m-11-5h8" stroke={accent} strokeWidth="2.6" />
          <path d="M62 55q0-5 5-5h31q5 0 5 5v20q0 5-5 5h-3v8l-10-8H67q-5 0-5-5Z" fill={accent} stroke={side} />
          <path d="M82 56v4m-10 0h20m-5 0q-2 10-13 14m3-11q3 8 14 11" stroke={side} strokeWidth="2.4" />
        </Window>
      );
    case 'validate':
      return <Server />;
    case 'translate':
      return (
        <g transform="translate(64 49) scale(1 .69) rotate(45)">
          {[-27, -13.5, 0, 13.5, 27].map(n => (
            <path key={n} d={`M${n}-53v14m0 78v14M-53 ${n}h14m78 0h14`} stroke={soft} strokeWidth="5" />
          ))}
          <rect x="-41" y="-41" width="82" height="82" rx="6" fill={side} />
          <rect x="-45" y="-45" width="82" height="82" rx="6" fill={face} />
          <rect x="-32" y="-32" width="56" height="56" rx="4" fill={glass} stroke={accent} />
          <path d="M-19-17 10 10m-29 0 29-27M-19-17V10h29v-27Z" stroke={accent} />
          <path d="M-19-17h.1M10-17h.1M-19 10h.1M10 10h.1" stroke={accent} strokeWidth="8" />
          <circle cx="-4" cy="-4" r="6" fill={highlight} stroke="none" />
        </g>
      );
    case 'history':
      return (
        <>
          {[0, 1, 2].map(i => (
            <g key={i} transform={`translate(${16 + i * 5} ${22 + i * 10}) skewY(-9)`}>
              <rect width="76" height="52" rx="6" fill={face} />
              <path d="M10 13h38m-38 9h53m-53 9h26" stroke={soft} strokeWidth="3" />
            </g>
          ))}
          <circle cx="91" cy="65" r="23" fill={glass} stroke={accent} strokeWidth="2" />
          <path d="M91 51v14l10 5" stroke={highlight} strokeWidth="3" />
        </>
      );
    case 'prepare':
      return (
        <>
          <rect x="15" y="14" width="88" height="60" rx="3" transform="rotate(-12 59 44)" fill={face} stroke={soft} />
          <g transform="rotate(7 65 54)">
            <rect x="19" y="23" width="94" height="65" rx="3" fill={face} />
            <g transform="translate(26 30)"><Landscape /></g>
          </g>
        </>
      );
    case 'session':
      return (
        <Television>
          <path d="M28 32h20m-20 7h14m-14 7h17m-17 10h11" stroke={soft} strokeWidth="3" />
          <g transform="translate(62 27)" stroke={accent} strokeWidth="3" strokeLinecap="square">
            <path d="M1 1h12v12H1zM23 1h12v12H23zM1 23h12v12H1zM7 7h.1M29 7h.1M7 29h.1M22 23h4v5h9m-13 7h4m9-13v1m-3 12h3M18 14v5h-7m12-1h4" />
          </g>
        </Television>
      );
    case 'upload':
      return (
        <Window>
          <g transform="translate(22 38) scale(.53 .65)"><Landscape /></g>
          <path d="M86 67V43m-9 9 9-9 9 9M73 65v7h26v-7" stroke={accent} strokeWidth="2.8" />
          <path d="M23 77h40" stroke={soft} strokeWidth="3" />
          <path d={alternate ? 'M23 77h40' : 'M23 77h12'} stroke={accent} strokeWidth="3" />
        </Window>
      );
    case 'verify':
      return <Television><g transform="translate(22 22)"><Landscape /></g></Television>;
    case 'discover':
      return (
        <g transform="rotate(-12 64 50)">
          <rect x="39" y="7" width="48" height="88" rx="10" stroke={soft} fill={side} />
          <rect x="42" y="5" width="48" height="88" rx="10" fill={face} />
          <path d="M60 11h12M57 87h18" stroke={soft} strokeWidth="3" />
          <circle cx="66" cy="42" r="17" fill={glass} stroke={accent} />
          <circle cx="66" cy="42" r="7" fill={accent} stroke="none" />
          <path d="M66 29v1m0 24v1m12-13h1m-26 0h1M54 67h6m12 0h6M54 75h6m12 0h6" strokeWidth="3" />
          <path d="M95 24q7 7 0 14m6-20q13 13 0 26" stroke={accent} strokeWidth="2.5" />
        </g>
      );
    case 'pair':
      return (
        <Television>
          <path d="M39 32h46M48 62h28" stroke={soft} strokeWidth="3" />
          <path d="M32 47h.1m12 0h.1m12 0h.1m12 0h.1m12 0h.1m12 0h.1" stroke={accent} strokeWidth="6" />
        </Television>
      );
    case 'connect':
      return (
        <>
          <path d="M12 42h19l8 8h50l9-9h18M12 65h22l8-8h44l10 8h20" stroke={soft} />
          {[12, 116].map(x => <path key={x} d={`M${x} 42h.1m0 23h.1`} strokeWidth="6" stroke={accent} />)}
          <path d="M47 45V32a17 17 0 0 1 34 0v13" stroke={ink} strokeWidth="6" />
          <rect x="36" y="40" width="56" height="43" rx="7" fill={face} />
          <path d="M64 59v9" stroke={accent} strokeWidth="4" />
          <circle cx="64" cy="57" r="5" fill={accent} stroke="none" />
        </>
      );
    case 'control':
      return (
        <Television>
          <path d="m56 32 18 11-18 11Z" fill={accent} stroke="none" />
          <path d="M24 62h76" stroke={soft} strokeWidth="2.5" />
          <path d="M24 62h34" stroke={accent} strokeWidth="2.5" />
          <circle cx="58" cy="62" r="3" fill={accent} stroke="none" />
        </Television>
      );
    case 'manifest':
      return <Code />;
    case 'parse':
      return (
        <g transform="translate(12 12) skewY(-6)">
          <rect x="7" y="8" width="69" height="76" rx="5" stroke={soft} fill={face} />
          <path d="M19 22h21m-15 9h33m-33 9h18m-18 9h29m-29 9h13m-19 9h8" stroke={soft} strokeWidth="3" />
          <path d="M84 62l17 19" stroke={ink} strokeWidth="8" />
          <circle cx="69" cy="48" r="24" fill={glass} stroke={accent} strokeWidth="3" />
          <path d="m60 41-6 7 6 7m18-14 6 7-6 7m-6-16-6 18" stroke={accent} strokeWidth="2.5" />
        </g>
      );
    case 'lookup':
      return (
        <>
          <path d="m16 32 37-19 38 19v39L53 90 16 71Z" fill={face} />
          <path d="m16 32 37 19 38-19M53 51v39" />
          <path d="m35 23 37 18v13" stroke={soft} strokeWidth="6" />
          <path d="m26 54 15 8m-15 0 10 5" stroke={soft} />
          <path d="m92 37 21 8v15q0 15-21 26-21-11-21-26V45Z" stroke={accent} fill={glass} strokeWidth="2" />
          <path d="m83 59 7 7 12-14" stroke={accent} strokeWidth="3" />
        </>
      );
    case 'hints':
      return <Code suggestion />;
    case 'weather':
      return (
        <>
          <circle cx="78" cy="35" r="18" fill={highlight} stroke="none" />
          <path d="M78 6v5m0 48v5M49 35h5m48 0h5M58 15l4 4m32 32 4 4M58 55l4-4m32-32 4-4" stroke={highlight} strokeWidth="3" />
          <path d="M36 77a16 16 0 0 1-1-32 23 23 0 0 1 44 7 13 13 0 1 1 3 25Z" fill={face} />
          <path d="M43 70h48q13 0 11-10m-38 19h39q13 0 9 10M49 87h34" stroke={accent} strokeWidth="3" />
        </>
      );
    case 'kit':
      return (
        <>
          <path d="m50 13-20 8-15 25 19 10 5-9v41q25 5 50 0V47l5 9 19-10-15-25-20-8Z" fill={face} />
          <path d="m19 39 18 10m72-10L91 49M39 61h50M39 69h50" stroke={accent} strokeWidth="4" />
          <path d="M50 13q14 26 28 0m-14 13v62M30 21l9 26m59-26-9 26" />
          <path d="M74 40h8" stroke={highlight} strokeWidth="4" />
        </>
      );
    case 'sync':
      return (
        <>
          <circle cx="29" cy="64" r="21" stroke={ink} strokeWidth="3" />
          <circle cx="98" cy="64" r="21" stroke={ink} strokeWidth="3" />
          <path d="M29 64 49 39h36L60 64H29m31 0L44 28m54 36L80 21h15q7 3 0 10" stroke={accent} strokeWidth="3.5" />
          <path d="M37 27h17m1 43 10-12" strokeWidth="4" />
          <circle cx="60" cy="64" r="5" fill={face} />
        </>
      );
    case 'stats':
      return (
        <Window>
          <path d="m24 39 5 4-5 4m10 0h7" stroke={accent} strokeWidth="2.5" />
          <path d="M25 71v-9m12 9V58m12 13V47m12 24V54m12 17V43m12 28V55m12 16V39" stroke={accent} strokeWidth="6" strokeLinecap="butt" />
          <path d="M20 75h83" stroke={soft} />
        </Window>
      );
    case 'content':
      return (
        <g transform="translate(5 4) skewY(-6)">
          <rect x="23" y="13" width="63" height="74" rx="5" fill={side} stroke={soft} />
          <path d="M34 21h45l18 18v55H34Z" fill={face} />
          <path d="M79 21v18h18M45 38h18m-18 7h28" stroke={soft} />
          <path d="M56 55q-6 0-6 6v4q0 4-5 4 5 0 5 5v3q0 6 6 6m18-28q6 0 6 6v4q0 4 5 4-5 0-5 5v3q0 6-6 6m-12-14h.1m6 0h.1" stroke={accent} strokeWidth="2.8" />
        </g>
      );
    case 'public':
      return (
        <Window>
          <path d="M25 42h36" strokeWidth="4" />
          <path d="M25 55h12v8H25zm0 14h12v8H25z" fill={glass} stroke={accent} />
          <path d="M45 58h46M45 72h34" stroke={soft} strokeWidth="3" />
          <path d="m92 43 6 5-6 5m-8-5h14" stroke={accent} />
        </Window>
      );
    case 'desktop':
      return (
        <>
          <path d="M45 78v8l-9 5h56l-9-5v-8" fill={side} />
          <rect x="17" y="9" width="94" height="71" rx="7" fill={face} />
          <rect x="25" y="17" width="78" height="53" rx="3" fill={glass} stroke={soft} />
          <path d="M25 63h78m-72 4h12m50 8h5" stroke={accent} strokeWidth="2" />
          <rect x="38" y="24" width="52" height="33" fill={face} stroke={ink} />
          <path d="M40 28h48" stroke={accent} strokeWidth="5" strokeLinecap="butt" />
          <path d="M44 39v11h16V39h-8l-2-3h-6zm22 0v11h16V39h-8l-2-3h-6z" stroke="none" fill={highlight} />
        </>
      );
    case 'detail':
      return (
        <Window>
          <path d="M26 43h30" strokeWidth="4" />
          <path d="M26 53h49m-49 8h62m-62 8h42" stroke={soft} strokeWidth="3" />
          <path d="M80 14v34l9-7 9 7V14Z" stroke={accent} fill={glass} />
        </Window>
      );
  }
}

export function StageIllustration({ id, alternate }: { id: StageId; alternate: boolean }) {
  return (
    <svg className={styles.illustration} aria-hidden="true" viewBox="0 0 128 100"
      fill="none" stroke={ink} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      <Drawing id={id} alternate={alternate} />
    </svg>
  );
}
