import { useState, useMemo } from "react";
import { Movie, movies } from "@/data/movies";
import { searchMovies, filterByGenre, getTopRated, getMostPopular } from "@/lib/recommendations";
import HeroSection from "@/components/HeroSection";
import GenreFilter from "@/components/GenreFilter";
import MovieGrid from "@/components/MovieGrid";
import MovieDetail from "@/components/MovieDetail";
import { Film } from "lucide-react";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const searchResults = useMemo(() => {
    if (searchQuery.trim()) return searchMovies(searchQuery);
    return null;
  }, [searchQuery]);

  const filteredMovies = useMemo(() => filterByGenre(selectedGenre), [selectedGenre]);
  const topRated = useMemo(() => getTopRated(10), []);
  const mostPopular = useMemo(() => getMostPopular(10), []);

  const handleSelectMovie = (movie: Movie) => {
    setSelectedMovie(movie);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 h-14 flex items-center gap-3">
          <Film className="w-6 h-6 text-primary" />
          <span className="font-serif text-lg font-bold text-foreground">CineMatch</span>
          <span className="text-xs text-muted-foreground ml-1">TMDB 5000</span>
        </div>
      </header>

      {/* Hero */}
      <div className="pt-14">
        <HeroSection searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      </div>

      {/* Content */}
      <main className="container mx-auto px-4 py-8 space-y-10">
        {searchResults ? (
          <MovieGrid
            title={`Search Results (${searchResults.length})`}
            movies={searchResults}
            onSelectMovie={handleSelectMovie}
          />
        ) : (
          <>
            {/* Genre Filter */}
            <div>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-3">Browse by Genre</h2>
              <GenreFilter selected={selectedGenre} onSelect={setSelectedGenre} />
            </div>

            {selectedGenre !== "All" ? (
              <MovieGrid
                title={selectedGenre}
                movies={filteredMovies}
                onSelectMovie={handleSelectMovie}
              />
            ) : (
              <>
                <MovieGrid title="⭐ Top Rated" movies={topRated} onSelectMovie={handleSelectMovie} />
                <MovieGrid title="🔥 Most Popular" movies={mostPopular} onSelectMovie={handleSelectMovie} />
                <MovieGrid title="All Movies" movies={movies} onSelectMovie={handleSelectMovie} />
              </>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Movie Recommendation System · Powered by TMDB 5000 Dataset · Content-Based Filtering</p>
        </div>
      </footer>

      {/* Movie Detail Modal */}
      {selectedMovie && (
        <MovieDetail
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onSelectMovie={handleSelectMovie}
        />
      )}
    </div>
  );
};

export default Index;
