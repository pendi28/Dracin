import { useGetFavorites, useGetContinueWatching } from "@workspace/api-client-react";
import { DramaCard } from "@/components/drama-card";
import { Link } from "wouter";
import { Play, Heart, History, Clock } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

export default function Library() {
  const { data: favorites } = useGetFavorites();
  const { data: continueWatching } = useGetContinueWatching();

  return (
    <div className="container px-4 py-8 max-w-6xl mx-auto">
      <h1 className="text-3xl md:text-4xl font-black text-white mb-8">My Library</h1>

      <Tabs defaultValue="history" className="w-full">
        <TabsList className="bg-secondary/50 p-1 mb-8">
          <TabsTrigger value="history" className="px-6 py-2 rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold flex items-center gap-2">
            <History className="w-4 h-4" /> History
          </TabsTrigger>
          <TabsTrigger value="favorites" className="px-6 py-2 rounded-md data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold flex items-center gap-2">
            <Heart className="w-4 h-4" /> Favorites
          </TabsTrigger>
        </TabsList>

        <TabsContent value="history" className="mt-0">
          {continueWatching && continueWatching.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {continueWatching.map((item) => (
                <div key={item.drama.id} className="bg-secondary rounded-lg overflow-hidden border border-border/50 group">
                  <Link href={`/watch/${item.drama.id}/${item.episodeNumber}`} className="block relative aspect-video w-full overflow-hidden">
                    <img 
                      src={item.drama.bannerImage} 
                      alt={item.drama.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-primary/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform scale-75 group-hover:scale-100">
                        <Play className="w-6 h-6 text-white fill-current ml-1" />
                      </div>
                    </div>
                  </Link>
                  <div className="p-4">
                    <h3 className="font-bold text-white text-lg mb-1 line-clamp-1">{item.drama.title}</h3>
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                      <span className="text-primary font-medium">Ep {item.episodeNumber}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(item.watchedAt).toLocaleDateString()}</span>
                    </div>
                    
                    <div className="w-full bg-secondary-foreground/10 h-1.5 rounded-full overflow-hidden mb-4">
                      <div className="bg-primary h-full rounded-full" style={{ width: `${item.progressPercent}%` }} />
                    </div>
                    
                    <Link href={`/watch/${item.drama.id}/${item.episodeNumber}`}>
                      <Button className="w-full bg-secondary-foreground/10 hover:bg-primary hover:text-primary-foreground text-white font-bold transition-colors">
                        Resume
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-6">
                <History className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">No watch history</h3>
              <p className="text-muted-foreground mb-6 max-w-md">You haven't watched any dramas yet. Start watching to see your history here.</p>
              <Link href="/">
                <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8">
                  Discover Dramas
                </Button>
              </Link>
            </div>
          )}
        </TabsContent>

        <TabsContent value="favorites" className="mt-0">
          {favorites && favorites.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {favorites.map((drama) => (
                <DramaCard key={drama.id} drama={drama} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mb-6">
                <Heart className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">No favorites yet</h3>
              <p className="text-muted-foreground mb-6 max-w-md">Keep track of the dramas you love by adding them to your favorites.</p>
              <Link href="/theater">
                <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8">
                  Browse Theater
                </Button>
              </Link>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
