import React from "react";

function Shelf({ title, books, notes, onSaveNote, onRemoveBook, shelfType = "wood" }) {
  return (
    <section className={`shelf-section ${shelfType}`}>
      <div className="shelf-heading-row">
        <h2 className="shelf-title">{title}</h2>
        <span className="shelf-count">{books.length} books</span>
      </div>

      <div className="wood-shelf-wrapper">
        <div className="wood-shelf-books">
          {books.length > 0 ? (
            books.map((book) => (
              <div className="shelf-book-card" key={book._id || book.id}>
                <div className="shelf-book-cover-wrap">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="shelf-book-cover"
                  />
                </div>

                <div className="shelf-book-info">
                  <h3 className="shelf-book-name">{book.title}</h3>
                  <p className="shelf-book-author">
                    {book.authors?.join(", ") || "Unknown Author"}
                  </p>

                  <textarea
                    className="shelf-note-box"
                    placeholder="Write a note..."
                    value={notes[book.bookId || book.id] || ""}
                    onChange={(e) =>
                      onSaveNote(book.bookId || book.id, e.target.value)
                    }
                  />
                  <button
  className="remove-book-btn"
  onClick={() => onRemoveBook(book._id)}
>
  Remove
</button>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-shelf-state">
              <p>No books added yet. Search and add books to fill this shelf.</p>
            </div>
          )}
        </div>

        <div className="wood-plank"></div>
      </div>
    </section>
  );
}

export default Shelf;