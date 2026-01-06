import React, { useState } from "react";
import styles from "./AddTodo.module.css";

function AddTodo({ onAddTodo }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    const newTodo = {
      title: title,
      date: date || new Date().toISOString().split("T")[0]
    };

    onAddTodo(newTodo);

    setTitle("");
    setDate("");
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        type="text"
        placeholder="Enter Todo Here"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button type="submit">
        Add
      </button>
    </form>
  );
}

export default AddTodo;
