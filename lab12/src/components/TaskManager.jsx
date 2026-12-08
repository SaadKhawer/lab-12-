import { useState } from 'react';
import { Button } from './ui/Button.jsx';
import { ButtonGroup } from './ui/ButtonGroup.jsx';
import { Card } from './ui/Card.jsx';
import { SearchInput } from './ui/SearchInput.jsx';
import styles from './TaskManager.module.css';

const FILTERS = ['All', 'Active', 'Done'];

const INITIAL_TASKS = [
  { id: 1, text: 'Review React state immutability rules', done: true },
  { id: 2, text: 'Build reusable UI components with CSS Modules', done: false },
  { id: 3, text: 'Connect Posts Explorer to JSONPlaceholder API', done: false },
];

/**
 * Local-state Task Manager component (Task 1, upgraded with Task 2 & Task 4 UI components).
 */
export function TaskManager() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [taskText, setTaskText] = useState('');
  const [filter, setFilter] = useState('All');

  // Derived counters and visible list (never stored in state)
  const completedCount = tasks.filter((task) => task.done).length;
  const remainingCount = tasks.length - completedCount;

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'Active') return !task.done;
    if (filter === 'Done') return task.done;
    return true;
  });

  const handleAddTask = (event) => {
    event.preventDefault();
    const trimmed = taskText.trim();
    if (!trimmed) return;

    const newTask = {
      id: Date.now() + Math.random(),
      text: trimmed,
      done: false,
    };

    setTasks((current) => [...current, newTask]);
    setTaskText('');
  };

  const handleToggleTask = (id) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  };

  const handleClearCompleted = () => {
    setTasks((current) => current.filter((task) => !task.done));
  };

  const footer = (
    <div className={styles.footer}>
      <div className={styles.counters}>
        <span>{remainingCount} tasks remaining</span>
        <span aria-hidden="true">•</span>
        <span>{completedCount} completed</span>
      </div>
      <Button
        variant="secondary"
        size="sm"
        disabled={completedCount === 0}
        onClick={handleClearCompleted}
      >
        Clear completed
      </Button>
    </div>
  );

  return (
    <Card title="Task Manager" footer={footer}>
      <form className={styles.form} onSubmit={handleAddTask}>
        <div className={styles.inputWrap}>
          <SearchInput
            label="New task"
            placeholder="Enter a task and press Enter..."
            value={taskText}
            onChange={setTaskText}
          />
        </div>
        <Button type="submit" variant="primary" size="md">
          Add
        </Button>
      </form>

      <div className={styles.toolbar}>
        <span className={styles.filterLabel}>Filter:</span>
        <ButtonGroup size="sm">
          {FILTERS.map((option) => (
            <Button
              key={option}
              variant={filter === option ? 'primary' : 'secondary'}
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
            >
              {option}
            </Button>
          ))}
        </ButtonGroup>
      </div>

      {visibleTasks.length === 0 ? (
        <p className={styles.empty}>No tasks to show</p>
      ) : (
        <ul className={styles.list}>
          {visibleTasks.map((task) => (
            <li key={task.id} className={styles.item}>
              <label className={styles.taskLabel}>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => handleToggleTask(task.id)}
                />
                <span className={task.done ? styles.doneText : styles.taskText}>
                  {task.text}
                </span>
              </label>
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDeleteTask(task.id)}
                aria-label={`Delete ${task.text}`}
              >
                Delete
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
