import React from "react";
import styles from "./styles.module.css";
import Task from "../Task/Task";

const TaskColumn = ({ title, tasks }) => {


  // Тут сортировочка по приоритету
  return (
    <div className={styles.TaskColumn}>
      <div className={styles.ColumnTitle}>{title}</div>
      <div className={styles.TaskList}>
        {tasks
          .sort((a, b) => b.priority - a.priority)
          .map(task =>
            <Task id={task.id} title={task.title} priority={task.priority} key={task.id} />
          )}
      </div>
    </div>
  );
};

export default TaskColumn;