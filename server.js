const express = require("express");
const app = express();

app.use(express.json());

let books = [
    {
        id: Date.now(),
        title: "Atomic Habits",
        author: "James Clear",
        createdAt: new Date()
    },
    {
        id: Date.now() + 1,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        createdAt: new Date()
    }
];


// GET all books
app.get("/books", (req, res) => {
    res.json({
        success: true,
        data: books
    });
});


// GET book by ID
app.get("/books/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    res.json({
        success: true,
        data: book
    });
});


// SEARCH books by author
app.get("/books/search", (req, res) => {
    const { author } = req.query;

    if (!author) {
        return res.status(400).json({
            success: false,
            message: "Author query is required"
        });
    }

    const filteredBooks = books.filter(b =>
        b.author.toLowerCase().includes(author.toLowerCase())
    );

    res.json({
        success: true,
        results: filteredBooks.length,
        data: filteredBooks
    });
});


// POST new book
app.post("/books", (req, res) => {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).json({
            success: false,
            message: "Title and Author are required"
        });
    }

    const newBook = {
        id: Date.now(),
        title,
        author,
        createdAt: new Date()
    };

    books.push(newBook);

    res.status(201).json({
        success: true,
        message: "Book added successfully",
        data: newBook
    });
});


// PUT update book
app.put("/books/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { title, author } = req.body;

    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    if (title) book.title = title;
    if (author) book.author = author;

    res.json({
        success: true,
        message: "Book updated successfully",
        data: book
    });
});


//  DELETE book
app.delete("/books/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const bookExists = books.some(b => b.id === id);

    if (!bookExists) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    books = books.filter(b => b.id !== id);

    res.json({
        success: true,
        message: "Book deleted successfully"
    });
});


// Start server
app.listen(3000, () => {
    console.log(" Server running on port 3000");
});