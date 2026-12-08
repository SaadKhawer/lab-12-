import { API_URL } from '../config.js';
import { useFetch } from '../hooks/useFetch.js';
import { ErrorMessage } from './ui/ErrorMessage.jsx';
import { Spinner } from './ui/Spinner.jsx';
import styles from './PostComments.module.css';

/**
 * Renders a post's body and fetches /posts/:id/comments only while mounted
 * (i.e., when its AccordionItem is open).
 */
export function PostComments({ post }) {
  const commentsUrl = post.isNew
    ? null
    : `${API_URL}/posts/${post.id}/comments`;

  const { data: comments, loading, error, refetch } = useFetch(commentsUrl);

  return (
    <div className={styles.wrapper}>
      <p className={styles.postBody}>{post.body}</p>

      <div className={styles.commentsSection}>
        <h3 className={styles.heading}>Comments</h3>

        {post.isNew && (
          <p className={styles.muted}>No comments yet on this newly created post.</p>
        )}

        {!post.isNew && loading && <Spinner label="Loading comments..." />}

        {!post.isNew && error && (
          <ErrorMessage message={error} onRetry={refetch} />
        )}

        {!post.isNew && !loading && !error && comments && comments.length === 0 && (
          <p className={styles.muted}>No comments found.</p>
        )}

        {!post.isNew && !loading && !error && comments && comments.length > 0 && (
          <ul className={styles.list}>
            {comments.map((comment) => (
              <li key={comment.id} className={styles.comment}>
                <div className={styles.meta}>
                  <strong className={styles.name}>{comment.name}</strong>
                  <span className={styles.email}>{comment.email}</span>
                </div>
                <p className={styles.commentBody}>{comment.body}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
