import { NextResponse } from "next/server";
import { isValidImdbId } from "@/lib/validate";

export async function POST(req: Request) {
  try {
    const { imdbId } = await req.json();

    if (!isValidImdbId(imdbId)) {
      return NextResponse.json(
        { error: "Invalid IMDb ID" },
        { status: 400 }
      );
    }

    const response = await fetch(
      `http://www.omdbapi.com/?i=${imdbId}&apikey=${process.env.OMDB_API_KEY}`
    );

    const movie = await response.json();

    if (movie.Response === "False") {
      return NextResponse.json(
        { error: "Movie not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(movie);

  } catch (error) {
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}