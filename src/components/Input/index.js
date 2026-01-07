import "./index.css";

function Input({ task, setTask, addTask }) {
  return (
    <div className="input-group">
      <input
        type="text"
        placeholder="Add a new task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask}>Add</button>
    </div>
  );
}

export default Input;
