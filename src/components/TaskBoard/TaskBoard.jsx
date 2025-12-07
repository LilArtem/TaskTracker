import React, {useState} from "react";
import styles from "./styles.module.css";
import TaskColumn from "../TaskColumn/TaskColumn";
import { taskStatuses } from "../../constants/taskStatuses";
import { taskList } from "../../constants/taskList";


const TaskBoard = () => {
  const [taskColumns, setTaskColumns] = useState(taskStatuses)

// Распределяет задачи между колонками по совпаднию со статусом колонки
  return (
    <div className={styles.TaskBoard}>
      {taskColumns.map(column => {
        const tasksForColumn = taskList.filter(task => task.status === column.status)
      return (
        <TaskColumn tasks={tasksForColumn} title={column.statusName} key={column.status}/>
      )
    })}
    </div>
  );
};

export default TaskBoard;