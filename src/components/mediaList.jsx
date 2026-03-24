import React from "react";
import MediaCard from "./MediaCard";

const MediaList = ({ title, items }) => {
    return (
        <section className="media-list">
            <h2>{title}</h2>
            <div className="media-grid">
                {items.map((item, index) => (
                    <MediaCard
                        key={index}
                        title={item.title || item.name}
                        cover={item.cover}
                        rating={item.rating}
                        type={item.type}
                    />
                ))}
            </div>
        </section>
    );
};

export default MediaList;