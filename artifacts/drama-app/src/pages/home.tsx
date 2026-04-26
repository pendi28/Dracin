import { useGetFeaturedDramas, useGetTrendingDramas, useGetContinueWatching, useListGenres, useListDramas } from "@workspace/api-client-react";
import { Link } from "wouter";
import { DramaCard } from "@/components/drama-card";
import { Play, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { data: featured } = useGetFeaturedDramas();
  const { data: trending } = useGetTrendingDramas();
  const { data: continueWatching } = useGetContinueWatching();
  const { data: genres } = useListGenres();

  const heroDrama = featured?.[0];

  return (
    <div className="flex flex-col gap-8 pb-12">
      {/* Hero Section */}
      {heroDrama && (
        <div className="relative w-full h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden">
          <img 
            src={heroDrama.bannerImage} 
            alt={heroDrama.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
          
          <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 flex flex-col items-start justify-end max-w-3xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2 py-1 bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider rounded border border-primary/50">
                Featured
              </span>
              <span className="text-sm font-medium text-white/80">{heroDrama.genre}</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
              {heroDrama.title}
            </h1>
            
            <p className="text-white/70 text-sm md:text-base line-clamp-2 md:line-clamp-3 mb-6 max-w-xl">
              {heroDrama.synopsis}
            </p>
            
            <div className="flex items-center gap-4">
              <Link href={`/drama/${heroDrama.id}`}>
                <Button size="lg" className="rounded-full font-bold px-8 bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Play className="w-5 h-5 mr-2 fill-current" />
                  Watch Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className="container px-4 space-y-12">
        {/* Continue Watching */}
        {continueWatching && continueWatching.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl md:text-2xl font-bold text-white">Continue Watching</h2>
            </div>
            <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 -mx-4 px-4 snap-x">
              {continueWatching.map((item) => (
                <Link key={item.drama.id} href={`/watch/${item.drama.id}/${item.episodeNumber}`} className="snap-start shrink-0 w-64 md:w-80 group relative rounded-md overflow-hidden bg-secondary">
                  <div className="aspect-video w-full relative">
                    <img src={item.drama.bannerImage} alt={item.drama.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-primary/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform scale-75 group-hover:scale-100">
                        <Play className="w-6 h-6 text-white fill-current ml-1" />
                      </div>
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="font-bold text-white text-sm line-clamp-1">{item.drama.title}</h3>
                    <p className="text-xs text-white/60">Ep {item.episodeNumber}</p>
                    <div className="w-full bg-secondary-foreground/10 h-1 mt-2 rounded-full overflow-hidden">
                      <div className="bg-primary h-full rounded-full" style={{ width: `${item.progressPercent}%` }} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Trending */}
        {trending && trending.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl md:text-2xl font-bold text-white">Top 10 Trending</h2>
            </div>
            <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 -mx-4 px-4 snap-x">
              {trending.map((drama) => (
                <div key={drama.id} className="snap-start shrink-0 w-[140px] md:w-[180px]">
                  <DramaCard drama={drama} showRank />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Categories/Genres */}
        {genres && genres.map((genre) => (
          <GenreRail key={genre.name} genre={genre.name} />
        ))}
      </div>
    </div>
  );
}

function GenreRail({ genre }: { genre: string }) {
  const { data: dramas } = useListDramas({ genre });
  
  if (!dramas || dramas.length === 0) return null;

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl md:text-2xl font-bold text-white">{genre}</h2>
        <Link href={`/theater?genre=${genre}`} className="text-sm font-medium text-primary hover:underline flex items-center">
          See All <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 -mx-4 px-4 snap-x">
        {dramas.map((drama) => (
          <div key={drama.id} className="snap-start shrink-0 w-[140px] md:w-[180px]">
            <DramaCard drama={drama} />
          </div>
        ))}
      </div>
    </section>
  );
}
