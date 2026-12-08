import { Button } from './Button.jsx';
import styles from './ErrorMessage.module.css';

/**
 * Displays an error alert with an optional Try again button when onRetry is provided.
 */
export function ErrorMessage({ message, onRetry }) {
  return (
    <div className={styles.alert} role="alert">
      <span className={styles.text}>{message}</span>
      {onRetry && (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
