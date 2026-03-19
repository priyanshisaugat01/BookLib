import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home({ theme, setTheme }) {
  const [featuredBooks, setFeaturedBooks] = useState([]);
  // const [discoverBooks, setDiscoverBooks] = useState([]);
  const [quoteIndex, setQuoteIndex] = useState(0);

  const apiKey = process.env.REACT_APP_GOOGLE_BOOKS_API_KEY;
  const hasFetchedRef = useRef(false);
  const booksCacheRef = useRef({});

  const quotes = [
    "A reader lives a thousand lives before he dies.",
    "Books are a uniquely portable magic.",
    "There is no friend as loyal as a book.",
    "Once you learn to read, you will be forever free.",
    "Books open doors to worlds you never knew existed."
  ];

  useEffect(() => {
  const fetchFeaturedBooks = async () => {
    const query = "subject:thriller";
    const cacheKey = query;

    if (hasFetchedRef.current) return;

    if (booksCacheRef.current[cacheKey]) {
      setFeaturedBooks(booksCacheRef.current[cacheKey]);
      hasFetchedRef.current = true;
      return;
    }

    try {
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
          query
        )}&maxResults=12&orderBy=relevance&key=${apiKey}`
      );

      if (!res.ok) {
        throw new Error(`Request failed: ${res.status}`);
      }

      const data = await res.json();

      const cleanBooks = (data.items || []).filter(
        (book) => book.volumeInfo?.imageLinks?.thumbnail
      );

      setFeaturedBooks(cleanBooks);
      booksCacheRef.current[cacheKey] = cleanBooks;
      hasFetchedRef.current = true;
    } catch (error) {
      console.error("Error fetching dashboard books:", error);
      setFeaturedBooks([]);
    }
  };

  if (apiKey) {
    fetchFeaturedBooks();
  }
  }, [apiKey]);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [quotes.length]);

  return (
    <div className={`dashboard-page ${theme}`}>
      <Navbar theme={theme} setTheme={setTheme} />

      {/* ================= HERO SECTION ================= */}
      <section className="dashboard-hero">
        
        {/* LEFT */}
        <div className="hero-left">
          <div className="tag">YOUR PERSONAL READING WORLD</div>

          <h1>
            Curate Your <br />
            <span>Reading Journey</span>
          </h1>

          <p>
            Discover books, build elegant shelves, save personal notes,
            track your goals, and make your reading life beautifully organized.
          </p>

          <div className="hero-buttons">
            <Link to="/search" className="primary-btn">
              Explore Books
            </Link>
            <Link to="/shelves" className="secondary-btn">
              View Shelves
            </Link>
          </div>

          <p style={{ marginTop: "15px", opacity: 0.7 }}>
            “{quotes[quoteIndex]}”
          </p>
        </div>

        {/* RIGHT (ATOMIC HABITS CARD) */}
        <div className="hero-right">
          <div className="book-card">
            <img
              src="https://m.media-amazon.com/images/I/81wgcld4wxL.jpg"
              alt="Atomic Habits"
            />

            <div className="book-content">
              <p className="small">FEATURED BOOK</p>
              <h3>Atomic Habits</h3>
              <p>James Clear</p>

              <span className="badge">Reading Rewards</span>
            </div>
          </div>
        </div>

      </section>
      {/* ================= END HERO ================= */}


      {/* ===== REST OF YOUR CODE SAME ===== */}

      <section className="dashboard-slider-section">
        <div className="section-heading-row">
          <div>
            <p className="section-mini-tag">Trending Collection</p>
            <h2 className="escape-heading">
  Find your next escape between pages
</h2>
            
          </div>
        </div>

        <div className="books-marquee">
          <div className="books-marquee-track">
            {[...featuredBooks, ...featuredBooks].map((book, index) => {
              const info = book.volumeInfo;
              return (
                <div className="marquee-book-card" key={`${book.id}-${index}`}>
                  <img
                    src={info.imageLinks?.thumbnail}
                    alt={info.title}
                    className="marquee-book-image"
                  />
                  <div className="marquee-book-info">
                    <h4>{info.title}</h4>
                    <p>{info.authors ? info.authors[0] : "Unknown Author"}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="dashboard-features-section">
        <div className="section-heading-row">
          <div>
            <p className="section-mini-tag">Why Readers Love It</p>
            <h2>Your Reading Space, Reimagined</h2>
          </div>
        </div>

        <div className="dashboard-feature-grid">
          <div className="feature-box">
            <span>📚</span>
            <h3>Smart Discovery</h3>
            <p>Find books by genre, mood, author, or curiosity.</p>
          </div>

          <div className="feature-box">
            <span>📝</span>
            <h3>Personal Notes</h3>
            <p>Save your thoughts and reflections.</p>
          </div>

          <div className="feature-box">
            <span>🏆</span>
            <h3>Reading Rewards</h3>
            <p>Stay motivated with goals and badges.</p>
          </div>

          <div className="feature-box">
            <span>🪄</span>
            <h3>Beautiful Shelves</h3>
            <p>Organize books into elegant collections.</p>
          </div>
        </div>
      </section>

   {/* ===== ULTRA PREMIUM FOOTER ===== */}
<footer className="dashboard-footer">
  <div className="footer-glow footer-glow-one"></div>
  <div className="footer-glow footer-glow-two"></div>

  <div className="footer-content">
    <div className="footer-left">
      <h2>BookLib</h2>
      <p>
        Build your reading world. Discover beautiful books, organize elegant
        shelves, and make your reading journey feel magical.
      </p>

      <div className="footer-socials">
        <a href="/" aria-label="Instagram">Instagram</a>
        <a href="/" aria-label="GitHub">GitHub</a>
        <a href="/" aria-label="Pinterest">Pinterest</a>
      </div>
    </div>

    <div className="footer-center">
      <h3>Stay in the story</h3>
      <p>Get soft reading updates, fresh recommendations, and bookish inspiration.</p>

      <form className="footer-newsletter">
        <input type="email" placeholder="Enter your email" />
        <button type="submit">Join</button>
      </form>
    </div>

    <div className="footer-right">
      <h3>Explore</h3>
      <div className="footer-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/search">Search</Link>
        <Link to="/shelves">Shelves</Link>
        <Link to="/rewards">Rewards</Link>
      </div>
    </div>
  </div>

  <div className="footer-bottom">
    <p>© 2026 BookLib</p>
    <span>Made with ❤️ for book lovers</span>
  </div>
</footer>

    </div>

  
  );
}


 
export default Home;