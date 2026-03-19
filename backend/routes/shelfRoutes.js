const express = require("express");
const router = express.Router();
const {
  addBookToShelf,
  getShelfBooks,
  removeBookFromShelf,
} = require("../controllers/shelfController");
const protect = require("../middleware/authMiddleware");

router.post("/", protect, addBookToShelf);
router.get("/", protect, getShelfBooks);
router.delete("/:id", protect, removeBookFromShelf);

module.exports = router;