import heroBg from "@/assets/hero-bg.jpg";
import { Search } from "lucide-react";

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

const HeroSection = ({ searchQuery, onSearchChange }: HeroSectionProps) => {
  return (
    <section className="relative h-[420px] sm:h-[480px] flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="Cinema background"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={800}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      <div className="relative z-10 text-center px-4 max-w-2xl mx-auto animate-fade-up">
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-3">
          Discover Your Next <span className="text-gradient-gold">Favorite Film</span>
        </h1>
        <p className="text-muted-foreground text-lg mb-8">
          ML-powered movie recommendations from the TMDB 5000 dataset
        </p>
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search movies, actors, directors..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-card/90 backdrop-blur-md border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
