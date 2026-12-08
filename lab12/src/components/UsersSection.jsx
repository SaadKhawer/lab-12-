import { API_URL } from '../config.js';
import { useFetch } from '../hooks/useFetch.js';
import { UserCard } from './UserCard.jsx';
import { ErrorMessage } from './ui/ErrorMessage.jsx';
import { Spinner } from './ui/Spinner.jsx';
import styles from './UsersSection.module.css';

const FALLBACK_TEST_USER = {
  id: 'fallback-demo',
  name: 'Saad Demo (Missing Address & Company)',
  email: 'saad.demo@example.com',
};

/**
 * Loads /users from JSONPlaceholder and appends a hard-coded incomplete user
 * to prove optional chaining and nullish coalescing fallbacks are safe.
 */
export function UsersSection() {
  const { data: users, loading, error, refetch } = useFetch(`${API_URL}/users`);

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.heading}>Users &amp; Nested Property Safety</h2>
        <p className={styles.subtitle}>
          Loaded from <code>/users</code> plus one hard-coded user without{' '}
          <code>address</code> or <code>company</code>.
        </p>
      </div>

      {loading && <Spinner label="Loading users..." />}

      {error && <ErrorMessage message={error} onRetry={refetch} />}

      {!loading && !error && (
        <div className={styles.grid}>
          <UserCard key={FALLBACK_TEST_USER.id} user={FALLBACK_TEST_USER} />
          {(users ?? []).map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </section>
  );
}
