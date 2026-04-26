import { Link } from "wouter";
import { Drama, DramaWithRank } from "@workspace/api-client-react";
import { Play } from "lucide-react";

interface DramaCardProps {
  drama: Drama | DramaWithRank;
  showRank?: boolean;
}

export function DramaCard({ drama, showRank }: DramaCardProps) {
  const isTrending = "rank" in drama && showRank;
  
  return (
    <Link href={`/drama/${drama.id}`} className="group block relative w-full rounded-md overflow-hidden bg-secondary">
      <div className="poster-aspect w-full relative">
        <img
          src={drama.coverImage}
          alt={drama.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        
        {isTrending && (
          <div className="absolute top-0 left-0 bg-primary text-primary-foreground font-black text-2xl px-3 py-1 rounded-br-lg shadow-lg">
            {(drama as DramaWithRank).rank}
          </div>
        )}
        
        <div className="absolute bottom-0 left-0 p-3 w-full">
          <h3 className="font-bold text-white text-sm sm:text-base line-clamp-1 group-hover:text-primary transition-colors">{drama.title}</h3>
          <div className="flex items-center gap-2 mt-1 text-xs text-white/70">
            <span className="flex items-center gap-1">
              <Play className="w-3 h-3 fill-current" /> {drama.viewCount > 1000 ? `${(drama.viewCount / 1000).toFixed(1)}k` : drama.viewCount}
            </span>
            <span>•</span>
            <span>{drama.totalEpisodes} Eps</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
