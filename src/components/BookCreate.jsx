import { useState } from "react";

function BookCreate({ onCreate }) {
    const [title, setTitle] = useState("");
    
    const handleChange = (event) => {
        setTitle(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        onCreate(title);
        setTitle("");
    };

    return (
        <div className="book-create">
            <h3>Добавить книгу</h3>
            <form onSubmit={handleSubmit}>
                <label>Название:</label>
                <input className="input" type="text" value={title} onChange={handleChange} />
                <button className="button">Создать!</button>
            </form>
        </div>
    );
}

export default BookCreate;