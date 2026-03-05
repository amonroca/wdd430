function IconTrash() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 7h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M10 11v6M14 11v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M6 7l1 12h10l1-12" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M9 7V5h6v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function TodoItem({ item, onToggleComplete, onDelete }) {
  return (
    <tr className={item.completed ? 'row-completed' : ''}>
      <td data-label="Status">
        <label className="status-toggle" htmlFor={`task-${item.id}`}>
          <input
            className="todo-checkbox"
            type="checkbox"
            id={`task-${item.id}`}
            checked={item.completed}
            onChange={() => onToggleComplete(item.id)}
          />
          <span>{item.completed ? 'Completed' : 'Pending'}</span>
        </label>
      </td>
      <td data-label="Task" className="task-cell">{item.title}</td>
      <td data-label="Created" className="date-cell">{item.createdAt}</td>
      <td data-label="Actions">
        <button className="delete-button" onClick={() => onDelete(item.id)}>
          <span className="icon-wrap"><IconTrash /></span>
          Delete
        </button>
      </td>
    </tr>
  )
}

export default TodoItem
