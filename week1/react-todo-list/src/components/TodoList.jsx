import TodoItem from './TodoItem'

function IconClipboard() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="7" y="4" width="10" height="16" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M9 4.5h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function TodoList({ items, onToggleComplete, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="todo-table">
        <thead>
          <tr>
            <th scope="col">Status</th>
            <th scope="col">Task</th>
            <th scope="col">Created</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr>
              <td colSpan="4" className="todo-empty">
                <span className="icon-wrap"><IconClipboard /></span>
                No tasks available. Add your first task.
              </td>
            </tr>
          )}
          {items.map(item => (
            <TodoItem
              key={item.id}
              item={item}
              onToggleComplete={onToggleComplete}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TodoList
