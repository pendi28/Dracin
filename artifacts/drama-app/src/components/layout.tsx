import { Link } from "wouter";
import { User, Film, Play, LayoutGrid, Heart } from "lucide-react";
import { useGetMe } from "@workspace/api-client-react";

export function Layout({ children }: { children: React.ReactNode }) {
  const { data: user } = useGetMe();

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground pb-20 md:pb-0">
      {/* Desktop Top Nav */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md hidden md:block">
        <div className="container flex h-16 items-center px-4">
          <Link href="/" className="flex items-center gap-2 mr-6">
            <Film className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl tracking-tight text-white">Drama<span className="text-primary">Short</span></span>
          </Link>
          
          <nav className="flex items-center gap-6 text-sm font-medium">
            <Link href="/" className="transition-colors hover:text-primary text-foreground/80">Home</Link>
            <Link href="/theater" className="transition-colors hover:text-primary text-foreground/80">Theater</Link>
            <Link href="/for-you" className="transition-colors hover:text-primary text-foreground/80">For You</Link>
            <Link href="/library" className="transition-colors hover:text-primary text-foreground/80">Library</Link>
          </nav>

          <div className="ml-auto flex items-center gap-4">
            {user && (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-secondary rounded-full border border-border">
                <span className="text-yellow-500 font-bold">🪙 {user.coins}</span>
              </div>
            )}
            <Link href="/profile" className="flex items-center gap-2 transition-colors hover:text-primary">
              <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center border border-border overflow-hidden">
                {user?.avatar ? (
                  <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <User className="h-4 w-4" />
                )}
              </div>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full relative">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 w-full border-t border-border/40 bg-background/90 backdrop-blur-md z-50 pb-safe">
        <div className="flex items-center justify-around h-16">
          <Link href="/" className="flex flex-col items-center justify-center w-full h-full text-muted-foreground hover:text-primary">
            <Film className="h-5 w-5 mb-1" />
            <span className="text-[10px]">Home</span>
          </Link>
          <Link href="/theater" className="flex flex-col items-center justify-center w-full h-full text-muted-foreground hover:text-primary">
            <LayoutGrid className="h-5 w-5 mb-1" />
            <span className="text-[10px]">Theater</span>
          </Link>
          <Link href="/for-you" className="flex flex-col items-center justify-center w-full h-full text-muted-foreground hover:text-primary">
            <Play className="h-5 w-5 mb-1" />
            <span className="text-[10px]">For You</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center justify-center w-full h-full text-muted-foreground hover:text-primary">
            <User className="h-5 w-5 mb-1" />
            <span className="text-[10px]">Profile</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
