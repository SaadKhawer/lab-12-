import styles from './Card.module.css';

/**
 * Reusable container card with an optional title and an optional JSX footer slot.
 */
export function Card({ title, children, footer }) {
  return (
    <section className={styles.card}>
      {title && (
        <header className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
        </header>
      )}
      <div className={styles.body}>{children}</div>
      {footer && <footer className={styles.footer}>{footer}</footer>}
    </section>
  );
}
