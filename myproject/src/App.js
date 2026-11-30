import Book from "./components/Book";
import "./App.css"
import AddBook from "./components/AddBook";
import { useState, useEffect } from "react";
import AllBooks from "./components/allBooks";
import Home from "./components/Home";
import { Routes, Route, Link } from 'react-router-dom';

function App(){
const [listBook, SetListBook] = useState([]);
useEffect(() => {
  fetch("http://localhost:5000/api/books")
    .then(res => res.json())
    .then(data => SetListBook(data));
}, []);
async function addBook(newBook) {
  const res = await fetch("http://localhost:5000/api/books", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newBook)
  });

  const data = await res.json();
  SetListBook(prevBooks => prevBooks.concat(data));
}
async function deleteBook(id) {
    await fetch(`http://localhost:5000/api/books/${id}`, {
        method: "DELETE"
    });

    SetListBook(prevBooks =>
        prevBooks.filter(book => book.id !== id)
    );
}
async function updateBook(id, amount) {
    const res = await fetch(`http://localhost:5000/api/books/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: amount })
    });

    const data = await res.json();

    SetListBook(prevBooks =>
        prevBooks.map(book => book.id === id ? data : book)
    );
}
return (
<div>
<nav className="navbar">  
    <ul>
        <li><Link to="/">דף הבית</Link></li>
        <li><Link to="/books">לכל הספרים</Link></li>
        <li><Link to="/addBook">הוספת ספר</Link></li>
    </ul>
</nav>
<Routes>
    <Route path="/" element={<Home />} />
    <Route path="books" element={
        <AllBooks
            listBook={listBook}
            deleteBook={deleteBook}
            updateBook={updateBook}
        />
    } />
    <Route path="addBook" element={<AddBook addBook={addBook} />} />
</Routes>
</div>);
 
}



export default App
