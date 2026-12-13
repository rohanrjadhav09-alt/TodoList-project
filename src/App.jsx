
import React, { useState } from 'react';
import TodoForm from './Components/TodoForm';
import FilterTabs from './Components/FilterTabs';
import TodoCard from './Components/TodoCard';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Buy a new gaming Laptop', date: '2026-12-15', completed: false },
    { id: 2, text: 'Create a new video for youtube', date: '2026-12-16', completed: false },
    { id: 3, text: 'You need a haircut', date: '2026-12-17', completed: false },
  ]);

  const [filter, setFilter] = useState('Active');
  const [editingTodo, setEditingTodo] = useState(null);

  
  const addTodo = (text, date) => {
    setTodos([
      ...todos,
      {
        id: Date.now(),
        text,
        date,
        completed: false
      }
    ]);
  };

  
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

 
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

 
  const updateTodo = (id, newText, newDate) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, text: newText, date: newDate }
          : todo
      )
    );

    setEditingTodo(null);
  };

  
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'Active') return !todo.completed;
    if (filter === 'Completed') return todo.completed;
    return true;
  });

  return (
    <div
      className="min-vh-100 py-5 text-light"
      style={{ backgroundColor: '#121824' }}
    >
      <div className="container" style={{ maxWidth: '850px' }}>

        <h1 className="text-center fw-bold mb-4">
          Todo App
        </h1>

        <TodoForm
          addTodo={addTodo}
          editingTodo={editingTodo}
          updateTodo={updateTodo}
        />

        <FilterTabs
          filter={filter}
          setFilter={setFilter}
        />

        <div className="row g-3">

          {filteredTodos.length > 0 ? (
            filteredTodos.map((todo) => (
              <TodoCard
                key={todo.id}
                todo={todo}
                toggleComplete={toggleComplete}
                startEdit={setEditingTodo}
                deleteTodo={deleteTodo}
              />
            ))
          ) : (
            <p className="text-center text-secondary mt-4">
              No tasks found.
            </p>
          )}

        </div>
      </div>
    </div>
  );
}

export default App;