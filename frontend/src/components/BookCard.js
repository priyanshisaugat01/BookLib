import React, { useState } from "react";

function BookCard({ book, onAddToShelf, note, onSaveNote, showActions = true }) {
  const [noteText, setNoteText] = useState(note || "");
  const [showNoteBox, setShowNoteBox] = useState(false);

  const speakDescription = () => {
    const text = book.description || "No description available.";
    const speech = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
  };

  const handleSaveNote = () => {
    onSaveNote(book.id, noteText);
    alert("Note saved");
  };

  return (
    <div className="book-card">
      <img src={book.image} alt={book.title} className="book-image" />

      <div className="book-content">
        <h3>{book.title}</h3>
        <p className="author">{book.authors.join(", ")}</p>

        <p className="description">
          {book.description.length > 140
            ? `${book.description.substring(0, 140)}...`
            : book.description}
        </p>

        {showActions && (
          <div className="book-actions">
            <button onClick={() => onAddToShelf(book, "toBeRead")}>
              To Be Read
            </button>
            <button onClick={() => onAddToShelf(book, "currentlyReading")}>
              Reading
            </button>
            <button onClick={() => onAddToShelf(book, "read")}>Read</button>
            <button onClick={speakDescription}>Listen</button>
            <button onClick={() => setShowNoteBox(!showNoteBox)}>Notes</button>
          </div>
        )}

        {showNoteBox && (
          <div className="note-box">
            <textarea
              placeholder="Write your note here..."
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
            />
            <button onClick={handleSaveNote}>Save Note</button>
          </div>
        )}

        {note && !showNoteBox && (
          <div className="saved-note">
            <strong>Note:</strong> {note}
          </div>
        )}
      </div>
    </div>
  );
}

export default BookCard;