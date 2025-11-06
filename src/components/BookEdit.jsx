import { useState } from 'react';

function BookEdit({ book, onSubmit }) {
    const [title, setTitle] = useState(book.title);
    
    const handleChange = (event) => {
        setTitle(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        onSubmit(book.id, title);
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