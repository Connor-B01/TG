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
          {/* Fallback vinyl record (hidden by default) */}
          <img 
            src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cdefs%3E%3CradialGradient id='vinyl' cx='50%25' cy='50%25'%3E%3Cstop offset='0%25' stop-color='%23000'/%3E%3Cstop offset='15%25' stop-color='%23111'/%3E%3Cstop offset='30%25' stop-color='%23000'/%3E%3Cstop offset='45%25' stop-color='%23111'/%3E%3Cstop offset='60%25' stop-color='%23000'/%3E%3Cstop offset='75%25' stop-color='%23111'/%3E%3Cstop offset='90%25' stop-color='%23000'/%3E%3Cstop offset='100%25' stop-color='%23111'/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx='100' cy='100' r='100' fill='url(%23vinyl)'/%3E%3Ccircle cx='100' cy='100' r='15' fill='%23000'/%3E%3Ccircle cx='100' cy='100' r='8' fill='%23333'/%3E%3C/svg%3E"
            alt={`${albumName} - Generic vinyl record`}
            className={cn(
              "absolute inset-0 w-full h-full object-cover hidden",
              showVinylEffects && "hover:spin-vinyl-fast transition-all duration-300"
            )}
          />
        </>
      ) : (
        /* No artwork - show vinyl record placeholder */
        <img 
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cdefs%3E%3CradialGradient id='vinyl' cx='50%25' cy='50%25'%3E%3Cstop offset='0%25' stop-color='%23000'/%3E%3Cstop offset='15%25' stop-color='%23111'/%3E%3Cstop offset='30%25' stop-color='%23000'/%3E%3Cstop offset='45%25' stop-color='%23111'/%3E%3Cstop offset='60%25' stop-color='%23000'/%3E%3Cstop offset='75%25' stop-color='%23111'/%3E%3Cstop offset='90%25' stop-color='%23000'/%3E%3Cstop offset='100%25' stop-color='%23111'/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx='100' cy='100' r='100' fill='url(%23vinyl)'/%3E%3Ccircle cx='100' cy='100' r='15' fill='%23000'/%3E%3Ccircle cx='100' cy='100' r='8' fill='%23333'/%3E%3C/svg%3E"
          alt={`${albumName} - Generic vinyl record`}
          className={cn(
            "w-full h-full object-cover",
            showVinylEffects && "spin-vinyl hover:spin-vinyl-fast transition-all duration-300"
          )}
        />
      )}
      
      {/* Center hole effect for vinyl records */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-background rounded-full border border-muted/40 z-20"></div>
    </div>
  );
}