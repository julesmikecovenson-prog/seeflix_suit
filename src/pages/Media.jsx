import React, { useState } from "react";
import MediaCard from "../components/MediaCard";
import { allMedia } from "../data/top_shows";

const Media = () => {
    const [filter, setFilter] = useState("all");

    const filteredMedia = filter === "all" 
        ? allMedia 
        : allMedia.filter(item => item.type === filter);

    const moviesCount = allMedia.filter(item => item.type === "movie").length;
    const tvShowsCount = allMedia.filter(item => item.type === "tvshow").length;

    return (
        <div className="media-page">
            <h1>Complete Catalog</h1>
            
            <div className="filter-buttons">
                <button 
                    className={filter === "all" ? "active" : ""}
                    onClick={() => setFilter("all")}
                >
                    All ({allMedia.length})
                </button>
                <button 
                    className={filter === "movie" ? "active" : ""}
                    onClick={() => setFilter("movie")}
                >
                    Movies ({moviesCount})
                </button>
                <button 
                    className={filter === "tvshow" ? "active" : ""}
                    onClick={() => setFilter("tvshow")}
                >
                    TV Shows ({tvShowsCount})
                </button>
            </div>

            <div className="media-grid">
                {filteredMedia.map((item, index) => (
                    <MediaCard
                        key={index}
                        title={item.title}
                        cover={item.cover}
                        rating={item.rating}
                        type={item.type}
                    />
                ))}
            </div>
        </div>
    );
};

export default Media;