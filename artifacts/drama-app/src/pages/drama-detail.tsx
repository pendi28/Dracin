import { useParams, Link, useLocation } from "wouter";
import { useGetDrama, useAddFavorite, useRemoveFavorite } from "@workspace/api-client-react";
import { Play, Heart, Lock, CheckCircle2, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function DramaDetail() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const dramaId = Number(id);

  const { data: drama, isLoading } = useGetDrama(dramaId, {
    query: { enabled: !!dramaId }
  });

  const addFavorite = useAddFavorite();
  const removeFavorite = useRemoveFavorite();

  if (isLoading) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  if (!drama) {
    return <div className="p-8 text-center text-muted-foreground">Drama not found</div>;
  }

  const handleFavoriteToggle = () => {
    if (drama.isFavorite) {
      removeFavorite.mutate({ dramaId });
    } else {
      addFavorite.mutate({ dramaId });
    }
  };

  return (
    <div className="pb-12">
      {/* Banner */}
      <div className="relative w-full h-[40vh] md:h-[50vh] overflow-hidden">
        <Button 
          variant="ghost" 
          size="icon" 
          className="absolute top-4 left-4 z-10 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-sm"
          onClick={() => window.history.back()}
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>

        <img 
          src={drama.bannerImage} 
          alt={drama.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-6 max-w-4xl mx-auto flex flex-col md:flex-row gap-6 md:items-end">
          <div className="w-32 md:w-48 shrink-0 rounded-lg overflow-hidden shadow-2xl border border-border/50 hidden md:block">
            <img src={drama.coverImage} alt={drama.title} className="w-full h-auto object-cover" />
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-primary font-bold text-sm tracking-wider uppercase">{drama.genre}</span>
              <span className="text-white/40">•</span>
              <span className="text-white/60 text-sm">{drama.year}</span>
              <span className="text-white/40">•</span>
              <span className="text-white/60 text-sm">{drama.totalEpisodes} Episodes</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">{drama.title}</h1>
            
            <div className="flex items-center gap-4">
              <Link href={`/watch/${drama.id}/1`}>
                <Button size="lg" className="rounded-full font-bold px-8 bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Play className="w-5 h-5 mr-2 fill-current" />
                  Play Ep 1
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="icon" 
                className={cn("rounded-full border-border bg-secondary/50", drama.isFavorite && "text-primary border-primary/50 bg-primary/10")}
                onClick={handleFavoriteToggle}
              >
                <Heart className={cn("w-5 h-5", drama.isFavorite && "fill-current")} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-4 mt-8 max-w-4xl mx-auto">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-white mb-2">Synopsis</h2>
          <p className="text-white/70 text-sm md:text-base leading-relaxed">
            {drama.synopsis}
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">Episodes</h2>
            <span className="text-sm text-muted-foreground">{drama.episodes.length} Available</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {drama.episodes.map((ep) => (
              <Link 
                key={ep.id} 
                href={`/watch/${drama.id}/${ep.episodeNumber}`}
                className="group relative aspect-video bg-secondary rounded-md overflow-hidden border border-border hover:border-primary/50 transition-colors"
              >
                <img 
                  src={ep.thumbnail} 
                  alt={ep.title} 
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity group-hover:scale-105 duration-500" 
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                
                <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-black/60 rounded text-[10px] font-bold text-white backdrop-blur-sm">
                  EP {ep.episodeNumber}
                </div>
                
                {ep.isLocked ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center mb-1">
                      <Lock className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-[10px] font-bold text-yellow-500 bg-black/60 px-1.5 py-0.5 rounded backdrop-blur-sm">{ep.unlockCost} 🪙</span>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-10 h-10 rounded-full bg-primary/80 backdrop-blur-sm flex items-center justify-center">
                      <Play className="w-5 h-5 text-white fill-current ml-1" />
                    </div>
                  </div>
                )}
                
                <div className="absolute bottom-0 left-0 w-full p-2 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-xs text-white font-medium truncate">{ep.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
