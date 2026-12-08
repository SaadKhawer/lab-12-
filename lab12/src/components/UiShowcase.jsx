import { useState } from 'react';
import { Button } from './ui/Button.jsx';
import { Card } from './ui/Card.jsx';
import { ErrorMessage } from './ui/ErrorMessage.jsx';
import { Spinner } from './ui/Spinner.jsx';
import styles from './UiShowcase.module.css';

/**
 * Showcases all reusable UI components (Button variants/sizes, Card with footer slot,
 * Spinner, and ErrorMessage with retry).
 */
export function UiShowcase() {
  const [retryCount, setRetryCount] = useState(0);

  return (
    <div className={styles.stack}>
      <Card
        title="Button Variants & Sizes"
        footer={
          <span className={styles.footerNote}>
            Buttons forward extra props such as <code>disabled</code>,{' '}
            <code>type</code>, and <code>aria-*</code> via <code>...rest</code>.
          </span>
        }
      >
        <div className={styles.grid}>
          <div className={styles.group}>
            <h3 className={styles.label}>Size: md (default)</h3>
            <div className={styles.row}>
              <Button variant="primary" size="md">
                Primary (md)
              </Button>
              <Button variant="secondary" size="md">
                Secondary (md)
              </Button>
              <Button variant="danger" size="md">
                Danger (md)
              </Button>
            </div>
          </div>

          <div className={styles.group}>
            <h3 className={styles.label}>Size: sm</h3>
            <div className={styles.row}>
              <Button variant="primary" size="sm">
                Primary (sm)
              </Button>
              <Button variant="secondary" size="sm">
                Secondary (sm)
              </Button>
              <Button variant="danger" size="sm">
                Danger (sm)
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <Card
        title="Spinner & ErrorMessage (Static Demo)"
        footer={
          <span className={styles.footerNote}>
            Demo Try again button clicked: {retryCount} time(s)
          </span>
        }
      >
        <div className={styles.stack}>
          <Spinner label="Spinner component preview..." />
          <ErrorMessage
            message="Sample ErrorMessage preview (demo only — click Try again to test onRetry)."
            onRetry={() => setRetryCount((count) => count + 1)}
          />
        </div>
      </Card>
    </div>
  );
}
