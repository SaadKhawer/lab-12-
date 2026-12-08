import { Children, isValidElement, useState } from 'react';
import styles from './Accordion.module.css';

/**
 * Compound accordion component. Converts children with Children.toArray,
 * reads child.props.title for each header button, and renders only the open item.
 */
export function Accordion({ children }) {
  const [openIndex, setOpenIndex] = useState(null);
  const items = Children.toArray(children).filter(isValidElement);

  const handleToggle = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <div className={styles.accordion}>
      {items.map((child, index) => {
        const isOpen = openIndex === index;
        const { title, badge, action, error } = child.props;

        return (
          <div key={child.key ?? index} className={styles.item}>
            <div className={styles.headerRow}>
              <button
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                onClick={() => handleToggle(index)}
              >
                <span className={styles.titleText}>{title}</span>
                {badge && <span className={styles.badge}>{badge}</span>}
                <span className={styles.chevron} aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              {action && <div className={styles.action}>{action}</div>}
            </div>
            {error && <div className={styles.itemError}>{error}</div>}
            {isOpen && <div className={styles.panel}>{child}</div>}
          </div>
        );
      })}
    </div>
  );
}
