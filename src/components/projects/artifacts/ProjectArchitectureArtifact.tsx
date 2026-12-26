'use client';

import { useId, useState, type ReactNode } from 'react';
import { scenarioLinks, type ProjectArchitecture, type ScenarioIndex } from './projectArchitectures';
import { ProjectDrawing } from './ProjectDrawing';
import styles from './ProjectArchitectureArtifact.module.css';

export function ProjectArchitectureArtifact({ architecture, preview }: {
  architecture: ProjectArchitecture;
  preview: boolean;
}) {
  const id = useId();
  const captionId = preview ? id : 'architecture';
  const { caption, stages, scenarios } = architecture;
  const [choice, setChoice] = useState<ScenarioIndex>(0);
  const [selected, setSelected] = useState(0);
  const [revision, setRevision] = useState(0);
  const route = scenarioLinks(architecture, choice);
  const inspected = stages[selected];
  const hasAlternatePath = architecture.links.some(link => link.only !== undefined);

  function choose(index: ScenarioIndex, stage: number = scenarios[index].inspect) {
    setChoice(index);
    setSelected(stage);
    setRevision(n => n + 1);
  }

  function step(index: number, content: ReactNode) {
    const stage = stages[index];
    const active = route.some(link => link.from === index || link.to === index);
    const next = active ? choice : choice === 0 ? 1 : 0;
    const description = `${id}-${stage.id}`;
    // Replay the line trace without remounting a focused button or a photograph.
    const replay = architecture.slug === 'localizr' || architecture.slug === 'pult' || architecture.slug === 'uptick';
    const diagramLabel = (
      <span id={description} key={replay ? revision : undefined}>
        {content}
        {!preview && !active && <span className={styles.srOnly}>Switches to {scenarios[next].name}.</span>}
      </span>
    );
    if (preview) {
      return <div className={styles.step} data-stage={stage.id} data-active={active}>{diagramLabel}</div>;
    }
    return (
      <button type="button" className={styles.step} data-stage={stage.id} data-active={active}
        title={active ? stage.label : `${stage.label} · ${scenarios[next].name}`}
        aria-label={stage.label} aria-pressed={index === selected} aria-describedby={description}
        onClick={() => choose(next, index)}>
        {diagramLabel}
      </button>
    );
  }

  return (
    <figure className={styles.figure} aria-labelledby={captionId} data-preview={preview}>
      <figcaption className={styles.caption}>
        {preview ? <span className={styles.srOnly} id={id}>{caption}</span> : (
          <div>
            <h2 id={captionId}>{caption}</h2>
            <p>Choose a step for details.{hasAlternatePath && ' Dimmed steps switch paths.'}</p>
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
      <div className={styles.body} role="group" aria-label={`${caption} diagram`}>
        <div className={styles.drawing} data-run={revision || undefined}>
          <ProjectDrawing kind={architecture.slug} alternate={choice === 1} step={step} />
          <ul className={styles.srOnly} aria-label="Connections">
            {route.map(({ from, to, label }) => (
              <li key={`${from}-${to}`}>{stages[from].label} to {stages[to].label} ({label})</li>
            ))}
          </ul>
        </div>
        <div className={styles.notes} aria-live="polite" aria-atomic="true">
          {preview ? <p>{scenarios[choice].summary}</p> : (
            <>
              <span className={styles.tag}>{inspected.tag}</span>
              <h3>{inspected.label}</h3>
              <p>{choice === 1 ? inspected.alternateDescription ?? inspected.description : inspected.description}</p>
            </>
          )}
        </div>
      </div>
    </figure>
  );
}
