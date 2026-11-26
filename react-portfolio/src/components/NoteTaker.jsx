
import { useEffect, useState } from 'react';

function NoteTaker() {
    const [title, setTitle] = useState('');
    const [note, setNote] = useState('');
    const [notes, setNotes] = useState(() => {
  const savedNotes = localStorage.getItem('notes');
  return savedNotes ? JSON.parse(savedNotes) : [];
});
 const [editingIndex, setEditingIndex] = useState(null);

useEffect(() => {
  localStorage.setItem('notes', JSON.stringify(notes));
}, [notes]);

    return (
        <section>
            <h2> Note Taker </h2>

            <input
  type="text"
  placeholder="Note title"
  value={title}
  onChange={(event) => setTitle(event.target.value)}
/>

            <textarea
  placeholder="Write your note..."
  value={note}
  onChange={(event) => setNote(event.target.value)}
/>

<button onClick={()=> {
  if (!title.trim() || !note.trim()) {
  alert('Please enter both a title and a note.');
  return;
}
  if (editingIndex !== null) {
  const updatedNotes = notes.map((savedNote, noteIndex) =>
    noteIndex === editingIndex ? { title, note } : savedNote
  );
  setNotes(updatedNotes);
  setEditingIndex(null);
} else {
  setNotes([...notes, { title, note }]);
}
setTitle('');
setNote('');
}}>
  {editingIndex !== null ? 'Update Note' : 'Save Note'}
</button>

{editingIndex !== null && (
  <button
    onClick={() => {
      setEditingIndex(null);
      setTitle('');
      setNote('');
    }}
  >
    Cancel Edit
  </button>
)}

{notes.length === 0 && <p>No notes yet. Add one above.</p>}
{notes.map((savedNote, index) =>(
  <article key={index}>
    <h3>{savedNote.title}</h3>
    <p>{savedNote.note}</p>
    
    <button onClick={() => setNotes(notes.filter((_, noteIndex) => noteIndex !== index))}>
  Delete
</button>

<button
  onClick={() => {
    setEditingIndex(index);
    setTitle(savedNote.title);
    setNote(savedNote.note);
  }}
>
  Edit
</button>
  </article>
))}

            
        </section>
    );
}

export default NoteTaker;