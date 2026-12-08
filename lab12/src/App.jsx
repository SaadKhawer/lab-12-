import { useState } from 'react';
import { PostsPage } from './components/PostsPage.jsx';
import { TaskManager } from './components/TaskManager.jsx';
import { UiShowcase } from './components/UiShowcase.jsx';
import { UsersSection } from './components/UsersSection.jsx';
import { Button } from './components/ui/Button.jsx';
import styles from './App.module.css';

const TABS = [
  { id: 'posts', label: 'Posts Explorer' },
  { id: 'tasks', label: 'Task Manager' },
  { id: 'users', label: 'Users' },
  { id: 'ui', label: 'UI Components' },
];

/**
 * Root application shell switching between Post Explorer, Task Manager,
 * Users directory, and the Reusable UI Components showcase.
 */
export default function App() {
  const [activeTab, setActiveTab] = useState('posts');

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div>
            <h1 className={styles.title}>Lab 12 — Post Explorer</h1>
            <p className={styles.subtitle}>
              React State, Reusable Components, External API &amp; Child Properties
            </p>
          </div>
          <nav className={styles.nav} aria-label="Main sections">
            {TABS.map((tab) => (
              <Button
                key={tab.id}
                size="sm"
                variant={activeTab === tab.id ? 'primary' : 'secondary'}
                aria-current={activeTab === tab.id ? 'page' : undefined}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </Button>
            ))}
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        {activeTab === 'posts' && <PostsPage />}
        {activeTab === 'tasks' && <TaskManager />}
        {activeTab === 'users' && <UsersSection />}
        {activeTab === 'ui' && <UiShowcase />}
      </main>
    </div>
  );
}
