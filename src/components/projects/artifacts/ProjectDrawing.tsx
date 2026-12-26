import type { ReactNode } from 'react';
import styles from './ProjectDrawing.module.css';

interface DrawingProps {
  alternate: boolean;
  step: (index: number, content: ReactNode) => ReactNode;
}

function Message({ children, direction = 'send' }: {
  children: ReactNode;
  direction?: 'send' | 'receive' | 'skip';
}) {
  return (
    <span className={styles.message} data-direction={direction}>
      <span>{children}</span>
      {direction !== 'skip' && <span className={styles.line} aria-hidden="true"><i /></span>}
    </span>
  );
}

export function Translation({ alternate, step }: DrawingProps) {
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
