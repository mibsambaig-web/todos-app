import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/todos')
      .then(res => res.json())
      .then(data => setTodos(data));
  }, []);

  function addTodo() {
    if (!task) return;
    fetch('http://localhost:3000/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task })
    })
      .then(res => res.json())
      .then(newTodo => {
        setTodos([...todos, newTodo]);
        setTask('');
      });
  }

  function completeTodo(id) {
    fetch(`http://localhost:3000/todos/${id}`, { method: 'PUT' })
      .then(res => res.json())
      .then(updated => {
        setTodos(todos.map(t => t.id === updated.id ? updated : t));
      });
  }

  function deleteTodo(id) {
    fetch(`http://localhost:3000/todos/${id}`, { method: 'DELETE' })
      .then(() => {
        setTodos(todos.filter(t => t.id !== id));
      });
  }

  return (
    <div className="app">
      <h1>My Todos</h1>
      <div className="input-row">
        <input
          type="text"
          placeholder="Add a new task..."
          value={task}
          onChange={e => setTask(e.target.value)}
        />
        <button onClick={addTodo}>Add</button>
      </div>
      <ul>
        {todos.map(todo => (
          <li key={todo.id} className={todo.done ? 'done' : ''}>
            <span>{todo.task}</span>
            <div className="actions">
              {!todo.done && (
                <button onClick={() => completeTodo(todo.id)}>✅</button>
              )}
              <button onClick={() => deleteTodo(todo.id)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;