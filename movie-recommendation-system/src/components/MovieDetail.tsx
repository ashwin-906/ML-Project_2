import { Movie } from "@/data/movies";
import { getRecommendations } from "@/lib/recommendations";
import { Star, Clock, Calendar, X, User, Film } from "lucide-react";
import MovieCard from "./MovieCard";

interface MovieDetailProps {
  movie: Movie;
  onClose: () => void;
  onSelectMovie: (movie: Movie) => void;
}

const MovieDetail = ({ movie, onClose, onSelectMovie }: MovieDetailProps) => {
  const recommendations = getRecommendations(movie, 6);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto">
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-4xl mx-4 my-8 bg-card rounded-xl border border-border shadow-2xl animate-scale-in overflow-hidden">
        {/* Header with poster */}
        <div className="relative h-64 sm:h-80 overflow-hidden">
          <img
            src={movie.poster_url}
            alt={movie.title}
            className="w-full h-full object-cover blur-sm scale-110 opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-secondary/80 hover:bg-secondary text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 p-6 flex gap-6">
            <img
              src={movie.poster_url}
              alt={movie.title}
              className="w-28 sm:w-36 rounded-lg shadow-xl border border-border/50 hidden sm:block"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/placeholder.svg";
              }}
            />
            <div className="flex flex-col justify-end">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground">{movie.title}</h2>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-primary text-primary" />
                  <span className="font-semibold text-primary">{movie.vote_average}</span>
                  <span className="text-xs">({movie.vote_count.toLocaleString()})</span>
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {movie.release_date.slice(0, 4)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {movie.runtime} min
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {movie.genres.map((g) => (
                  <span key={g} className="px-2.5 py-0.5 text-xs rounded-full bg-primary/15 text-primary font-medium">
                    {g}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          <p className="text-foreground/85 leading-relaxed">{movie.overview}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="flex items-start gap-2">
              <Film className="w-4 h-4 text-primary mt-0.5" />
              <div>
                <span className="text-muted-foreground">Director</span>
                <p className="text-foreground font-medium">{movie.director}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <User className="w-4 h-4 text-primary mt-0.5" />
              <div>
                <span className="text-muted-foreground">Cast</span>
                <p className="text-foreground font-medium">{movie.cast.join(", ")}</p>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div>
            <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
              Similar Movies You'll Love
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
              {recommendations.map((rec, i) => (
                <MovieCard key={rec.id} movie={rec} onClick={onSelectMovie} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
