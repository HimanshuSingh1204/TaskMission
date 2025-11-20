import Taskform from './assets/Components/Taskform.jsx';
import Progresstracker from './assets/Components/Progresstracker.jsx';
import Tasklist from './assets/Components/Tasklist.jsx';
export default function App() {
  return (
    <div>
    <h1>Task Mission</h1>
    <p>Our Friendly Task Mission </p>
    <Taskform />
    <Progresstracker />
    <Tasklist />
    <button>Clear All Task</button>
    </div>
  )
}
