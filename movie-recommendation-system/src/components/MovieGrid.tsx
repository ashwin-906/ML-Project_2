import { Movie } from "@/data/movies";
import MovieCard from "./MovieCard";

interface MovieGridProps {
  title: string;
  movies: Movie[];
  onSelectMovie: (movie: Movie) => void;
}

const MovieGrid = ({ title, movies, onSelectMovie }: MovieGridProps) => {
  if (movies.length === 0) return null;

  return (
    <section className="space-y-4">
      <h2 className="font-serif text-2xl font-semibold text-foreground">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {movies.map((movie, i) => (
          <MovieCard key={movie.id} movie={movie} onClick={onSelectMovie} index={i} />
        ))}
      </div>
    </section>
  );
};

export default MovieGrid;
