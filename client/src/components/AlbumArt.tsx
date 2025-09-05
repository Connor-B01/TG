import { Disc3 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AlbumArtProps {
  artwork?: string;
  albumName: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showVinylEffects?: boolean;
}

const sizeClasses = {
  sm: 'w-12 h-12',
  md: 'w-16 h-16', 
  lg: 'w-24 h-24',
  xl: 'w-32 h-32'
};

export function AlbumArt({ 
  artwork, 
  albumName, 
  size = 'sm', 
  className,
  showVinylEffects = true
}: AlbumArtProps) {
  const vinylClasses = showVinylEffects ? 'vinyl-lift cursor-pointer' : '';
  
  return (
    <div className={cn(
      "relative rounded-full overflow-hidden flex-shrink-0 hover:animate-spin-vinyl-medium transition-all duration-300",
      sizeClasses[size],
      vinylClasses,
      className
    )}>
      {/* Vinyl record border effect */}
      <div className="absolute inset-0 rounded-full border-2 border-muted/30 z-10"></div>
      
      {artwork ? (
        <>
          {/* Album artwork */}
          <img 
            src={artwork}
            alt={`${albumName} album cover`}
            className="w-full h-full object-cover"
            onError={(e) => {
              // Fallback to disc icon if image fails to load
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              target.nextElementSibling?.classList.remove('hidden');
            }}
          />
          {/* Fallback disc icon (hidden by default) */}
          <div className={cn(
            "absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 hidden",
            showVinylEffects && "vinyl-grooves"
          )}>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <Disc3 className={cn(
                "text-primary",
                size === 'sm' && "w-6 h-6",
                size === 'md' && "w-8 h-8", 
                size === 'lg' && "w-12 h-12",
                size === 'xl' && "w-16 h-16",
                showVinylEffects && "hover:spin-vinyl-fast transition-all duration-300"
              )} />
            </div>
          </div>
        </>
      ) : (
        /* No artwork - show vinyl disc placeholder */
        <div className={cn(
          "absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20",
          showVinylEffects && "vinyl-grooves"
        )}>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <Disc3 className={cn(
              "text-primary",
              size === 'sm' && "w-6 h-6",
              size === 'md' && "w-8 h-8",
              size === 'lg' && "w-12 h-12", 
              size === 'xl' && "w-16 h-16",
              showVinylEffects && "spin-vinyl hover:spin-vinyl-fast transition-all duration-300"
            )} />
          </div>
        </div>
      )}
      
      {/* Center hole effect for vinyl records */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-background rounded-full border border-muted/40 z-20"></div>
    </div>
  );
}