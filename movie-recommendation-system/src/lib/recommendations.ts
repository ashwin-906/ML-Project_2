import { Movie, movies } from "@/data/movies";

// Content-based recommendation using genre + keyword + cast + director similarity
export function getRecommendations(movie: Movie, count: number = 8): Movie[] {
  const scores = movies
    .filter((m) => m.id !== movie.id)
    .map((m) => ({
      movie: m,
      score: computeSimilarity(movie, m),
    }))
    .sort((a, b) => b.score - a.score);

  return scores.slice(0, count).map((s) => s.movie);
}

function computeSimilarity(a: Movie, b: Movie): number {
  const genreScore = jaccardSimilarity(a.genres, b.genres) * 4;
  const keywordScore = jaccardSimilarity(a.keywords, b.keywords) * 3;
  const castScore = jaccardSimilarity(a.cast, b.cast) * 2;
  const directorScore = a.director === b.director ? 2 : 0;

  return genreScore + keywordScore + castScore + directorScore;
}

function jaccardSimilarity(a: string[], b: string[]): number {
  const setA = new Set(a.map((s) => s.toLowerCase()));
  const setB = new Set(b.map((s) => s.toLowerCase()));
  const intersection = [...setA].filter((x) => setB.has(x)).length;
  const union = new Set([...setA, ...setB]).size;
  return union === 0 ? 0 : intersection / union;
}

export function searchMovies(query: string): Movie[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return movies.filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      m.director.toLowerCase().includes(q) ||
      m.cast.some((c) => c.toLowerCase().includes(q)) ||
      m.genres.some((g) => g.toLowerCase().includes(q))
  );
}

export function filterByGenre(genre: string): Movie[] {
  if (!genre || genre === "All") return movies;
  return movies.filter((m) => m.genres.includes(genre));
}

export function getTopRated(count: number = 10): Movie[] {
  return [...movies].sort((a, b) => b.vote_average - a.vote_average).slice(0, count);
}

export function getMostPopular(count: number = 10): Movie[] {
  return [...movies].sort((a, b) => b.popularity - a.popularity).slice(0, count);
}
