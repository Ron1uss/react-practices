function ImageShow({ image, onAddToFavorites, onRemoveFromFavorites, isFavoritesList }) {
    return (
        <div className="image-item">
            {/* Отображаем само изображение */}
            <img src={image.urls.small} alt={image.alt_description}/>
            
            {/* Кнопка добавления в избранное */}
            {onAddToFavorites && (
                <button 
                    className="favorite-btn add-favorite"
                    onClick={() => onAddToFavorites(image)}
                    title="Добавить в избранное"
                >
                    ❤️ Добавить
                </button>
            )}
            
            {/* Кнопка удаления из избранного */}
            {onRemoveFromFavorites && (
                <button 
                    className="favorite-btn remove-favorite"
                    onClick={() => onRemoveFromFavorites(image.id)}
                    title="Удалить из избранного"
                >
                    ❌ Удалить
                </button>
            )}
        </div>
    )
}

export default ImageShow;
