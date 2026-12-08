import { Children, cloneElement, isValidElement } from 'react';
import styles from './ButtonGroup.module.css';

/**
 * Compound container that injects shared size (and optional variant) props
 * into every child Button via Children.map and cloneElement.
 */
export function ButtonGroup({ size, variant, children }) {
  const sharedProps = {
    ...(size ? { size } : {}),
    ...(variant ? { variant } : {}),
  };

  return (
    <div className={styles.group} role="group">
      {Children.map(children, (child) => {
        if (!isValidElement(child)) return child;
        return cloneElement(child, sharedProps);
      })}
    </div>
  );
}
