import styles from './Button.module.css';

/**
 * Reusable button supporting variants (primary, secondary, danger),
 * sizes (sm, md), and forwarding all extra props via ...rest.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...rest
}) {
  const classes = [
    styles.button,
    styles[variant] ?? styles.primary,
    styles[size] ?? styles.md,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
