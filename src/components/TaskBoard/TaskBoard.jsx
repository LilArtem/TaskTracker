import { useMemo, useState } from 'react';
import TaskItem from '../TaskItem';
import { initialTasks } from './constants';
import styles from './styles.module.scss';

const generateTaskId = () => {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
};

export default function TaskBoard() {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState('');

  const pendingCount = useMemo(
    () => tasks.filter((task) => !task.completed).length,
    [tasks],
  );
  const hasCompletedTasks = useMemo(() => tasks.some((task) => task.completed), [tasks]);

  const handleInputChange = (event) => {
    setNewTask(event.target.value);
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();

    const trimmedValue = newTask.trim();

    if (!trimmedValue) {
      return;
    }

    setTasks((currentTasks) => [
      ...currentTasks,
      { id: generateTaskId(), title: trimmedValue, completed: false },
    ]);
    setNewTask('');
  };

  const handleToggleTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const handleClearCompleted = () => {
    if (!hasCompletedTasks) {
      return;
    }

    setTasks((currentTasks) => currentTasks.filter((task) => !task.completed));
  };

  return (
    <main className={styles.shell}>
      <section className={styles.panel} aria-labelledby="taskboard-heading">
        <header className={styles.header}>
          <h1 id="taskboard-heading" className={styles.title}>
            TaskTracker
          </h1>
          <p className={styles.subtitle} aria-live="polite">
            Активных задач: {pendingCount} из {tasks.length}
          </p>
        </header>

        <form className={styles.form} onSubmit={handleFormSubmit}>
          <label className={styles.visuallyHidden} htmlFor="task-input">
            Добавить новую задачу
          </label>
          <input
            className={styles.input}
            id="task-input"
            type="text"
            name="task"
            value={newTask}
            onChange={handleInputChange}
            placeholder="Опишите задачу"
            autoComplete="off"
            aria-label="Описание новой задачи"
          />
          <button
            className={styles.submitButton}
            type="submit"
            aria-label="Сохранить задачу"
          >
            Добавить
          </button>
        </form>

        <ul className={styles.list} aria-live="polite">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} onToggle={handleToggleTask} />
          ))}
        </ul>

        <footer className={styles.footer}>
          <button
            type="button"
            className={styles.clearButton}
            onClick={handleClearCompleted}
            disabled={!hasCompletedTasks}
          >
            Очистить завершенные
          </button>
        </footer>
      </section>
    </main>
  );
}
