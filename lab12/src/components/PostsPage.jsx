import { useState } from 'react';
import { API_URL } from '../config.js';
import { useFetch } from '../hooks/useFetch.js';
import { NewPostForm } from './NewPostForm.jsx';
import { PostComments } from './PostComments.jsx';
import { Accordion } from './ui/Accordion.jsx';
import { AccordionItem } from './ui/AccordionItem.jsx';
import { Button } from './ui/Button.jsx';
import { ButtonGroup } from './ui/ButtonGroup.jsx';
import { Card } from './ui/Card.jsx';
import { ErrorMessage } from './ui/ErrorMessage.jsx';
import { SearchInput } from './ui/SearchInput.jsx';
import { Spinner } from './ui/Spinner.jsx';
import styles from './PostsPage.module.css';

const POSTS_PER_PAGE = 5;

/**
 * Posts Explorer page: loads posts via useFetch, supports search, pagination,
 * accordion comments lazy-loading, creating posts (POST), and deleting posts (DELETE).
 */
export function PostsPage() {
  const { data: fetchedPosts, loading, error, refetch } = useFetch(
    `${API_URL}/posts?_limit=20`
  );

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [addedPosts, setAddedPosts] = useState([]);
  const [deletedIds, setDeletedIds] = useState([]);
  const [deletingIds, setDeletingIds] = useState([]);
  const [deleteErrors, setDeleteErrors] = useState({});

  const handleSearchChange = (newText) => {
    setSearch(newText);
    setPage(1);
  };

  const handlePostCreated = (newPost) => {
    setAddedPosts((current) => [newPost, ...current]);
    setPage(1);
  };

  const handleDeletePost = async (postId) => {
    setDeletingIds((current) => [...current, postId]);
    setDeleteErrors((current) => {
      if (!current[postId]) return current;
      const next = { ...current };
      delete next[postId];
      return next;
    });

    try {
      const response = await fetch(`${API_URL}/posts/${postId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(`Failed to delete post (status ${response.status})`);
      }

      setAddedPosts((current) => current.filter((post) => post.id !== postId));
      setDeletedIds((current) => [...current, postId]);
    } catch (err) {
      setDeleteErrors((current) => ({
        ...current,
        [postId]: err.message || 'Unable to delete post.',
      }));
    } finally {
      setDeletingIds((current) => current.filter((id) => id !== postId));
    }
  };

  // Derive visible posts from fetchedPosts, addedPosts, deletedIds, and search
  const combinedPosts = [...addedPosts, ...(fetchedPosts ?? [])].filter(
    (post) => !deletedIds.includes(post.id)
  );

  const normalizedQuery = search.trim().toLowerCase();
  const filteredPosts = combinedPosts.filter((post) =>
    post.title.toLowerCase().includes(normalizedQuery)
  );

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * POSTS_PER_PAGE;
  const currentPosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const paginationFooter =
    !loading && !error && filteredPosts.length > 0 ? (
      <div className={styles.pagination}>
        <span className={styles.pageInfo}>
          Page {safePage} of {totalPages}
        </span>
        <ButtonGroup size="sm" variant="secondary">
          <Button
            disabled={safePage <= 1}
            onClick={() => setPage(safePage - 1)}
          >
            Previous
          </Button>
          <Button
            disabled={safePage >= totalPages}
            onClick={() => setPage(safePage + 1)}
          >
            Next
          </Button>
        </ButtonGroup>
      </div>
    ) : null;

  return (
    <div className={styles.layout}>
      <NewPostForm onPostCreated={handlePostCreated} />

      <Card title="Posts Explorer" footer={paginationFooter}>
        <div className={styles.searchWrap}>
          <SearchInput
            label="Search posts by title"
            placeholder="Type a keyword to filter titles..."
            value={search}
            onChange={handleSearchChange}
          />
        </div>

        {loading && <Spinner label="Loading posts..." />}

        {error && <ErrorMessage message={error} onRetry={refetch} />}

        {!loading && !error && filteredPosts.length === 0 && (
          <p className={styles.empty}>No posts found</p>
        )}

        {!loading && !error && currentPosts.length > 0 && (
          <Accordion key={`${safePage}-${normalizedQuery}`}>
            {currentPosts.map((post) => {
              const isDeleting = deletingIds.includes(post.id);
              const postError = deleteErrors[post.id];

              return (
                <AccordionItem
                  key={post.id}
                  title={post.title}
                  badge={post.isNew ? 'New' : null}
                  action={
                    <Button
                      variant="danger"
                      size="sm"
                      disabled={isDeleting}
                      onClick={() => handleDeletePost(post.id)}
                    >
                      {isDeleting ? 'Deleting...' : 'Delete'}
                    </Button>
                  }
                  error={postError ? <ErrorMessage message={postError} /> : null}
                >
                  <PostComments post={post} />
                </AccordionItem>
              );
            })}
          </Accordion>
        )}
      </Card>
    </div>
  );
}
