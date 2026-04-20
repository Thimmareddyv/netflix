import React, { useEffect, useState } from 'react';

const Browse = () => {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        fetch("http://www.omdbapi.com/?s=batman&apikey=9363b7de")
            .then((res) => res.json())
            .then((data) => {
                if (data.Search) {
                    setMovies(data.Search);
                }
            })
            .catch(err => console.error("Error fetching movies:", err));
    }, []);

    return (
        <div className="min-h-screen bg-neutral-900 text-white p-8">
            <h1 className="text-3xl font-bold mb-6">Browse Movies</h1>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {movies.map((movie) => (
                    <div key={movie.imdbID} className="bg-neutral-800 rounded-md overflow-hidden hover:scale-105 transition-transform duration-200 cursor-pointer">
                        <img
                            src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
                            alt={movie.Title}
                            className="w-full h-64 object-cover"
                        />
                        <div className="p-4">
                            <h3 className="font-semibold text-sm truncate">{movie.Title}</h3>
                            <p className="text-xs text-neutral-400 mt-1">{movie.Year}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Browse;
