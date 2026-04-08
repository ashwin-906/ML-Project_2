import { Movie } from "@/data/movies";
import { Star } from "lucide-react";

interface MovieCardProps {
  movie: Movie;
  onClick: (movie: Movie) => void;
  index?: number;
}

const MovieCard = ({ movie, onClick, index = 0 }: MovieCardProps) => {
  return (
    <div
      className="card-hover cursor-pointer group animate-fade-up"
      style={{ animationDelay: `${index * 60}ms` }}
      onClick={() => onClick(movie)}
    >
      <div className="relative overflow-hidden rounded-lg bg-secondary aspect-[2/3]">
        <img
          src={movie.poster_url}
          alt={movie.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/placeholder.svg";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <div className="flex items-center gap-1 mb-1">
            <Star className="w-3.5 h-3.5 fill-primary text-primary" />
            <span className="text-sm font-semibold text-primary">{movie.vote_average}</span>
          </div>
          <p className="text-xs text-foreground/70 line-clamp-2">{movie.overview}</p>
        </div>
      </div>
      <div className="mt-2 px-0.5">
        <h3 className="font-medium text-sm text-foreground truncate">{movie.title}</h3>
        <p className="text-xs text-muted-foreground">{movie.release_date.slice(0, 4)}</p>
      </div>
    </div>
  );
};

export default MovieCard;
