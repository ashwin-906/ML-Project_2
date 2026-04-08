import { ALL_GENRES } from "@/data/movies";

interface GenreFilterProps {
  selected: string;
  onSelect: (genre: string) => void;
}

const GenreFilter = ({ selected, onSelect }: GenreFilterProps) => {
  const genres = ["All", ...ALL_GENRES];

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {genres.map((genre) => (
        <button
          key={genre}
          onClick={() => onSelect(genre)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
            selected === genre
              ? "bg-primary text-primary-foreground glow-gold"
              : "bg-secondary text-secondary-foreground hover:bg-surface-hover"
          }`}
        >
          {genre}
        </button>
      ))}
    </div>
  );
};

export default GenreFilter;
