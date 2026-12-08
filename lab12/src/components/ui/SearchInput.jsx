import { useId } from 'react';
import styles from './SearchInput.module.css';

/**
 * Controlled text input with no internal state.
 * Calls onChange(newText) with the updated string value.
 */
export function SearchInput({ value, onChange, label, placeholder = '' }) {
  const inputId = useId();

  return (
    <div className={styles.field}>
      {label && (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        type="text"
        className={styles.input}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}
