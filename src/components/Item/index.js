import "./index.css";

function Item({ task, index, deleteTask }) {
  return (
    <li className="todo-item">
      <span>{task}</span>
      <button
        className="delete"
        onClick={() => deleteTask(index)}
      >
        ✕
      </button>
    </li>
  );
}

export default Item;
