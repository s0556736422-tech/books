import Book from "./Book";

function AllBooks(props) {
    return (
        <div className="App">
            {props.listBook.map((a) => (
                <Book
                    key={a.id}
                    name={a.name}
                    author={a.author}
                    cost={a.cost}
                    amount={a.amount}
                    precent={a.precent}
                    category={a.category}
                    deleteBook={props.deleteBook}
                    id={a.id}
                    updateBook={props.updateBook}
                />
            ))}
        </div>
    );
}

export default AllBooks;