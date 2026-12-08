import styles from './Spinner.module.css';

/**
 * Animated CSS loading spinner with an accessible label.
 */
export function Spinner({ label = 'Loading...' }) {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <span className={styles.circle} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
    </div>
  );
}
