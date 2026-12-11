'use client';

import { useId, useState } from 'react';
import { Schematic, type SchematicLabels } from '@once-ui-system/core/components/Schematic';
import type { ProjectArchitecture } from './projectArchitectures';
import styles from './ProjectArchitectureArtifact.module.css';

const labels: Partial<SchematicLabels> = { flowsHeading: 'Connections' };

export function ProjectArchitectureArtifact({ architecture }: { architecture: ProjectArchitecture }) {
  const captionId = useId();
  const { caption, stages, links, viewBox } = architecture;
  const [selected, setSelected] = useState(stages[0]);

  function selectStage(id: string) {
    const stage = stages.find((stage) => stage.id === id);
    if (stage) setSelected(stage);
  }

  return (
    <figure className={styles.figure} aria-labelledby={captionId}>
      <figcaption>
        <h2 className={styles.heading} id={captionId}>{caption}</h2>
        <p className={styles.hint}>Select a stage to see what happens there.</p>
      </figcaption>
      <div className={styles.panel}>
        <div className={styles.canvas}>
          <Schematic
            aria-label={`${caption} diagram`}
            className={styles.schematic}
            labels={labels}
            links={links}
            minWidth={0}
            nodes={stages}
            onNodeSelect={selectStage}
            selected={selected.id}
            viewBox={viewBox}
          />
        </div>
        <div className={styles.inspector} aria-live="polite" aria-atomic="true">
          <h3>{selected.label}</h3>
          <p>{selected.description}</p>
        </div>
      </div>
    </figure>
  );
}
