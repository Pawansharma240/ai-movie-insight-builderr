# AI Movie Insight Builder

## Description
This is a full-stack movie information app built using Next.js and OMDb API.
Users can enter an IMDb ID to fetch movie details including title, year, genre, director, actors, plot, rating, runtime, language, and poster.

## Tech Stack
- Next.js 14 (App Router)
- React
- TypeScript
- Tailwind CSS
- OMDb API

## Features
- IMDb ID validation
- Server-side API route
- Clean structured JSON response
- Error handling
- Loading state
- Responsive movie card UI

## Setup Instructions

1. Clone the repository
2. Install dependencies:

   npm install

3. Create a `.env.local` file and add:

   OMDB_API_KEY=your_api_key_here

4. Run the development server:

   npm run dev

5. Open http://localhost:3000