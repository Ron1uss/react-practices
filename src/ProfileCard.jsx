function ProfileCard({title, handle, img, description, rating}) {
  return (
    <div className="card"> 
        <div className="card-image">
            <figure className="image is-1by1">
                <img src={img} alt="card logo"/>
            </figure> 
        </div>
        <div className="card-content">
            <div className="media-content">
                <p className="title is-4">{title}</p>
                <div className="subtitle is-6">{handle}</div>
            </div>
        <div className="content">
            <p>{description}</p>
            <p><strong>Рейтинг:</strong> {rating} / 5</p>
        </div>
        </div>
    </div>
  );
}

export default ProfileCard;