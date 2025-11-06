import './ImageList.css';
import ImageShow from "./ImageShow";

function ImageList({ images, onAddToFavorites, onRemoveFromFavorites, isFavoritesList }) {
    // Преобразуем массив изображений в массив JSX-элементов
    const renderedImages = images.map((image) => {
        return (
            <ImageShow 
                key={image.id} 
                image={image} 
                onAddToFavorites={onAddToFavorites}
                onRemoveFromFavorites={onRemoveFromFavorites}
                isFavoritesList={isFavoritesList}
            />
        )
    })
    
    // Возвращаем отрендеренный список изображений
    return (
        <div className="image-list">{renderedImages}</div>
    )
}

export default ImageList;
