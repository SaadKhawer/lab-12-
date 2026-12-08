import { useId, useState } from 'react';
import { API_URL } from '../config.js';
import { Button } from './ui/Button.jsx';
import { Card } from './ui/Card.jsx';
import { ErrorMessage } from './ui/ErrorMessage.jsx';
import { SearchInput } from './ui/SearchInput.jsx';
import styles from './NewPostForm.module.css';

/**
 * Controlled form that sends a POST /posts request and keeps input on failure.
 */
export function NewPostForm({ onPostCreated }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const bodyId = useId();

  const isInvalid = !title.trim() || !body.trim();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isInvalid || submitting) return;

    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: trimmedTitle,
          body: trimmedBody,
          userId: 1,
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to create post (status ${response.status})`);
      }

      const created = await response.json();
      const uniqueId = `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

      onPostCreated({
        ...created,
        id: uniqueId,
        title: trimmedTitle,
        body: trimmedBody,
        isNew: true,
      });

      setTitle('');
      setBody('');
    } catch (err) {
      setError(err.message || 'Unable to create post.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card title="Create a New Post">
      <form className={styles.form} onSubmit={handleSubmit}>
        <SearchInput
          label="Post title"
          placeholder="Enter a post title..."
          value={title}
          onChange={setTitle}
        />

        <div className={styles.field}>
          <label className={styles.label} htmlFor={bodyId}>
            Post text
          </label>
          <textarea
            id={bodyId}
            className={styles.textarea}
            rows={3}
            placeholder="Write the post content..."
            value={body}
            onChange={(event) => setBody(event.target.value)}
          />
        </div>

        {error && <ErrorMessage message={error} />}

        <div className={styles.actions}>
          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={isInvalid || submitting}
          >
            {submitting ? 'Adding post...' : 'Add post'}
          </Button>
        </div>
      </form>
    </Card>
  );
}
