import { useState } from 'react'

type Task = {
  id: number
  title: string
  completed: boolean
}

function App() {
  const initialTasks: Task[] = [
    { id: 1, title: 'zrobic', completed: false },
    { id: 2, title: 'zadanie', completed: true },
    { id: 3, title: 'pzaw', completed: false },
  ]

  const [tasks, setTasks] = useState(initialTasks)
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('original')
  const [newTask, setNewTask] = useState('')
  // const [foundTask, setFoundTask] = useState('')

  function toggleTask(id: number) {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        return { ...task, completed: !task.completed }
      }

      return task
    }))
  }

  function addTask() {
    if (newTask === '') {
      return
    }

    const task: Task = {
      id: tasks.length + 1,
      title: newTask,
      completed: false,
    }

    setTasks([...tasks, task])
    setNewTask('')
  }

  function deleteTask(id: number) {
    setTasks(tasks.filter(task => task.id !== id))
  }


  function deleteCompleted() {
    setTasks(tasks.filter(task => task.completed === false))
  }

  let displayedTasks = tasks.filter(task => {
    if (filter === 'completed') {
      return task.completed === true
    }

    if (filter === 'notCompleted') {
      return task.completed === false
    }

    return true
  })

  if (sort === 'alphabetical') {
    displayedTasks = [...displayedTasks].sort((a, b) =>
      a.title.localeCompare(b.title)
    )
  }

  if (sort === 'status') {
    displayedTasks = [...displayedTasks].sort((a, b) => {
      if (a.completed === b.completed) {
        return 0
      }

      if (a.completed === false) {
        return -1
      }

      return 1
    })
  }

  const unfinishedTasks = tasks.filter(
    task => task.completed === false
  ).length

  return (
    <main>
      <h1>Lista zadań</h1>

      <p>Liczba niewykonanych zadań: {unfinishedTasks}</p>
      {/* <input
        type="text"
        value={foundTask}
        placeholder="Wpisz co wyszukać"
        onChange={event => setFoundTask(event.target.value)}
      /> */}
      <input
        type="text"
        value={newTask}
        placeholder="Wpisz co dodać"
        onChange={event => setFilter(event.target.value)}
      />

      <button onClick={addTask}>Dodaj zadanie</button>

      <h3>Filtrowanie</h3>

      <select
        value={filter}
        onChange={event => setFilter(event.target.value)}
      >
        <option value="all">Wszystkie</option>
        <option value="completed">Wykonane</option>
        <option value="notCompleted">Niewykonane</option>
      </select>

      <h3>Sortowanie</h3>

      <select
        value={sort}
        onChange={event => setSort(event.target.value)}
      >
        <option value="original">Oryginalny porządek</option>
        <option value="alphabetical">Alfabetycznie</option>
        <option value="status">Według stanu</option>
      </select>

      <ul>
        {displayedTasks.map(task => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            <span>{task.title}</span>
            <button onClick={() => deleteTask(task.id)}>
              Usuń
            </button>
          </li>
        ))}
      </ul>


      <button onClick={deleteCompleted}>
        Usuń wykonane
      </button>
    </main>
  )
}

export default App
