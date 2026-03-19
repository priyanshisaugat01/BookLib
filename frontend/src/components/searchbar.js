import React, { useEffect, useState } from "react";
import BookCard from "./BookCard";

function SearchBar({
  onAddToShelf,
  notes = {},
  onSaveNote,
  initialQuery = "",
  autoSearch = false,
}) {
  const [query, setQuery] = useState(initialQuery);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchBooks = async (searchText) => {
    if (!searchText.trim()) {
      setError("Please enter a book name or author.");
      setBooks([]);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
        searchText
      )}&maxResults=12`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      const data = await response.json();
      const items = data.items || [];

      const formattedBooks = items.map((item) => ({
        id: item.id,
        title: item.volumeInfo?.title || "No Title",
        authors: item.volumeInfo?.authors || ["Unknown Author"],
        description:
          item.volumeInfo?.description || "No description available.",
        image:
          item.volumeInfo?.imageLinks?.thumbnail ||
          "https://via.placeholder.com/128x190?text=No+Cover",
      }));

      setBooks(formattedBooks);

      if (formattedBooks.length === 0) {
        setError("No books found for this search.");
      }
    } catch (err) {
      console.error("Search error:", err);
      setError("Failed to fetch books. Check internet and try again.");
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    fetchBooks(query);
  };

  useEffect(() => {
    if (autoSearch && initialQuery) {
      fetchBooks(initialQuery);
    }
  }, [autoSearch, initialQuery]);

  return (
    <section className="search-section">
      <div className="search-box">
        <input
          type="text"
          placeholder="Search by title, author, or keyword..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
        />

        <button className="primary-btn" onClick={handleSearch}>
          Search
        </button>
      </div>

      {loading && <p className="loading-text">Searching books...</p>}
      {error && <p className="loading-text">{error}</p>}

      <div className="books-grid">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onAddToShelf={onAddToShelf}
            note={notes[book.id] || ""}
            onSaveNote={onSaveNote}
            showActions={true}
          />
        ))}
      </div>
    </section>
  );
}

export default SearchBar;