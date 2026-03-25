import { useState } from "react";
import styles from "../styles/todo.module.css";

const TodoInput = ({ addTodo }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addTodo(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className={styles.inputWrapper}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Добавить задачу..."
      />
      <button>Добавить</button>
    </form>
  );
};

export default TodoInput;