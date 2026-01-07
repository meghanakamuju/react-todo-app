import { useState } from "react";
import "./App.css";
import Input from "./components/Input";
import List from "./components/List";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="app">
      <div className="card">
        <h2>📝 Todo List</h2>

        <Input task={task} setTask={setTask} addTask={addTask} />
        <List tasks={tasks} deleteTask={deleteTask} />

        {tasks.length === 0 && (
          <p className="empty">No tasks added yet</p>
        )}
      </div>
    </div>
  );
}

export default App;
