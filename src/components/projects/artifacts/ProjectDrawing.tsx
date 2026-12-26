import Image from 'next/image';
import type { ReactNode } from 'react';
import { Win95Icon } from '@/components/ui/win95/Win95Icon';
import type { ProjectArchitecture } from './projectArchitectures';
import styles from './ProjectDrawing.module.css';

interface DrawingProps {
  alternate: boolean;
  step: (index: number, content: ReactNode) => ReactNode;
}

function Message({ children, direction = 'send' }: {
  children: ReactNode;
  direction?: 'send' | 'receive' | 'both' | 'skip';
}) {
  return (
    <span className={styles.message} data-direction={direction}>
      <span>{children}</span>
      {direction !== 'skip' && <span className={styles.line} aria-hidden="true"><i /></span>}
    </span>
  );
}

function Translation({ alternate, step }: DrawingProps) {
  return (
    <div className={styles.translation}>
      <span className={styles.actor}>Browser</span>
      <span className={styles.actor}>Localizr API</span>
      <span className={styles.actor}>Model</span>
      {step(0, <Message>Text + locale</Message>)}
      {step(1, <span className={styles.check}>Session &amp; dialect</span>)}
      {step(2, alternate ? <Message direction="skip">No model call</Message> : (
        <>
          <Message>Regional prompt</Message>
          <Message direction="receive">Token stream</Message>
        </>
      ))}
      {step(3, <Message direction="receive">{alternate ? 'Cached result' : 'Translation'}</Message>)}
    </div>
  );
}

function Remote({ alternate, step }: DrawingProps) {
  return (
    <div className={styles.remote}>
      <span className={styles.actor}>iPhone</span>
      <span className={styles.actor}>Google TV</span>
      {step(0, <Message direction={alternate ? 'skip' : 'both'}>{alternate ? 'Saved TV' : 'Bonjour discovery'}</Message>)}
      {step(1, alternate ? <Message direction="skip">Paired · identity in Keychain</Message> : (
        <Message direction="both">Pairing code · <code>6467</code></Message>
      ))}
      {step(2, <Message direction="both">Mutual TLS · <code>6466</code></Message>)}
      {step(3, <Message><code>RemoteKeyInject</code></Message>)}
    </div>
  );
}

function Artwork({ alternate, step }: DrawingProps) {
  return (
    <div className={styles.artwork}>
      {step(0, <>
        <span className={styles.originals}>
          <Image src="/images/photos/uploads/amsterdam.jpg" alt="Two cyclists in Amsterdam" width={120} height={80} />
          {alternate && <Image src="/images/photos/uploads/tashkent-watermelons.jpg" alt="Watermelon cart in Tashkent" width={80} height={80} />}
        </span>
        <span>{alternate ? 'JPEG files' : 'JPEG file'}</span>
      </>)}
      {step(1, <span>Upload URL<br /><small>via QR code</small></span>)}
      <svg aria-hidden="true" viewBox="0 0 60 100" preserveAspectRatio="none">
        <path d="M0 25H6Q12 25 12 30V70Q12 75 6 75H0M12 50H58" />
      </svg>
      {step(2, <span className={styles.transfer}>{alternate ? '≤ 50' : '1 file'}</span>)}
      {step(3, <>
        <span className={styles.mat}>
          <Image src="/images/photos/uploads/amsterdam.jpg" alt="Uncropped photo fitted to the TV with a neutral mat" width={480} height={320} />
        </span>
        <span>3840 × 2160</span>
      </>)}
    </div>
  );
}

function Dependency({ alternate, step }: DrawingProps) {
  return (
    <div className={styles.dependency}>
      {step(0, <><small>package.json</small><code>&quot;demo&quot;: <b>&quot;^1.2.0&quot;</b></code></>)}
      {step(1, <><small>{alternate ? 'Manifest minimum' : 'Lockfile pin'}</small><code>demo@<b>{alternate ? '1.2.0' : '1.2.4'}</b></code></>)}
      {step(2, <>
        <span>Registry <small>Latest version</small></span>
        <span>OSV <small>Advisories for <code>{alternate ? '1.2.0' : '1.2.4'}</code></small></span>
      </>)}
      {step(3, <span className={styles.hints}>Inline hints &amp; diagnostics in Zed</span>)}
    </div>
  );
}

function Rides({ step }: DrawingProps) {
  return (
    <div className={styles.commands}>
      {step(0, <><code>bike now</code><span>Open-Meteo <small>10 min cache</small></span></>)}
      {step(1, <><code>bike wear</code><span>Local rules <small>Clothing list</small></span></>)}
      {step(2, <><code>bike sync</code><span>Strava <small>Save activities</small></span></>)}
      {step(3, <><code>bike stats week</code><span>Local file <small>Weekly totals</small></span></>)}
    </div>
  );
}

function Catalog({ step }: DrawingProps) {
  return (
    <div className={styles.catalog}>
      {step(0, <code>src/content/projects.ts</code>)}
      {step(1, <span>Public index<code>/projects</code></span>)}
      {step(2, <span><Win95Icon name="folderOpen" size={16} /> Explorer<code>/desktop</code></span>)}
      {step(3, <code>/projects/<b>pult</b></code>)}
    </div>
  );
}

export function ProjectDrawing({ kind, ...props }: DrawingProps & { kind: ProjectArchitecture['slug'] }) {
  switch (kind) {
    case 'localizr': return <Translation {...props} />;
    case 'pult': return <Remote {...props} />;
    case 'hisense-canvas-art-import': return <Artwork {...props} />;
    case 'uptick': return <Dependency {...props} />;
    case 'bike-cli': return <Rides {...props} />;
    case 'personal-site': return <Catalog {...props} />;
  }
}
