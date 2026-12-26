'use client';

import Image from 'next/image';
import { useId, useState, type KeyboardEvent } from 'react';
import { pult, tapFrame, type RemoteKey } from './pult';
import styles from './PultRemote.module.css';

interface Props {
  photos: { src: string; alt: string }[];
  preview: boolean;
}

const arrows: Record<string, RemoteKey> = {
  ArrowUp: 'Up', ArrowDown: 'Down', ArrowLeft: 'Left', ArrowRight: 'Right',
};

function move(index: number, key: RemoteKey) {
  const column = index % 3;
  switch (key) {
    case 'Up':
    case 'Down': return (index + 3) % 6;
    case 'Left': return index + (column === 0 ? 2 : -1);
    case 'Right': return index + (column === 2 ? -2 : 1);
    case 'OK': return index;
  }
}

export function PultRemote({ photos, preview }: Props) {
  const id = useId();
  const captionId = preview ? id : 'architecture';
  const [screen, setScreen] = useState({ index: 1, open: false, key: 'Right' as RemoteKey, taps: 0 });
  const { index, open, key, taps } = screen;
  const { number, hex, fields } = tapFrame(key);

  function press(key: RemoteKey) {
    setScreen(previous => ({
      index: move(previous.index, key),
      open: key === 'OK' ? !previous.open : previous.open,
      key,
      taps: previous.taps + 1,
    }));
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const key = arrows[event.key];
    if (key) {
      event.preventDefault();
      press(key);
    }
  }

  return (
    <figure className={styles.figure} data-preview={preview} aria-labelledby={captionId}>
      <figcaption className={styles.caption}>
        {preview ? <span className={styles.hidden} id={id}>{pult.caption}</span> : <h2 id={captionId}>{pult.caption}</h2>}
        <p id={id + '-instructions'}>Use the arrows to browse photos on the simulated TV. Press OK to open or close one.</p>
      </figcaption>
      <div className={styles.diagram}>
        <div className={styles.phone}>
          <div className={styles.app} aria-hidden="true">Pult</div>
          <div className={styles.pad} role="group" aria-label="iPhone remote" aria-describedby={id + '-instructions'} onKeyDown={onKeyDown}>
            {(['Up', 'Left', 'OK', 'Right', 'Down'] as const).map(button => (
              <button type="button" key={button} aria-label={button} data-key={button}
                data-last={button === key} onClick={() => press(button)}>
                {button === 'OK' ? 'OK' : (
                  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m6 15 6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            ))}
          </div>
          <span className={styles.target} aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor">
              <rect x="1" y="2.5" width="14" height="9.5" rx="1" />
              <path d="M5 14h6" />
            </svg>
            Google TV
          </span>
        </div>
        <div className={styles.link} aria-hidden="true">
          {taps > 0 && <i key={taps} />}
          <span>Encrypted local connection</span>
        </div>
        <div className={styles.tv} aria-hidden="true">
          <div className={styles.screen} data-open={open}>
            {photos.map(({ src }, i) => (
              <div key={src} data-selected={i === index}>
                <Image src={src} alt="" fill sizes={open && i === index ? '(max-width: 480px) 60vw, 420px' : '140px'} />
              </div>
            ))}
          </div>
        </div>
        <div className={styles.packet}>
          <div className={styles.command}>
            <strong>Pult sends “{key}”</strong>
            <span>Android key {number} is <b>{hex}</b> in hex.</span>
          </div>
          <div className={styles.bytes}>
            {fields.map(({ bytes, label, isButton }) => (
              <span key={bytes[0]} data-button={isButton}>
                <code>{isButton ? <>{bytes[0]} <b>{hex}</b></> : bytes.join(' ')}</code>
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.hidden} role="status" aria-atomic="true">
        {key}, Android key {number}, hex {hex}. Photo {index + 1} of {photos.length} {open ? 'open' : 'selected'}. {photos[index].alt}
      </div>
      <details className={styles.guide} open={!preview}>
        <summary>{pult.guide}</summary>
        <p>{pult.explanation}</p>
        <dl>
          {fields.map(({ bytes, meaning, isButton }) => (
            <div key={bytes[0]} data-button={isButton}>
              <dt><code>{bytes.join(' ')}</code></dt>
              <dd>{meaning}</dd>
            </div>
          ))}
        </dl>
        <p>{pult.connection}</p>
      </details>
    </figure>
  );
}
