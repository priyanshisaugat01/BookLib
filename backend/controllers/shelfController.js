const BookShelf = require("../models/BookShelf");

const addBookToShelf = async (req, res) => {
  try {
    console.log("REQ.USER:", req.user);
    console.log("REQ.BODY:", req.body);

    const { bookId, title, authors, image, shelf } = req.body;

    if (!bookId || !title || !shelf) {
      return res.status(400).json({ message: "bookId, title and shelf are required" });
    }

    const validShelves = ["to-be-read", "reading", "read"];
    if (!validShelves.includes(shelf)) {
      return res.status(400).json({ message: "Invalid shelf type" });
    }

    const existingBook = await BookShelf.findOne({
      user: req.user._id,
      bookId,
    });

    if (existingBook) {
      existingBook.shelf = shelf;
      existingBook.title = title;
      existingBook.authors = authors || existingBook.authors;
      existingBook.image = image || existingBook.image;

      const updatedBook = await existingBook.save();
      return res.status(200).json({
        message: "Book shelf updated successfully",
        book: updatedBook,
      });
    }

    const newBook = await BookShelf.create({
      user: req.user._id,
      bookId,
      title,
      authors: authors || ["Unknown Author"],
      image: image || "https://via.placeholder.com/128x190?text=No+Cover",
      shelf,
    });

    res.status(201).json({
      message: "Book added to shelf successfully",
      book: newBook,
    });
  } catch (error) {
    console.error("SHELF SAVE ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

const getShelfBooks = async (req, res) => {
  try {
    const books = await BookShelf.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(books);
  } catch (error) {
    console.error("GET SHELF ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

const removeBookFromShelf = async (req, res) => {
  try {
    const book = await BookShelf.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    await book.deleteOne();

    res.status(200).json({ message: "Book removed from shelf successfully" });
  } catch (error) {
    console.error("DELETE SHELF ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addBookToShelf,
  getShelfBooks,
  removeBookFromShelf,
};