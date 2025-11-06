import BookShow from "./BookShow";

function BookList({ books, onDelete, onEdit, onLike }) {
    const renderedBooks = books.map((book) => {
        return (
            <BookShow
                key={book.id}
                book={book}
                onDelete={onDelete}
                onEdit={onEdit}
                onLike={onLike}  
            />
        );
    });
    
    return (
        <div className="book-list">{renderedBooks}</div>
    );
}

export default BookList;