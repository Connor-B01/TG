import { Badge } from "@/components/ui/badge";
import { AlbumArt } from "@/components/AlbumArt";
import { cn } from "@/lib/utils";
import type { RecentSpin } from "@/data/mock";

interface RecordRowProps {
  spin: RecentSpin;
  onClick?: () => void;
  className?: string;
}

export function RecordRow({ spin, onClick, className }: RecordRowProps) {
  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-success';
    if (score >= 70) return 'text-warning';
    return 'text-destructive';
  };

  const getBadgeColor = (color: RecentSpin['badgeColor']) => {
    const colorMap = {
      success: 'bg-success/10 text-success',
      primary: 'bg-primary/10 text-primary',
      warning: 'bg-warning/10 text-warning',
      destructive: 'bg-destructive/10 text-destructive'
    };
    return colorMap[color];
  };

  const getAlbumGradient = (score: number) => {
    if (score >= 85) return 'from-primary/20 to-accent/20';
    if (score >= 70) return 'from-warning/20 to-primary/20';
    return 'from-destructive/20 to-warning/20';
  };

  return (
    <tr 
      className={cn(
        "hover:bg-muted/40 transition-all duration-200 border-b border-border/50",
        onClick && "cursor-pointer hover:shadow-sm",
        className
      )}
      onClick={onClick}
      data-testid={`row-record-${spin.id}`}
    >
      <td className="px-6 py-5">
        <div className="flex items-center space-x-4">
          <AlbumArt 
            artwork={spin.artwork}
            albumName={spin.album}
            size="sm"
            showVinylEffects={true}
          />
          <div className="min-w-0 flex-1">
            <div className="font-semibold text-foreground text-base truncate" data-testid={`text-album-${spin.id}`}>
              {spin.album}
            </div>
            <div className="text-sm text-muted-foreground truncate" data-testid={`text-artist-${spin.id}`}>
              {spin.artist}
            </div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-muted-foreground hidden md:table-cell" data-testid={`text-pressing-${spin.id}`}>
        {spin.pressing}
      </td>
      <td className="px-6 py-4 text-sm text-muted-foreground hidden lg:table-cell" data-testid={`text-date-${spin.id}`}>
        {spin.date}
      </td>
      <td className="px-6 py-4 text-center">
        <span 
          className={cn("text-xl font-poppins font-bold px-3 py-1 rounded-full inline-block min-w-[3rem]", getScoreColor(spin.score))}
          data-testid={`text-score-${spin.id}`}
        >
          {spin.score}
        </span>
      </td>
      <td className="px-6 py-4 hidden sm:table-cell">
        <Badge 
          className={cn("text-xs font-medium px-3 py-1", getBadgeColor(spin.badgeColor))}
          data-testid={`badge-${spin.id}`}
        >
          {spin.badge}
        </Badge>
      </td>
    </tr>
  );
}
