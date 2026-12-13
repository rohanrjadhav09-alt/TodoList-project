
import React, { useState, useEffect } from 'react';

function TodoForm({ addTodo, editingTodo, updateTodo }) {

  const getToday = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  };

  const [text, setText] = useState('');
  const [date, setDate] = useState(getToday());

  useEffect(() => {
    if (editingTodo) {
      setText(editingTodo.text);
      setDate(editingTodo.date || getToday());
    } else {
      setText('');
      setDate(getToday());
    }
  }, [editingTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim() || !date) return;

    if (editingTodo) {
      updateTodo(editingTodo.id, text, date);
    } else {
      addTodo(text, date);
    }

    setText('');
    setDate(getToday());
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="d-flex justify-content-center gap-2 mb-4 flex-wrap"
    >
      <input
        type="text"
        className="form-control bg-dark text-light border-secondary"
        style={{ maxWidth: '300px' }}
        placeholder="Enter a task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <input
        type="date"
        className="form-control bg-dark text-light border-secondary"
        style={{ maxWidth: '180px' }}
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button
        type="submit"
        className="btn btn-outline-light rounded-circle px-3"
      >
        <i className={editingTodo ? 'bi bi-check-lg' : 'bi bi-plus-lg'}></i>
      </button>
    </form>
  );
}

export default TodoForm;