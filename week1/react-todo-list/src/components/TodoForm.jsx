function IconPlus() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function TodoForm({ newItem, setNewItem, onSubmit }) {
  return (
    <form className="todo-form" onSubmit={onSubmit}>
      <label className="field-label" htmlFor="new-task">New Task</label>
      <div className="input-row">
        <input
          className="todo-input"
          type="text"
          placeholder="Add a task for your team"
          id="new-task"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />
        <button className="todo-button" type="submit">
          <span className="icon-wrap"><IconPlus /></span>
          Add Task
        </button>
      </div>
    </form>
  )
}

export default TodoForm
