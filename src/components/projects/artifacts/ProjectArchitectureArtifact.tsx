'use client';

import { useId, useState } from 'react';
import { scenarioLinks, type ProjectArchitecture, type ScenarioIndex } from './projectArchitectures';
import { StageIllustration } from './StageIllustration';
import styles from './ProjectArchitectureArtifact.module.css';

type WireProps = ReturnType<typeof scenarioLinks>[number] & { delay?: number };

function Wire({ from, to, label, delay }: WireProps) {
  const bridge = to - from === 2;
  const shape = bridge ? (
    <>
      <path className={styles.wide} d="M0 40V10Q0 1 3 1H97Q100 1 100 10V40" />
      <path className={styles.narrow} d="M0 0V11Q0 20 5 20H95Q100 20 100 29V40" />
    </>
  ) : <path d="M0 20H100" />;

  return (
    <div aria-hidden="true" className={styles.wire} data-from={from} data-bridge={bridge}
      style={{ gridColumn: `${from + 1} / ${to + 2}` }}>
      <div className={styles.track}>
        <svg viewBox="0 0 100 40" preserveAspectRatio="none">{shape}</svg>
        {delay !== undefined && <i className={styles.pulse} style={{ animationDelay: `${delay}ms` }} />}
        <span>{label}</span>
      </div>
    </div>
  );
}

export function ProjectArchitectureArtifact({ architecture, preview }: {
  architecture: ProjectArchitecture;
  preview: boolean;
}) {
  const id = useId();
  const captionId = preview ? id : 'architecture';
  const { caption, stages, links, scenarios } = architecture;
  const [choice, setChoice] = useState<ScenarioIndex>(0);
  const [selected, setSelected] = useState(0);
  const [revision, setRevision] = useState(0);
  const route = scenarioLinks(architecture, choice);
  const active = (index: number) => route.some(link => link.from === index || link.to === index);
  const inspected = stages[selected];
  const otherChoice = choice === 0 ? 1 : 0;
  const canSkip = links.some(link => link.only !== undefined);

  function choose(index: ScenarioIndex, stage: number = scenarios[index].inspect) {
    setChoice(index);
    setSelected(stage);
    setRevision(n => n + 1);
  }

  return (
    <figure className={styles.figure} aria-labelledby={captionId}>
      <figcaption className={styles.caption}>
        {preview ? <span id={id}>{caption}</span> : (
          <div>
            <h2 id={captionId}>{caption}</h2>
            <p>Select a stage for details.{canSkip && ' Dimmed stages switch paths.'}</p>
          </div>
        )}
        <div className={styles.options} role="radiogroup" aria-label={`${caption} scenarios`}>
          {scenarios.map(({ name }, index) => (
            <label key={name}>
              <input type="radio" name={id} checked={index === choice} onChange={() => choose(index as ScenarioIndex)} />
              <span>{name}</span>
            </label>
          ))}
        </div>
      </figcaption>

      <div className={styles.panel}>
        <div className={styles.map} role="group" aria-label={`${caption} diagram`}
          data-independent={!links.some(link => link.from === 1)}
          data-bridge={links.some(link => link.to - link.from === 2)}
          data-join={route.filter(link => link.to === 2).length === 2}>
          {route.map((link, index) => (
            <Wire key={`${revision}-${link.from}-${link.to}`} {...link} delay={revision ? index * 450 : undefined} />
          ))}
          {stages.map(({ id: stageId, label, tag }, index) => {
            const onRoute = active(index);
            const nextChoice = onRoute ? choice : otherChoice;
            const tagId = `${id}-${stageId}`;
            const contents = (
              <>
                <StageIllustration id={stageId} alternate={choice === 1} />
                <span className={styles.label}>{label}</span>
                <span id={tagId} className={styles.tag}>
                  {tag}
                  {!preview && !onRoute && <span className={styles.srOnly}>. Switches to {scenarios[nextChoice].name}.</span>}
                </span>
              </>
            );
            return (
              <div key={stageId} className={styles.position} data-index={index} data-active={onRoute}>
                {preview ? <div className={styles.stage}>{contents}</div> : (
                  <button type="button" className={styles.stage} aria-label={label} aria-pressed={index === selected}
                    aria-describedby={tagId}
                    onClick={() => choose(nextChoice, index)}>
                    {contents}
                  </button>
                )}
              </div>
            );
          })}
          <ul className={styles.srOnly} aria-label="Connections">
            {route.map(({ from, to, label }) => (
              <li key={`${from}-${to}`}>{stages[from].label} to {stages[to].label} ({label})</li>
            ))}
          </ul>
        </div>
        <div className={styles.readout} aria-live="polite" aria-atomic="true">
          {preview ? <p>{scenarios[choice].summary}</p> : (
            <div className={styles.inspector}>
              <h3>{inspected.label}</h3>
              <p>{choice === 1 ? inspected.alternateDescription ?? inspected.description : inspected.description}</p>
            </div>
          )}
        </div>
      </div>
    </figure>
  );
}
