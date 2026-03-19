import React, { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import { FaMicrophone } from "react-icons/fa";

const genres = [
  "Romance",
  "Fantasy",
  "Mystery",
  "Thriller",
  "Classics",
  "Science Fiction",
  "Young Adult",
  "Historical Fiction",
  "Horror",
  "Biography",
  "Self Help",
  "Business",
  "Adventure",
  "Drama",
];

const quotes = [
  "A room without books is like a body without a soul.",
  "Books are a uniquely portable magic.",
  "Reading is dreaming with open eyes.",
  "A reader lives a thousand lives before he dies.",
  "Books open the door to endless worlds.",
  "Today a reader, tomorrow a leader.",
  "There is no friend as loyal as a book.",
  "Once you learn to read, you will be forever free.",
];

const genreQueries = {
  Romance: "best romance novels",
  Fantasy: "best fantasy books",
  Mystery: "top mystery novels",
  Thriller: "best thriller books",
  Classics: "classic literature novels",
  "Science Fiction": "best science fiction novels",
  "Young Adult": "young adult bestselling books",
  "Historical Fiction": "historical fiction novels",
  Horror: "best horror books",
  Biography: "popular biography books",
  "Self Help": "best self help books",
  Business: "best business books",
  Adventure: "adventure fiction books",
  Drama: "emotional drama novels",
};

const SearchPage = ({ theme, setTheme }) => {
  const [selectedGenre, setSelectedGenre] = useState("Romance");
  const [books, setBooks] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [activeQuote, setActiveQuote] = useState(quotes[0]);
  const [loading, setLoading] = useState(false);

  const [speechRate, setSpeechRate] = useState(1);
  const [voices, setVoices] = useState([]);
  const [openShelfMenu, setOpenShelfMenu] = useState(null);
  const [playingBookId, setPlayingBookId] = useState(null);
  const [audioProgress, setAudioProgress] = useState({});
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);

  const lastFetchedQuery = useRef("");
  const cacheRef = useRef({});
  const apiKey = process.env.REACT_APP_GOOGLE_BOOKS_API_KEY;

  useEffect(() => {
    const loadVoices = () => {
      const allVoices = window.speechSynthesis.getVoices();
      setVoices(allVoices);
    };

    loadVoices();

    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechSupported(false);
    }

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      window.speechSynthesis.cancel();
    };
  }, []);

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setActiveQuote(quotes[randomIndex]);
  };

  const fetchBooks = async (query) => {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setBooks([]);
      return;
    }

    if (loading) return;

    if (lastFetchedQuery.current === trimmedQuery) return;

    if (cacheRef.current[trimmedQuery]) {
      setBooks(cacheRef.current[trimmedQuery]);
      lastFetchedQuery.current = trimmedQuery;
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
          trimmedQuery
        )}&maxResults=24&orderBy=relevance&key=${apiKey}`
      );

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      const data = await response.json();

      const filteredBooks = (data.items || []).filter(
        (book) =>
          book.volumeInfo?.title && book.volumeInfo?.imageLinks?.thumbnail
      );

      setBooks(filteredBooks);
      cacheRef.current[trimmedQuery] = filteredBooks;
      lastFetchedQuery.current = trimmedQuery;
    } catch (error) {
      console.error("Error fetching books:", error);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const genreQuery = genreQueries[selectedGenre];
    if (genreQuery) {
      fetchBooks(genreQuery);
    }
  }, [selectedGenre]);

  const handleGenreClick = (genre) => {
    setSearchInput("");
    setSelectedGenre(genre);
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const trimmedSearch = searchInput.trim();

    if (trimmedSearch) {
      fetchBooks(trimmedSearch);
    } else {
      fetchBooks(genreQueries[selectedGenre]);
    }
  };

 const handleVoiceSearch = () => {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Voice search is not supported in this browser.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  setIsListening(true);

  try {
    recognition.start();
  } catch (error) {
    console.error("Recognition start error:", error);
    setIsListening(false);
    alert("Voice search could not start.");
    return;
  }

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    console.log("Voice Input:", transcript);
    setSearchInput(transcript);
    setIsListening(false);
    fetchBooks(transcript);
  };

  recognition.onerror = (event) => {
    console.error("Voice Error:", event.error);
    setIsListening(false);
    alert("Voice search failed: " + event.error);
  };

  recognition.onend = () => {
    setIsListening(false);
  };
};

  const handleTextToSpeech = (book) => {
    const info = book.volumeInfo;

    const cleanDescription = info.description
      ? info.description.replace(/<[^>]+>/g, "")
      : "No description available.";

    const textToRead = `
      ${info.title || "Unknown title"}.
      Written by ${info.authors ? info.authors.join(", ") : "Unknown author"}.
      ${cleanDescription}
    `;

    if (!window.speechSynthesis) {
      alert("Text to speech is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(textToRead);

    const femaleVoice =
      voices.find((voice) => voice.name.toLowerCase().includes("zira")) ||
      voices.find((voice) => voice.name.toLowerCase().includes("samantha")) ||
      voices.find((voice) => voice.name.toLowerCase().includes("female")) ||
      voices.find((voice) => voice.lang.toLowerCase().includes("en")) ||
      null;

    if (femaleVoice) {
      utterance.voice = femaleVoice;
    }

    utterance.lang = "en-US";
    utterance.rate = speechRate;
    utterance.pitch = 1.1;
    utterance.volume = 1;

    utterance.onstart = () => {
      setPlayingBookId(book.id);
      setAudioProgress((prev) => ({
        ...prev,
        [book.id]: 0,
      }));
    };

    let progress = 0;
    const interval = setInterval(() => {
      if (!speechSynthesis.speaking) {
        clearInterval(interval);
        return;
      }

      progress += 2;

      setAudioProgress((prev) => ({
        ...prev,
        [book.id]: progress > 100 ? 100 : progress,
      }));
    }, 300);

    utterance.onend = () => {
      clearInterval(interval);
      setPlayingBookId(null);
      setAudioProgress((prev) => ({
        ...prev,
        [book.id]: 100,
      }));
    };

    utterance.onerror = () => {
      clearInterval(interval);
      setPlayingBookId(null);
      setAudioProgress((prev) => ({
        ...prev,
        [book.id]: 0,
      }));
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleStopSpeech = (bookId) => {
    speechSynthesis.cancel();
    setPlayingBookId(null);
    setAudioProgress((prev) => ({
      ...prev,
      [bookId]: 0,
    }));
  };

  const handleAddToShelf = async (book, shelfName) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://https://booklib-tewl.onrender.com/api/shelf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          bookId: book.id,
          title: book.volumeInfo?.title || "No Title",
          authors: book.volumeInfo?.authors || ["Unknown Author"],
          image:
            book.volumeInfo?.imageLinks?.thumbnail ||
            "https://via.placeholder.com/128x190?text=No+Cover",
          shelf: shelfName,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add book");
      }

      setOpenShelfMenu(null);
      alert(`Book added to ${shelfName}`);
    } catch (error) {
      console.error("Add to shelf error:", error);
      alert(error.message || "Something went wrong");
    }
  };

  return (
    <div className={`search-page ${theme}`}>
      <Navbar theme={theme} setTheme={setTheme} />

      <div className="search-page-inner">
        <div className="quote-banner">
          <p>"{activeQuote}"</p>
          <div className="quote-ornament">✦ ✧ ✦</div>
        </div>

        <div className="search-top">
          <div className="search-heading">
            <h1>Discover Books You’ll Love</h1>
            <p>
              Explore books by genre, search your favorite titles, and find your
              next read.
            </p>
          </div>

          <form className="search-box" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search. Discover. Get lost."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onFocus={getRandomQuote}
            />

            {speechSupported && (
              <button
                type="button"
                className={`voice-mic-btn ${isListening ? "listening" : ""}`}
                onClick={handleVoiceSearch}
                title="Voice Search"
              >
                 <FaMicrophone />
              </button>
            )}

            <button type="submit">Search</button>
          </form>
        </div>

        <div className="search-content">
          <aside className="genre-sidebar">
            <h3>Genres</h3>
            <ul>
              {genres.map((genre) => (
                <li
                  key={genre}
                  className={selectedGenre === genre ? "active" : ""}
                  onClick={() => handleGenreClick(genre)}
                >
                  {genre}
                </li>
              ))}
            </ul>
          </aside>

          <main className="books-section">
            <div className="section-header">
              <h2>
                {searchInput.trim()
                  ? "Search Results"
                  : `${selectedGenre} Recommendations`}
              </h2>
              <span>{books.length} books found</span>
            </div>

            {loading ? (
              <div className="loading-text">Loading books...</div>
            ) : books.length === 0 ? (
              <div className="loading-text">No books found.</div>
            ) : (
              <div className="books-grid">
                {books.map((book) => {
                  const info = book.volumeInfo;

                  return (
                    <div className="book-card" key={book.id}>
                      <div className="book-image-wrap">
                        <img
                          src={info.imageLinks?.thumbnail}
                          alt={info.title}
                          className="book-image"
                        />
                      </div>

                      <div className="book-details">
                        <h3>{info.title}</h3>

                        <p className="author">
                          {info.authors
                            ? info.authors.join(", ")
                            : "Unknown Author"}
                        </p>

                        <p className="book-desc">
                          {info.description
                            ? info.description.replace(/<[^>]+>/g, "").substring(0, 90) + "..."
                            : "No description available."}
                        </p>

                        <div className="book-meta">
                          <span>
                            ⭐ {info.averageRating ? info.averageRating : "N/A"}
                          </span>
                          <span>
                            {info.publishedDate
                              ? info.publishedDate.substring(0, 4)
                              : "----"}
                          </span>
                        </div>

                        <div className="tts-controls">
                          <label htmlFor={`speed-${book.id}`}>Speed:</label>
                          <select
                            id={`speed-${book.id}`}
                            value={speechRate}
                            onChange={(e) =>
                              setSpeechRate(parseFloat(e.target.value))
                            }
                          >
                            <option value={0.7}>Slow</option>
                            <option value={1}>Normal</option>
                            <option value={1.3}>Fast</option>
                          </select>
                        </div>

                        <div className="book-actions-row">
                          <a
                            href={info.previewLink}
                            target="_blank"
                            rel="noreferrer"
                            className="preview-btn full-width"
                          >
                            Preview
                          </a>

                          <div className="icon-actions">
                            <button
                              type="button"
                              className="icon-btn listen-icon"
                              onClick={() => handleTextToSpeech(book)}
                              title="Listen"
                            >
                              🔊
                            </button>

                            <button
                              type="button"
                              className="icon-btn stop-icon"
                              onClick={() => handleStopSpeech(book.id)}
                              title="Stop"
                            >
                              ⏹
                            </button>

                            <div className="shelf-menu-wrap">
                              <button
                                type="button"
                                className="icon-btn add-icon"
                                title="Add to shelf"
                                onClick={() =>
                                  setOpenShelfMenu(
                                    openShelfMenu === book.id ? null : book.id
                                  )
                                }
                              >
                                ➕
                              </button>

                              {openShelfMenu === book.id && (
                                <div className="shelf-popup">
                                  <button
                                    onClick={() =>
                                      handleAddToShelf(book, "to-be-read")
                                    }
                                  >
                                    To Be Read
                                  </button>
                                  <button
                                    onClick={() =>
                                      handleAddToShelf(book, "reading")
                                    }
                                  >
                                    Currently Reading
                                  </button>
                                  <button
                                    onClick={() =>
                                      handleAddToShelf(book, "read")
                                    }
                                  >
                                    Read
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="audio-slider-wrap">
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={audioProgress[book.id] || 0}
                              readOnly
                              className="audio-slider"
                            />
                            <span className="audio-percent">
                              {audioProgress[book.id] || 0}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;