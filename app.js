const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const Book = require("./models/Book");

const app = express();

// connect to LOCAL MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/bookdb')
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));


app.set("view engine", "ejs");

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// ROUTES ------------------------------------------------

app.use('/favicon.ico', (req, res) => res.status(204));

// Show all books
app.get("/", async (req, res) => {
    const books = await Book.find();
    res.render("index", { books });
});

// New book form
app.get("/new", (req, res) => {
    res.render("new");
});

// Create book
app.post("/", async (req, res) => {
    await Book.create(req.body);
    res.redirect("/");
});

// Show book details
app.get("/:id", async (req, res) => {
    const book = await Book.findById(req.params.id);
    res.render("show", { book });
});

// Edit form
app.get("/:id/edit", async (req, res) => {
    const book = await Book.findById(req.params.id);
    res.render("edit", { book });
});

// Update book
app.put("/:id", async (req, res) => {
    await Book.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/");
});

// Delete book
app.delete("/:id", async (req, res) => {
    await Book.findByIdAndDelete(req.params.id);
    res.redirect("/");
});

// PORT --------------------------------------------------
app.listen(3000, () => console.log("Server running at http://localhost:3000"));
