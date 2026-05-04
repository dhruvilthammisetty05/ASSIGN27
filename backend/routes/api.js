const express = require('express');
const router = express.Router();
const Author = require('../models/Author');
const Tag = require('../models/Tag');
const Book = require('../models/Book');

// --- AUTHORS ---
router.get('/authors', async (req, res) => {
  try {
    const authors = await Author.find();
    res.json(authors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/authors', async (req, res) => {
  try {
    const author = new Author(req.body);
    await author.save();
    res.status(201).json(author);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/authors/:id', async (req, res) => {
  try {
    await Author.findByIdAndDelete(req.params.id);
    // Optional: Also delete or update books by this author
    await Book.deleteMany({ author: req.params.id });
    res.json({ message: 'Author deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- TAGS ---
router.get('/tags', async (req, res) => {
  try {
    const tags = await Tag.find();
    res.json(tags);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/tags', async (req, res) => {
  try {
    const tag = new Tag(req.body);
    await tag.save();
    res.status(201).json(tag);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/tags/:id', async (req, res) => {
  try {
    await Tag.findByIdAndDelete(req.params.id);
    // Remove the tag from any books that have it
    await Book.updateMany({}, { $pull: { tags: req.params.id } });
    res.json({ message: 'Tag deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- BOOKS ---
// Populate author (One-to-Many) and tags (Many-to-Many)
router.get('/books', async (req, res) => {
  try {
    const books = await Book.find().populate('author').populate('tags');
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/books', async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/books/:id', async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: 'Book deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
