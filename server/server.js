const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
let books = [
  { id: 1, name: "al otomat", author: "batya ana", cost: 65, amount: 5, precent: 20, category: ["science fiction", "Adults", "tension"] },
  { id: 2, name: "isterak", author: "maya keinan", cost: 80, amount: 2, category: ["Adults", "tension"] },
  { id: 3, name: "zuzuz", author: "yael roi", cost: 50, amount: 7, precent: 30, category: ["youth"] },
  { id: 4, name: "almoni", cost: 30, amount: 10, precent: 10, category: ["Adults", "tension"] },
  { id: 5, name: "masuman", author: "ruti kepler", cost: 70, amount: 0, category: ["Adults", "tension"] }
];
app.get("/api/books", (req, res) => {
    res.json(books);
});

app.get("/", (req, res) => {
    res.send("Server is running!");
});
app.post("/api/books", (req, res) => {
    const newBook = {
        id: Date.now(),
        ...req.body
    };

    books.push(newBook);
    res.json(newBook);
});
app.delete("/api/books/:id", (req, res) => {
    const id = Number(req.params.id);

    books = books.filter(book => book.id !== id);

    res.json({ message: "Book deleted" });
});
app.put("/api/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    book.amount = req.body.amount;

    res.json(book);
});
app.listen(5000, () => {
    console.log("Server is running on port 5000");
});