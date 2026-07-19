import { useEffect, useState } from 'react'
import './App.css'

const STORAGE_KEY = 'task-manager-ai.tasks'

const defaultTasks = [
  { id: 1, text: 'Plan today\'s priorities', completed: false },
  { id: 2, text: 'Review completed work', completed: true },
]

function getStoredTasks() {
  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY)
    return storedTasks ? JSON.parse(storedTasks) : defaultTasks
  } catch {
    return defaultTasks
  }
}

function App() {
  const [tasks, setTasks] = useState(getStoredTasks)
  const [taskText, setTaskText] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = (event) => {
    event.preventDefault()

    const trimmedText = taskText.trim()
    if (!trimmedText) return

    setTasks((currentTasks) => [
      {
        id: crypto.randomUUID(),
        text: trimmedText,
        completed: false,
      },
      ...currentTasks,
    ])
    setTaskText('')
  }

  const toggleTask = (taskId) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const deleteTask = (taskId) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId))
  }

  const completedTasks = tasks.filter((task) => task.completed).length
  const remainingTasks = tasks.length - completedTasks

  return (
    <main className="app">
      <section className="todo-card" aria-labelledby="todo-heading">
        <header className="todo-header">
          <div>
            <p className="eyebrow">Simple task management</p>
            <h1 id="todo-heading">Task Manager</h1>
            <p className="subtitle">
              Add tasks, mark them complete, and keep your list after refresh.
            </p>
          </div>

          <div className="stats" aria-label="Task progress">
            <strong>{completedTasks}</strong>
            <span>of {tasks.length} done</span>
          </div>
        </header>

        <form className="task-form" onSubmit={addTask}>
          <input
            type="text"
            value={taskText}
            onChange={(event) => setTaskText(event.target.value)}
            placeholder="What needs to be done?"
            aria-label="New task"
          />
          <button type="submit">Add Task</button>
        </form>

        <div className="summary">
          <span>{remainingTasks} remaining</span>
          <span>{completedTasks} completed</span>
        </div>

        {tasks.length > 0 ? (
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task.id} className="task-item">
                <label className="task-label">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span className={task.completed ? 'completed' : ''}>
                    {task.text}
                  </span>
                </label>

                <button
                  className="delete-button"
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  aria-label={`Delete ${task.text}`}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-state">Your task list is empty.</p>
        )}
      </section>
    </main>
  )
}

export default App
