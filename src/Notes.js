import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Notes() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(saved);
  }, []);

  const saveNotes = (newNotes) => {
    setNotes(newNotes);
    localStorage.setItem("notes", JSON.stringify(newNotes));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title || !desc) return alert("Fill all fields");

    if (editId) {
      const updated = notes.map((n) => (n.id === editId ? { ...n, title, desc } : n));
      saveNotes(updated);
      setEditId(null);
    } else {
      const newNote = { id: Date.now(), title, desc };
      saveNotes([...notes, newNote]);
    }

    setTitle("");
    setDesc("");
  };

  const handleDelete = (id) => {
    const updated = notes.filter((n) => n.id !== id);
    saveNotes(updated);
  };

  const handleEdit = (note) => {
    setTitle(note.title);
    setDesc(note.desc);
    setEditId(note.id);
  };

  const logout = () => {
    localStorage.removeItem("loggedIn");
    navigate("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Notes</h2>
      <button onClick={logout}>Logout</button>
      <form onSubmit={handleAdd}>
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} /><br /><br />
        <textarea placeholder="Description" value={desc} onChange={(e) => setDesc(e.target.value)} /><br /><br />
        <button type="submit">{editId ? "Update Note" : "Add Note"}</button>
      </form>

      <hr />
      {notes.length === 0 ? <p>No notes yet</p> : 
        notes.map((note) => (
          <div key={note.id} style={{ border: "1px solid gray", padding: "10px", marginTop: "10px" }}>
            <h3>{note.title}</h3>
            <p>{note.desc}</p>
            <button onClick={() => handleEdit(note)}>Edit</button>
            <button onClick={() => handleDelete(note.id)}>Delete</button>
          </div>
        ))
      }
    </div>
  );
}

export default Notes;