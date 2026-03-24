import React from "react";

const MediaCard = ({ title, cover, rating, type }) => {
    return (
        <div className={`media-card ${type}`}>
            <img src={cover} alt={title} />
            <div className="media-info">
                <h3>{title}</h3>
                <div className="media-details">
                    <span className="rating">⭐ {rating}</span>
                    <span className={`type-badge ${type}`}>
                        {type === "movie" ? "Movie" : "TV Show"}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default MediaCard;