
    import React, { useEffect, useMemo, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import AuthPage from "./pages/AuthPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import SearchPage from "./pages/SearchPage";
import ShelvesPage from "./pages/ShelvesPage";
import RewardsPage from "./pages/RewardsPage";
import NotesPage from "./pages/NotesPage";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "royal";
  });

  const [toBeRead, setToBeRead] = useState(() => {
    return JSON.parse(localStorage.getItem("toBeRead")) || [];
  });

  const [currentlyReading, setCurrentlyReading] = useState(() => {
    return JSON.parse(localStorage.getItem("currentlyReading")) || [];
  });

  const [read, setRead] = useState(() => {
    return JSON.parse(localStorage.getItem("read")) || [];
  });

 

  const [monthlyGoal, setMonthlyGoal] = useState(() => {
    return localStorage.getItem("monthlyGoal") || "2";
  });

  const [notes, setNotes] = useState(() => {
  return JSON.parse(localStorage.getItem("notes")) || {};
});

const onSaveNote = (bookId, noteText) => {
  const updatedNotes = {
    ...notes,
    [bookId]: noteText,
  };

  setNotes(updatedNotes);
  localStorage.setItem("notes", JSON.stringify(updatedNotes));
};

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("toBeRead", JSON.stringify(toBeRead));
  }, [toBeRead]);

  useEffect(() => {
    localStorage.setItem("currentlyReading", JSON.stringify(currentlyReading));
  }, [currentlyReading]);

  useEffect(() => {
    localStorage.setItem("read", JSON.stringify(read));
  }, [read]);

  useEffect(() => {
    localStorage.setItem("bookNotes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem("monthlyGoal", monthlyGoal);
  }, [monthlyGoal]);

  const addToShelf = (book, shelfName) => {
    const filteredToBeRead = toBeRead.filter((item) => item.id !== book.id);
    const filteredCurrentlyReading = currentlyReading.filter(
      (item) => item.id !== book.id
    );
    const filteredRead = read.filter((item) => item.id !== book.id);

    if (shelfName === "toBeRead") {
      setToBeRead([...filteredToBeRead, book]);
      setCurrentlyReading(filteredCurrentlyReading);
      setRead(filteredRead);
    } else if (shelfName === "currentlyReading") {
      setToBeRead(filteredToBeRead);
      setCurrentlyReading([...filteredCurrentlyReading, book]);
      setRead(filteredRead);
    } else if (shelfName === "read") {
      setToBeRead(filteredToBeRead);
      setCurrentlyReading(filteredCurrentlyReading);
      setRead([...filteredRead, book]);
    }
  };

  const saveNote = (bookId, noteText) => {
    setNotes((prev) => ({
      ...prev,
      [bookId]: noteText,
    }));
  };

  const badges = useMemo(() => {
    const result = [];
    if (read.length >= 1) result.push("First Book Finished");
    if (read.length >= 5) result.push("5 Books Read - Bronze Reader");
    if (read.length >= Number(monthlyGoal)) result.push("Goal Achiever");
    return result;
  }, [read.length, monthlyGoal]);

  return (
    <div className={`app ${theme}`}>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route
            path="/dashboard"
            element={<Home theme={theme} setTheme={setTheme} />}
          />

          <Route
            path="/search"
            element={
              <SearchPage
                theme={theme}
                setTheme={setTheme}
                onAddToShelf={addToShelf}
                notes={notes}
                onSaveNote={saveNote}
              />
            }
          />

          <Route
            path="/shelves"
            element={
              <ShelvesPage
                theme={theme}
                setTheme={setTheme}
                toBeRead={toBeRead}
                currentlyReading={currentlyReading}
                read={read}
                notes={notes}
                onSaveNote={onSaveNote}
              />
            }
          />

          <Route
            path="/rewards"
            element={
              <RewardsPage
                theme={theme}
                setTheme={setTheme}
                badges={badges}
                monthlyGoal={monthlyGoal}
                setMonthlyGoal={setMonthlyGoal}
                readCount={read.length}
              />
            }
          />
          <Route
            path="/notes"
            element={<NotesPage theme={theme} setTheme={setTheme} />}
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;