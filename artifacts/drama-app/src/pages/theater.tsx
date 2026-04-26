import { useState } from "react";
import { useListDramas, useListGenres } from "@workspace/api-client-react";
import { DramaCard } from "@/components/drama-card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Theater() {
  const [search, setSearch] = useState("");
  const [activeGenre, setActiveGenre] = useState<string>("All");

  const { data: genres } = useListGenres();
  const { data: dramas } = useListDramas({ 
    q: search || undefined,
    genre: activeGenre !== "All" ? activeGenre : undefined
  });

  return (
    <div className="container px-4 py-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-black text-white">Theater</h1>
        
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dramas..." 
            className="pl-9 bg-secondary/50 border-border/50 focus-visible:ring-primary"
          />
        </div>
      </div>

      <div className="mb-8 overflow-x-auto hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
        <Tabs value={activeGenre} onValueChange={setActiveGenre} className="w-full">
          <TabsList className="bg-secondary/30 w-max h-auto p-1 flex items-center justify-start">
            <TabsTrigger value="All" className="rounded-full px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              All
            </TabsTrigger>
            {genres?.map((genre) => (
              <TabsTrigger 
                key={genre.name} 
                value={genre.name}
                className="rounded-full px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {genre.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {dramas && dramas.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {dramas.map((drama) => (
            <DramaCard key={drama.id} drama={drama} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
            <Search className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No dramas found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
