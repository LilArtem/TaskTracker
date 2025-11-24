import CompletedIcon from '@/assets/icons/check.svg?react';
import PendingIcon from '@/assets/icons/empty.svg?react';
import styles from './styles.module.scss';

const createToggleLabel = (title, completed) =>
  `Пометить задачу «${title}» как ${completed ? 'активную' : 'завершенную'}`;

export default function TaskItem({ task, onToggle }) {
  const handleToggle = () => {
    onToggle(task.id);
  };

  const titleClassName = task.completed
    ? `${styles.title} ${styles.titleDone}`
    : styles.title;

  const toggleClassName = task.completed
    ? `${styles.toggle} ${styles.toggleCompleted}`
    : styles.toggle;

  return (
    <li className={styles.item}>
      <button
        type="button"
        className={toggleClassName}
        aria-pressed={task.completed}
        aria-label={createToggleLabel(task.title, task.completed)}
        onClick={handleToggle}
      >
        {task.completed ? (
          <CompletedIcon className={styles.icon} aria-hidden="true" />
        ) : (
          <PendingIcon className={styles.icon} aria-hidden="true" />
        )}
      </button>
      <span className={titleClassName} role="status">
        {task.title}
      </span>
    </li>
  );
}
