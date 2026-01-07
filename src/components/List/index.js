import "./index.css";
import Item from "../Item";

function List({ tasks, deleteTask }) {
  return (
    <ul className="todo-list">
      {tasks.map((task, index) => (
        <Item
          key={index}
          task={task}
          index={index}
          deleteTask={deleteTask}
        />
      ))}
    </ul>
  );
}

export default List;
