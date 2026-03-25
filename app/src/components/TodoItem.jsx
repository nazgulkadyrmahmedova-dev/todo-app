import styles from "../styles/todo.module.css";

const TodoItem = ({ todo, deleteTodo, toggleTodo }) => {
  return (
    <li className={styles.todo}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />

      <span className={todo.completed ? styles.done : ""}>
        {todo.text}
      </span>

      <button onClick={() => deleteTodo(todo.id)}>✕</button>
    </li>
  );
};

export default TodoItem;