import React from "react";
import MediaList from "../components/MediaList";
import { allMedia } from "../data/top_shows";

const Home = () => {
    const trendingMovies = allMedia.filter(item => item.type === "movie").slice(0, 3);
    const topShows = allMedia.filter(item => item.type === "tvshow");

    return (
        <>
            {/* Seksyon Hero a kòmanse isit la */}
            <section className="hero">
                <h1>Streaming is no longer a luxury</h1>
                <p>It's a lifestyle</p>
                <button>Get started</button>
            </section>

            {/* Lis yo kontinye anba a */}
            <MediaList title="Trending Movies" items={trendingMovies} />
            <MediaList title="Top TV Shows" items={topShows} />
        </>
    );
};

export default Home;