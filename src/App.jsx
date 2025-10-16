
import Taskform from "c:/Users/HP/OneDrive/Desktop/TaskTracker/task-tracker/src/components/TaskForm";
import TaskList from "c:/Users/HP/OneDrive/Desktop/TaskTracker/task-tracker/src/components/TaskList";
import Progresstracker from "c:/Users/HP/OneDrive/Desktop/TaskTracker/task-tracker/src/components/ProgressTracker";

export default function App() {
  return(
    <div>
      <h1>Task Focus</h1>
      <p>Our friendly TaskManager</p>
      <Taskform />
      <TaskList />
      <Progresstracker />
      <button>Clear all tasks</button>
    </div>
  )
}