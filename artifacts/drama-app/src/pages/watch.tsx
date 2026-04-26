import { useEffect, useRef, useState } from "react";
import { useParams, Link, useLocation } from "wouter";
import { useGetEpisode, useUnlockEpisode, useUpdateProgress, useGetMe } from "@workspace/api-client-react";
import { ChevronLeft, MessageCircle, Lock, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { QueryClient, useQueryClient } from "@tanstack/react-query";

export default function Watch() {
  const { id, episode } = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const dramaId = Number(id);
  const episodeNumber = Number(episode);

  const videoRef = useRef<HTMLVideoElement>(null);
  const [showUnlockDialog, setShowUnlockDialog] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const { data: viewer } = useGetMe();
  const { data: episodeData, isLoading } = useGetEpisode(dramaId, episodeNumber, {
    query: { enabled: !!dramaId && !!episodeNumber }
  });

  const unlockMutation = useUnlockEpisode();
  const updateProgress = useUpdateProgress();

  useEffect(() => {
    if (episodeData?.episode.isLocked) {
      setShowUnlockDialog(true);
    } else {
      setShowUnlockDialog(false);
    }
  }, [episodeData]);

  // Track progress
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !episodeData || episodeData.episode.isLocked) return;

    let lastUpdateTime = 0;
    const handleTimeUpdate = () => {
      const now = Date.now();
      if (now - lastUpdateTime > 10000) { // Every 10 seconds
        lastUpdateTime = now;
        const progressPercent = Math.floor((video.currentTime / video.duration) * 100);
        updateProgress.mutate({ data: { dramaId, episodeNumber, progressPercent } });
      }
    };

    video.addEventListener("timeupdate", handleTimeUpdate);
    return () => video.removeEventListener("timeupdate", handleTimeUpdate);
  }, [episodeData, dramaId, episodeNumber, updateProgress]);

  const handleUnlock = () => {
    if (!episodeData) return;
    unlockMutation.mutate(
      { episodeId: episodeData.episode.id },
      {
        onSuccess: (res) => {
          if (res.success) {
            toast({ title: "Unlocked successfully", description: "Enjoy the episode!" });
            queryClient.invalidateQueries({ queryKey: ["/api/dramas", String(dramaId)] });
            queryClient.invalidateQueries({ queryKey: ["/api/dramas", String(dramaId), "episodes", String(episodeNumber)] });
            setShowUnlockDialog(false);
          } else {
            toast({ title: "Unlock failed", description: res.message, variant: "destructive" });
          }
        },
      }
    );
  };

  if (isLoading) {
    return <div className="h-[100dvh] w-full bg-black flex items-center justify-center">Loading...</div>;
  }

  if (!episodeData) {
    return <div className="h-[100dvh] w-full bg-black flex items-center justify-center">Episode not found</div>;
  }

  return (
    <div className="h-[100dvh] w-full bg-black relative flex flex-col md:flex-row">
      {/* Mobile Back Button */}
      <Button 
        variant="ghost" 
        size="icon" 
        className="absolute top-4 left-4 z-50 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-sm md:hidden"
        onClick={() => window.history.back()}
      >
        <ChevronLeft className="w-6 h-6" />
      </Button>

      {/* Video Player */}
      <div className="relative flex-1 h-full flex items-center justify-center bg-black">
        {!episodeData.episode.isLocked ? (
          <video
            ref={videoRef}
            src={episodeData.episode.videoUrl}
            poster={episodeData.episode.thumbnail}
            className="w-full h-full max-h-[100dvh] object-cover md:object-contain"
            autoPlay
            muted
            controls
            playsInline
            preload="auto"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />
        ) : (
          <div className="w-full h-full max-h-[100dvh] relative">
            <img src={episodeData.episode.thumbnail} alt="" className="w-full h-full object-cover blur-sm brightness-50" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <Lock className="w-12 h-12 text-primary mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">Locked Episode</h2>
              <p className="text-white/70 mb-6">Unlock to continue watching {episodeData.drama.title}</p>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-full px-8" onClick={() => setShowUnlockDialog(true)}>
                Unlock for {episodeData.episode.unlockCost} 🪙
              </Button>
            </div>
          </div>
        )}

        {/* Overlay Info */}
        <div className="absolute bottom-0 left-0 w-full p-4 md:p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none flex flex-col justify-end">
          <p className="text-primary font-bold text-xs uppercase tracking-wider mb-1">{episodeData.drama.title}</p>
          <h2 className="text-white text-lg md:text-2xl font-bold mb-2">Ep {episodeData.episode.episodeNumber}: {episodeData.episode.title}</h2>
        </div>

        {/* Side Actions (Mobile) */}
        <div className="absolute right-4 bottom-24 flex flex-col gap-4 md:hidden">
          <div className="flex flex-col items-center gap-1">
            <div className="w-12 h-12 bg-black/40 backdrop-blur-md rounded-full border border-white/10 flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <span className="text-white text-xs font-medium text-shadow">12k</span>
          </div>
        </div>
      </div>

      {/* Desktop Sidebar / Playlist */}
      <div className="hidden md:flex w-[350px] bg-card border-l border-border flex-col h-[100dvh]">
        <div className="p-4 border-b border-border flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setLocation(`/drama/${dramaId}`)}>
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-white truncate">{episodeData.drama.title}</h3>
            <p className="text-xs text-muted-foreground">{episodeData.drama.episodes?.length || episodeData.drama.totalEpisodes} Episodes</p>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-2 space-y-2 hide-scrollbar">
          {/* Note: we'd ideally pass the full list of episodes, but for now we just have the detail. 
              The actual implementation would fetch the drama details to get the list, or we could just show prev/next buttons */}
           <div className="p-4 text-center text-muted-foreground text-sm">
             <p>Up Next</p>
             <div className="flex justify-between mt-4">
               {episodeData.prevEpisodeNumber && (
                 <Link href={`/watch/${dramaId}/${episodeData.prevEpisodeNumber}`}>
                   <Button variant="outline" size="sm">Previous Ep</Button>
                 </Link>
               )}
               {episodeData.nextEpisodeNumber && (
                 <Link href={`/watch/${dramaId}/${episodeData.nextEpisodeNumber}`}>
                   <Button variant="default" size="sm">Next Ep</Button>
                 </Link>
               )}
             </div>
           </div>
        </div>
      </div>

      <Dialog open={showUnlockDialog} onOpenChange={setShowUnlockDialog}>
        <DialogContent className="sm:max-w-md bg-card text-card-foreground border-border">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black">Unlock Episode</DialogTitle>
            <DialogDescription>
              This episode requires coins to watch.
            </DialogDescription>
          </DialogHeader>
          <div className="py-6 flex flex-col items-center">
            <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mb-4">
              <span className="text-4xl">🪙</span>
            </div>
            <p className="text-xl font-bold text-white mb-1">Cost: {episodeData.episode.unlockCost} Coins</p>
            <p className="text-muted-foreground text-sm">Your balance: {viewer?.coins || 0} Coins</p>
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setShowUnlockDialog(false)} className="w-full">
              Cancel
            </Button>
            <Button onClick={handleUnlock} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold">
              Unlock Now
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
