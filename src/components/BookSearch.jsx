import { useState } from 'react';

function BookSearch({ onSearch }) {
    const [searchTerm, setSearchTerm] = useState('');

    const handleChange = (event) => {
        const term = event.target.value;
        setSearchTerm(term);
        onSearch(term);
    };

    const handleClear = () => {
        setSearchTerm('');
        onSearch('');
    };

    return (
        <div className="book-search">
            <h3>Поиск книг</h3>
            <div className="search-controls">
                <input 
                    className="input search-input"
                    type="text" 
                    placeholder="Введите название книги..."
                    value={searchTerm}
                    onChange={handleChange}
                />
                <button className="button clear-search" onClick={handleClear}>
                    Очистить поиск
                </button>
            </div>
        </div>
    );
}

export default BookSearch;