import React from "react";
import TodoItem from "../TodoItem/TodoItem";
import styles from "./TodoList.module.css";

function TodoList({ todos, onDelete, onToggle, loading }) {

  if (loading) {
    return <p>Loading</p>;
  }


  const completedTodos = todos.filter(todo => todo.completed);

  if (completedTodos.length === 0) {
    return (
      <div className={styles.emptyState}>
        <h3>No completed tasks</h3>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h2>Completed Tasks</h2>

      {completedTodos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}

export default TodoList;
