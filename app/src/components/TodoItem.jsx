import { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import './styles/index.css';

function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleUpdate = () => {
    if (!editTitle.trim()) return;
    onUpdate(todo.id, editTitle.trim(), editDescription.trim());
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setIsEditing(false);
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (isEditing) {
    return (
      <div 
        ref={setNodeRef}
        style={style}
        className="todo-item editing"
      >
        <div className="edit-form">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="edit-input-title"
            autoFocus
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="edit-input-description"
            placeholder="Description"
            rows="3"
          />
          <div className="edit-actions">
            <button onClick={handleCancel} className="btn-cancel">
              Cancel
            </button>
            <button onClick={handleUpdate} className="btn-save">
              Save
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={setNodeRef}
      style={style}
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
    >
      {/* Header Zone: Drag Handle, Title & Checkbox */}
      <div className="todo-header">
        <div className="todo-drag-handle" {...attributes} {...listeners}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path d="M7 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 14zm6-8a2 2 0 1 0-.001-4.001A2 2 0 0 0 13 6zm0 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 14z"/>
          </svg>
        </div>
        <div className="todo-title-wrapper">
          <h3 className="todo-title">{todo.title}</h3>
        </div>
        <div className="todo-checkbox">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            id={`todo-${todo.id}`}
          />
          <label htmlFor={`todo-${todo.id}`}></label>
        </div>
      </div>

      {/* Body Zone: Description Content */}
      {todo.description && (
        <div className="todo-body">
          <p className="todo-description">{todo.description}</p>
        </div>
      )}

      {/* Footer Zone: Date & Actions */}
      <div className="todo-footer">
        <div className="todo-date">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          <span>{formatDate(todo.created_at)}</span>
        </div>
        <div className="todo-actions">
          <button
            onClick={() => setIsEditing(true)}
            className="btn-edit"
            title="Edit"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="btn-delete"
            title="Delete"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem;
