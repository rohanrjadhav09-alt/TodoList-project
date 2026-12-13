
import React from 'react';

function TodoCard({ todo, toggleComplete, startEdit, deleteTodo }) {
  return (
    <div className="col-12 col-md-4">
      <div
        className="card h-100 text-light border-secondary shadow-sm"
        style={{ backgroundColor: '#1e2736', borderRadius: '12px' }}
      >
        <div className="card-body d-flex flex-column justify-content-between">

          <div>
            <p
              className={`card-text fs-5 mb-3 ${
                todo.completed
                  ? 'text-decoration-line-through text-secondary'
                  : ''
              }`}
            >
              {todo.text}
            </p>

            <p className="text-info small">
              <i className="bi bi-calendar3 me-2"></i>
              {todo.date || 'No date selected'}
            </p>
          </div>

          <div className="d-flex justify-content-center gap-3">

            <button
              onClick={() => toggleComplete(todo.id)}
              className="btn btn-sm text-success p-0"
              title="Mark Complete"
            >
              <i className="bi bi-check-lg fs-5"></i>
            </button>

            <button
              onClick={() => startEdit(todo)}
              className="btn btn-sm text-info p-0"
              title="Edit Task"
            >
              <i className="bi bi-pencil-fill fs-6"></i>
            </button>

            <button
              onClick={() => deleteTodo(todo.id)}
              className="btn btn-sm text-danger p-0"
              title="Delete Task"
            >
              <i className="bi bi-x-lg fs-5"></i>
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default TodoCard;