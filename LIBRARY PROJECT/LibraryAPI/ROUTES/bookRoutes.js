const express = require("express");
const router = express.Router();
const auth = require("../MIDDLEWARE/auth");
const Book = require("../MODELS/Book");

// CREATE BOOK
router.post("/", auth, async (req, res) => {
    try {
        const book = new Book(req.body);
        await book.save();
        res.status(201).json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET ALL BOOKS
router.get("/", auth, async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET BOOK BY ID
router.get("/:id", auth, async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPDATE BOOK
router.put("/:id", auth, async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE BOOK
router.delete("/:id", auth, async (req, res) =>  {
    try {
        await Book.findByIdAndDelete(req.params.id);
        res.json({ message: "Book Deleted Successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;