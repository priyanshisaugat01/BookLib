import React, { useMemo, useState } from "react";
import Navbar from "../components/Navbar";

function NotesPage({ theme, setTheme }) {
  const [notes, setNotes] = useState(() => {
    return JSON.parse(localStorage.getItem("personalNotes")) || [];
  });

  const [formData, setFormData] = useState({
    title: "",
    book: "",
    category: "Reflection",
    content: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [searchText, setSearchText] = useState("");

  const categories = [
    "Reflection",
    "Favorite Quote",
    "Lesson",
    "Character Note",
    "Reading Journal",
  ];

  const saveNotesToStorage = (updatedNotes) => {
    setNotes(updatedNotes);
    localStorage.setItem("personalNotes", JSON.stringify(updatedNotes));
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.content.trim()) {
      alert("Please add at least a title and note content.");
      return;
    }

    if (editingId) {
      const updatedNotes = notes.map((note) =>
        note.id === editingId
          ? {
              ...note,
              ...formData,
              updatedAt: new Date().toISOString(),
            }
          : note
      );

      saveNotesToStorage(updatedNotes);
      setEditingId(null);
    } else {
      const newNote = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      saveNotesToStorage([newNote, ...notes]);
    }

    setFormData({
      title: "",
      book: "",
      category: "Reflection",
      content: "",
    });
  };

  const handleEdit = (note) => {
    setEditingId(note.id);
    setFormData({
      title: note.title,
      book: note.book,
      category: note.category,
      content: note.content,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm("Delete this note?");
    if (!confirmed) return;

    const updatedNotes = notes.filter((note) => note.id !== id);
    saveNotesToStorage(updatedNotes);

    if (editingId === id) {
      setEditingId(null);
      setFormData({
        title: "",
        book: "",
        category: "Reflection",
        content: "",
      });
    }
  };

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const text = `${note.title} ${note.book} ${note.category} ${note.content}`.toLowerCase();
      return text.includes(searchText.toLowerCase());
    });
  }, [notes, searchText]);

  return (
    <div className={`notes-page ${theme}`}>
      <Navbar theme={theme} setTheme={setTheme} />

      <div className="notes-page-inner">
        <section className="notes-hero">
          <p className="notes-tag">Your Private Reading Journal</p>
          <h1 className="notes-title">Personal Notes</h1>
          <p className="notes-subtext">
            Capture thoughts, favorite lines, reflections, and little pieces of
            magic from every book you read.
          </p>
        </section>

        <section className="notes-layout">
          <div className="notes-form-card">
            <div className="notes-card-head">
              <h2>{editingId ? "Edit Note" : "Write a New Note"}</h2>
              <span>{editingId ? "Updating your thoughts" : "Keep your reading memories safe"}</span>
            </div>

            <form className="notes-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="title"
                placeholder="Note title"
                value={formData.title}
                onChange={handleChange}
              />

              <input
                type="text"
                name="book"
                placeholder="Book name"
                value={formData.book}
                onChange={handleChange}
              />

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <textarea
                name="content"
                placeholder="Write your thoughts here..."
                value={formData.content}
                onChange={handleChange}
              />

              <div className="notes-form-actions">
                <button type="submit" className="notes-primary-btn">
                  {editingId ? "Update Note" : "Save Note"}
                </button>

                {editingId && (
                  <button
                    type="button"
                    className="notes-secondary-btn"
                    onClick={() => {
                      setEditingId(null);
                      setFormData({
                        title: "",
                        book: "",
                        category: "Reflection",
                        content: "",
                      });
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="notes-list-card">
            <div className="notes-card-head">
              <h2>Your Saved Notes</h2>
              <span>{filteredNotes.length} note{filteredNotes.length !== 1 ? "s" : ""}</span>
            </div>

            <div className="notes-search-wrap">
              <input
                type="text"
                placeholder="Search notes, books, categories..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>

            {filteredNotes.length === 0 ? (
              <div className="notes-empty-state">
                <h3>No notes yet</h3>
                <p>
                  Start writing reflections, favorite quotes, and little bookish
                  thoughts to build your own reading journal.
                </p>
              </div>
            ) : (
              <div className="notes-grid">
                {filteredNotes.map((note) => (
                  <div className="note-item" key={note.id}>
                    <div className="note-top">
                      <span className="note-category">{note.category}</span>
                    </div>

                    <h3>{note.title}</h3>

                    {note.book && <p className="note-book">From: {note.book}</p>}

                    <p className="note-content">{note.content}</p>

                    <div className="note-footer">
                      <small>
                        {new Date(note.updatedAt).toLocaleDateString()}
                      </small>

                      <div className="note-actions">
                        <button onClick={() => handleEdit(note)}>Edit</button>
                        <button onClick={() => handleDelete(note.id)}>Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="notes-motivation-box">
          <h3>Your words matter too</h3>
          <p>
            Every note you write makes your reading journey more personal, more
            memorable, and more beautifully yours.
          </p>
        </section>

        <p className="notes-footer-line">
          “Some books are read. Some are lived. Some are written into our hearts.”
        </p>

        <footer className="notes-footer">
          <p>Made with <span>❤</span> for readers who feel deeply and remember softly.</p>
        </footer>
      </div>
    </div>
  );
}

export default NotesPage;