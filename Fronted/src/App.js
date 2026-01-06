import React, { useEffect, useState } from "react";
import AppName from "./components/AppName/AppName";
import AddTodo from "./components/AddTodo/AddTodo";
import TodoList from "./components/TodoList/TodoList";
import todoService from "./services/todoService";
import styles from "./App.module.css";
import "./styles/global.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    todoService.getAllTodos().then((data) => {
      setTodos(data);
      setLoading(false);
    });
  }, []);

  const handleAddTodo = (newTodo) => {
    todoService.createTodo(newTodo).then((createdTodo) => {
      setTodos([createdTodo, ...todos]);
    });
  };

  const handleDeleteTodo = (id) => {
    todoService.deleteTodo(id).then(() => {
      setTodos(todos.filter((todo) => todo._id !== id));
    });
  };

  return (
    <div className={styles.container}>
      <AppName />
      <AddTodo onAddTodo={handleAddTodo} />

      <TodoList
        todos={todos}
        loading={loading}
        onDelete={handleDeleteTodo}
      />
    </div>
  );
}

export default App;
