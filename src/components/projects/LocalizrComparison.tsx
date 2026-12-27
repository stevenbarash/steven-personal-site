import { Fragment, type ReactNode } from 'react';
import { localizrComparison } from '@/content/localizr';
import styles from './LocalizrComparison.module.css';

export function LocalizrComparison({ children }: { children: ReactNode }) {
  const { title, prompt, examples } = localizrComparison;
  return (
    <section id="translation" aria-labelledby="translation-heading" className={styles.comparison}>
      <div>
        <h2 id="translation-heading">{title}</h2>
        <p id="translation-prompt">{prompt}</p>
      </div>
      <fieldset aria-labelledby="translation-prompt">
        <div className={styles.choices}>
          {examples.map(({ phrase, translations }, index) => (
            <Fragment key={phrase}>
              <label>
                <input type="radio" name="phrase" value={phrase} defaultChecked={index === 0}
                  aria-describedby={`translations-${index}`} />
                {phrase}
              </label>
              <dl id={`translations-${index}`}>
                {translations.map(({ lang, region, parts: [start, term, end] }) => (
                  <div key={lang}>
                    <dt>{region}</dt>
                    <dd lang={lang}>{start}<strong>{term}</strong>{end}</dd>
                  </div>
                ))}
              </dl>
            </Fragment>
          ))}
        </div>
      </fieldset>
      <div className={styles.links}>{children}</div>
    </section>
  );
}
