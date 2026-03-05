import './App.css'
import { useEffect, useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

function App() {
  const [newItem, setNewItem] = useState("")
  const [items, setItems] = useState(() => {
    const storedItems = localStorage.getItem("todo-items")
    return storedItems ? JSON.parse(storedItems) : []
  })

  useEffect(() => {
    localStorage.setItem("todo-items", JSON.stringify(items))
  }, [items])

  function handleSubmit(e) {
    e.preventDefault()
    if (newItem.trim() === "") return
    setItems(currentItems => [
      ...currentItems,
      {
        id: crypto.randomUUID(),
        title: newItem.trim(),
        completed: false,
        createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      }
    ])
    setNewItem("")
  }

  function toggleComplete(id) {
    setItems(currentItems => currentItems.map(item => {
      if (item.id === id) {
        return { ...item, completed: !item.completed }
      }
      return item
    }))
  }

  function deleteItem(id) {
    setItems(currentItems => currentItems.filter(item => item.id !== id))
  }

  const pendingCount = items.filter(item => !item.completed).length
  const completedCount = items.length - pendingCount

  return (
    <main className="todo-shell">
      <section className="todo-card">
        <header className="todo-header">
          <div>
            <p className="todo-kicker">Task Management</p>
            <h1 className="todo-title">Class Todo Board</h1>
          </div>
          <div className="todo-stats" aria-label="Task summary">
            <article className="stat-chip">
              <span>Total</span>
              <strong>{items.length}</strong>
            </article>
            <article className="stat-chip">
              <span>Pending</span>
              <strong>{pendingCount}</strong>
            </article>
            <article className="stat-chip">
              <span>Done</span>
              <strong>{completedCount}</strong>
            </article>
          </div>
        </header>

        <TodoForm
          newItem={newItem}
          setNewItem={setNewItem}
          onSubmit={handleSubmit}
        />

        <TodoList
          items={items}
          onToggleComplete={toggleComplete}
          onDelete={deleteItem}
        />
      </section>
    </main>
  )
}

export default App
