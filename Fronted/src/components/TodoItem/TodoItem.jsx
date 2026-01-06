import React from "react";
import styles from "./TodoItem.module.css";

function TodoItem({ todo, onDelete }) {

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toDateString();
  };

  const handleDelete = () => {
    onDelete(todo._id);
  };

  return (
    <div className={`${styles.item} ${styles.completed}`}>
      
      <div className={styles.content}>
        <h3 className={styles.title}>{todo.title}</h3>

        <span className={styles.status}>Completed</span>

        <div className={styles.date}>
          {formatDate(todo.date)}
        </div>
      </div>

      <button
        type="button"
        className={styles.deleteButton}
        onClick={handleDelete}
      >
        Delete
      </button>
    </div>
  );
}

export default TodoItem;
