import { useState } from 'react';
import { timeAgo } from '../../utils/helpers';
import { useAuth } from '../../context/AuthContext';
import './Notes.css';

export const NoteForm = ({ onAdd, loading }) => {
  const [content, setContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    onAdd(content.trim()).then((res) => {
      if (res?.success) setContent('');
    });
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <textarea
        className="form-textarea note-textarea"
        placeholder="Add a note about this lead…"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={3}
      />
      <div className="note-form-footer">
        <button type="submit" className="btn btn-primary btn-sm" disabled={loading || !content.trim()}>
          {loading ? <span className="spinner" /> : 'Add note'}
        </button>
      </div>
    </form>
  );
};

export const NotesList = ({ notes = [], leadId, onDelete }) => {
  const { user, isAdmin } = useAuth();
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (noteId) => {
    setDeletingId(noteId);
    await onDelete(leadId, noteId);
    setDeletingId(null);
  };

  if (!notes.length) {
    return (
      <div className="notes-empty">
        <span>No notes yet. Add one above.</span>
      </div>
    );
  }

  return (
    <ul className="notes-list">
      {[...notes].reverse().map((note) => {
        const canDelete = isAdmin || note.createdBy?._id === user?._id;
        return (
          <li key={note._id} className="note-item">
            <div className="note-header">
              <div className="note-author-wrap">
                <div className="note-author-avatar">
                  {note.createdBy?.name?.[0]?.toUpperCase() || '?'}
                </div>
                <div>
                  <span className="note-author">{note.createdBy?.name || 'Unknown'}</span>
                  <span className="note-time">{timeAgo(note.createdAt)}</span>
                </div>
              </div>
              {canDelete && (
                <button
                  className="btn btn-ghost btn-icon note-delete"
                  onClick={() => handleDelete(note._id)}
                  disabled={deletingId === note._id}
                  title="Delete note"
                >
                  {deletingId === note._id ? <span className="spinner" /> : '✕'}
                </button>
              )}
            </div>
            <p className="note-content">{note.content}</p>
          </li>
        );
      })}
    </ul>
  );
};
