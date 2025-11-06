import { useState } from "react";
import useBooksContext from "../hooks/useBooksContext";

function BookEdit({ book, onSubmit }) {
    const [title, setTitle] = useState(book.title);
    const { editBookById } = useBooksContext();
    
    const handleChange = (event) => {
        setTitle(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        editBookById(book.id, title);
        onSubmit();
    };

    return (
        <form className="book-edit" onSubmit={handleSubmit}>
            <label>Название:</label>
            <input className="input" type="text" value={title} onChange={handleChange} />
            <button className="button">Сохранить</button>
        </form>
    );
}

export default BookEdit;