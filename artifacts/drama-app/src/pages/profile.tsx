import { useGetMe } from "@workspace/api-client-react";
import { User, Settings, LogOut, CreditCard, ChevronRight, Heart, History, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Profile() {
  const { data: viewer } = useGetMe();

  if (!viewer) return null;

  return (
    <div className="container px-4 py-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-black text-white mb-8">Profile</h1>
      
      {/* Profile Card */}
      <div className="bg-secondary rounded-xl p-6 border border-border/50 mb-8 flex flex-col md:flex-row items-center gap-6">
        <div className="w-24 h-24 rounded-full bg-background flex items-center justify-center border-[3px] border-primary overflow-hidden shrink-0">
          {viewer.avatar ? (
            <img src={viewer.avatar} alt={viewer.name} className="w-full h-full object-cover" />
          ) : (
            <User className="w-12 h-12 text-muted-foreground" />
          )}
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-bold text-white mb-1">{viewer.name}</h2>
          <p className="text-muted-foreground mb-4">Premium Member</p>
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <div className="bg-background/50 px-4 py-2 rounded-lg border border-border/50 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1 font-bold">Coins</p>
              <p className="text-xl font-black text-yellow-500">{viewer.coins}</p>
            </div>
            <div className="bg-background/50 px-4 py-2 rounded-lg border border-border/50 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1 font-bold">Watched</p>
              <p className="text-xl font-black text-white">{viewer.watchedCount}</p>
            </div>
            <div className="bg-background/50 px-4 py-2 rounded-lg border border-border/50 text-center">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1 font-bold">Favorites</p>
              <p className="text-xl font-black text-primary">{viewer.favoriteCount}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="bg-secondary rounded-xl border border-border/50 overflow-hidden">
        <div className="p-4 border-b border-border/50 flex items-center justify-between hover:bg-background/50 cursor-pointer transition-colors">
          <div className="flex items-center gap-4 text-white font-medium">
            <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center">
              <CreditCard className="w-5 h-5" />
            </div>
            Top Up Coins
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </div>
        
        <Link href="/library" className="p-4 border-b border-border/50 flex items-center justify-between hover:bg-background/50 cursor-pointer transition-colors">
          <div className="flex items-center gap-4 text-white font-medium">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center">
              <History className="w-5 h-5" />
            </div>
            Watch History
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </Link>
        
        <Link href="/library" className="p-4 border-b border-border/50 flex items-center justify-between hover:bg-background/50 cursor-pointer transition-colors">
          <div className="flex items-center gap-4 text-white font-medium">
            <div className="w-10 h-10 rounded-full bg-pink-500/20 text-pink-500 flex items-center justify-center">
              <Heart className="w-5 h-5" />
            </div>
            My Favorites
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </Link>

        <div className="p-4 border-b border-border/50 flex items-center justify-between hover:bg-background/50 cursor-pointer transition-colors">
          <div className="flex items-center gap-4 text-white font-medium">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 text-purple-500 flex items-center justify-center">
              <Settings className="w-5 h-5" />
            </div>
            Settings
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </div>

        <div className="p-4 flex items-center justify-between hover:bg-red-500/10 cursor-pointer transition-colors">
          <div className="flex items-center gap-4 text-red-500 font-medium">
            <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
              <LogOut className="w-5 h-5" />
            </div>
            Log Out
          </div>
        </div>
      </div>
    </div>
  );
}
