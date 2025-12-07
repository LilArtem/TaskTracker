import React from "react";
import styles from "./styles.module.css";

const Task = ({ id, title, priority }) => {

    // Выбираем иконку по приоритету
    const getPriorityIcon = (priority) => {
        switch (priority) {
            case 4: return "🔴"; // высокий
            case 3: return "🟡"; // средний
            case 2: return "🟢"; // низкий
            case 1: return "⚪"; // супер низкий типо
        }
    }
    return (
        <div className={styles.taskCard}>
            <div className={styles.taskPriority}>
                {getPriorityIcon(priority)}
            </div>
            <div className={styles.taskId}>{id}</div>
            <div className={styles.taskName}>{title}</div>
        </div>
    );
};

export default Task;