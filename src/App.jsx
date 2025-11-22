import Taskform from './assets/Components/Taskform.jsx';
import Progresstracker from './assets/Components/Progresstracker.jsx';
import Tasklist from './assets/Components/Tasklist.jsx';
import { useEffect, useState } from "react";
import  "./Style.css";
export default function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };
  const updateTask = (updatedTask, index) => {
  const newTasks = [...tasks];      // copy the tasks array
  newTasks[index] = updatedTask;    // replace the task at the given index
  setTasks(newTasks);               // update state
};

const deleteTask = (index) => {
  setTasks(tasks.filter((_, i) => i !== index)); 
  // keep all tasks except the one with the matching index
};


return (
  <div>
    <h1>Task Focus</h1>
    <p>Our friendly Task Manager</p>

    <Taskform addTask={addTask} />

    <Tasklist
      tasks={tasks}
      updateTask={updateTask}
      deleteTask={deleteTask}
    />

    <Progresstracker />

    <button>Clear all tasks</button>
  </div>
)
}
