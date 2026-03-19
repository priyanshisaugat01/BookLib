import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Shelf from "../components/shelf";

function ShelvesPage({ theme, setTheme, notes, onSaveNote }) {
  const [toBeRead, setToBeRead] = useState([]);
  const [currentlyReading, setCurrentlyReading] = useState([]);
  const [read, setRead] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchShelfBooks = async () => {
    try {
      const token = localStorage.getItem("token");
      console.log("SHELVES TOKEN:", token);

      const res = await fetch("http://https://booklib-tewl.onrender.com/api/shelf", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      console.log("SHELVES DATA:", data);

      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch shelf books");
      }

      setToBeRead(data.filter((book) => book.shelf === "to-be-read"));
      setCurrentlyReading(data.filter((book) => book.shelf === "reading"));
      setRead(data.filter((book) => book.shelf === "read"));
    } catch (error) {
      console.error("Fetch shelves error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShelfBooks();
  }, []);
  const handleRemoveBook = async (id) => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`http://https://booklib-tewl.onrender.com/api/shelf/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      throw new Error("Failed to remove book");
    }

    fetchShelfBooks(); // refresh
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div className={`shelves-page ${theme}`}>
      <Navbar theme={theme} setTheme={setTheme} />

      <div className="page-section fade-up">
        <div className="page-header">
          <p className="tag">Your Personal Library</p>
          <h1 className="page-title">Wooden Shelves</h1>
          <p className="page-subtext">
            Your saved books are arranged like real shelves in a cozy royal library.
          </p>
        </div>

        {loading ? (
          <p className="loading-text">Loading your shelves...</p>
        ) : (
          <>
            <Shelf
              title="To Be Read"
              books={toBeRead}
              notes={notes}
              onSaveNote={onSaveNote}
              shelfType="wood"
              onRemoveBook={handleRemoveBook}
            />

            <Shelf
              title="Currently Reading"
              books={currentlyReading}
              notes={notes}
              onSaveNote={onSaveNote}
              shelfType="wood"
            />

            <Shelf
              title="Read"
              books={read}
              notes={notes}
              onSaveNote={onSaveNote}
              shelfType="wood"
            />
          </>
        )}
      </div>
    </div>
  );
}

export default ShelvesPage;