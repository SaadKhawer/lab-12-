import { Card } from './ui/Card.jsx';
import styles from './UserCard.module.css';

/**
 * Displays a user object using optional chaining (?.) and nullish coalescing (??)
 * so missing nested properties render safe fallbacks without crashing.
 */
export function UserCard({ user }) {
  const name = user?.name ?? 'Unknown user';
  const email = user?.email ?? 'No email available';
  const city = user?.address?.city ?? 'Unknown city';
  const companyName = user?.company?.name ?? 'Unknown company';
  const lat = user?.address?.geo?.lat ?? 'N/A';
  const lng = user?.address?.geo?.lng ?? 'N/A';

  const coordsFooter = (
    <span className={styles.coords}>
      Coordinates: {lat}, {lng}
    </span>
  );

  return (
    <Card title={name} footer={coordsFooter}>
      <dl className={styles.details}>
        <div className={styles.row}>
          <dt className={styles.term}>Email</dt>
          <dd className={styles.value}>{email}</dd>
        </div>
        <div className={styles.row}>
          <dt className={styles.term}>City</dt>
          <dd className={styles.value}>{city}</dd>
        </div>
        <div className={styles.row}>
          <dt className={styles.term}>Company</dt>
          <dd className={styles.value}>{companyName}</dd>
        </div>
      </dl>
    </Card>
  );
}
