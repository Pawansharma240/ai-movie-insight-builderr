"use client";

import { useState } from "react";
import { isValidImdbId } from "@/lib/validate";

export default function Home() {
  const [imdbId, setImdbId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [movie, setMovie] = useState<any>(null);

  const handleSearch = async () => {
    
    setError("");
    setMovie(null);

    if (!isValidImdbId(imdbId)) {
      setError("Invalid IMDb ID format. Example: tt0133093");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/movie", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ imdbId }),
      });

      const data = await res.json();

      console.log("STATUS:", res.status);
      console.log("DATA:", data);

      if (!res.ok) {
        setError(data.error || "Failed to fetch movie");
        setLoading(false);
        return;
      }

      setMovie(data);
    } catch (err) {
      console.error("ERROR:", err);
      setError("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold mb-6">
        AI Movie Insight Builder
      </h1>

      <input
        type="text"
        placeholder="Enter IMDb ID (tt0133093)"
        value={imdbId}
        onChange={(e) => setImdbId(e.target.value)}
        className="p-3 rounded-lg text-black w-72"
      />

      <button
        onClick={handleSearch}
        className="mt-4 bg-blue-600 px-6 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Search
      </button>

      {error && <p className="mt-2 text-red-400">{error}</p>}
      {loading && <p className="mt-2 text-gray-400">Searching...</p>}

     {movie && (
  <div className="mt-8 bg-gray-800 p-6 rounded-xl max-w-2xl w-full shadow-lg">
    <div className="flex flex-col md:flex-row gap-6">
      
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"}
        alt={movie.Title}
        className="w-56 rounded-lg"
      />

      <div className="flex-1">
        <h2 className="text-3xl font-bold">{movie.Title}</h2>
        <p className="text-gray-400 mt-1">
          {movie.Year} • {movie.Runtime}
        </p>

        <p className="mt-3">
          <span className="font-semibold">Genre:</span> {movie.Genre}
        </p>

        <p>
          <span className="font-semibold">Director:</span> {movie.Director}
        </p>

        <p>
          <span className="font-semibold">Actors:</span> {movie.Actors}
        </p>

        <p className="mt-4 text-sm text-gray-300">
          {movie.Plot}
        </p>

        <p className="mt-4 font-semibold text-yellow-400">
          ⭐ IMDb Rating: {movie.imdbRating}
        </p>

        <p className="text-gray-400 text-sm">
          Language: {movie.Language}
        </p>
      </div>
    </div>
  </div>
)}

    </main>
  );
}