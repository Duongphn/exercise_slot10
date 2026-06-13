import { useState } from 'react'

// 4. Todo list: add new items and delete existing ones
function TodoList() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')

  const addTodo = () => {
    const value = input.trim()
    if (!value) return
    setTodos((prev) => [...prev, { id: Date.now(), text: value }])
    setInput('')
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  return (
    <div className="card">
      <h3>4. Todo List</h3>
      <div className="row">
        <input
          type="text"
          value={input}
          placeholder="New todo item"
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo}>Add</button>
      </div>
      <ul className="list">
        {todos.map((todo) => (
          <li key={todo.id}>
            <span>{todo.text}</span>
            <button className="danger" onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
      {todos.length === 0 && <p className="muted">No todos yet.</p>}
    </div>
  )
}

export default TodoList
