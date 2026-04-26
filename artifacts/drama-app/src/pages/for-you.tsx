import { useGetRecommendedDramas } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ForYou() {
  const { data: recommendations } = useGetRecommendedDramas();

  return (
    <div className="h-[100dvh] w-full bg-black snap-y snap-mandatory overflow-y-auto hide-scrollbar">
      {recommendations?.map((drama) => (
        <div key={drama.id} className="relative w-full h-[100dvh] snap-start snap-always overflow-hidden">
          <img 
            src={drama.coverImage} 
            alt={drama.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          
          <div className="absolute bottom-0 left-0 w-full p-6 pb-24 md:pb-8 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2 py-0.5 bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider rounded border border-primary/50">
                Recommended
              </span>
            </div>
            
            <h2 className="text-3xl font-black text-white mb-2 leading-tight">
              {drama.title}
            </h2>
            
            <p className="text-white/80 text-sm line-clamp-3 mb-6 max-w-lg">
              {drama.synopsis}
            </p>
            
            <Link href={`/watch/${drama.id}/1`}>
              <Button size="lg" className="rounded-full font-bold px-8 bg-primary hover:bg-primary/90 text-primary-foreground">
                <Play className="w-5 h-5 mr-2 fill-current" />
                Play Episode 1
              </Button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
