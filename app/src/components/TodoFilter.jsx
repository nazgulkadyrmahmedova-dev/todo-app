import styles from "../styles/todo.module.css";

const TodoFilter = ({ setFilter, clearCompleted, count }) => {
  return (
    <div className={styles.footer}>
      <span>{count} осталось</span>

      <div>
        <button onClick={() => setFilter("all")}>Все</button>
        <button onClick={() => setFilter("active")}>Активные</button>
        <button onClick={() => setFilter("completed")}>Выполненные</button>
      </div>

      <button onClick={clearCompleted}>Очистить</button>
    </div>
  );
};

export default TodoFilter;