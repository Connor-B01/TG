import { Disc3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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
        "hover:bg-muted/20 transition-colors",
        onClick && "cursor-pointer",
        className
      )}
      onClick={onClick}
      data-testid={`row-record-${spin.id}`}
    >
      <td className="px-6 py-4">
        <div className="flex items-center space-x-3">
          <div className={cn(
            "w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br vinyl-lift cursor-pointer",
            getAlbumGradient(spin.score)
          )}>
            <Disc3 className="w-6 h-6 text-primary spin-vinyl" />
          </div>
          <div>
            <div className="font-medium" data-testid={`text-album-${spin.id}`}>
              {spin.album}
            </div>
            <div className="text-sm text-muted-foreground" data-testid={`text-artist-${spin.id}`}>
              {spin.artist}
            </div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-muted-foreground" data-testid={`text-pressing-${spin.id}`}>
        {spin.pressing}
      </td>
      <td className="px-6 py-4 text-sm text-muted-foreground" data-testid={`text-date-${spin.id}`}>
        {spin.date}
      </td>
      <td className="px-6 py-4">
        <span 
          className={cn("text-lg font-poppins font-semibold", getScoreColor(spin.score))}
          data-testid={`text-score-${spin.id}`}
        >
          {spin.score}
        </span>
      </td>
      <td className="px-6 py-4">
        <Badge 
          className={cn("text-xs font-medium", getBadgeColor(spin.badgeColor))}
          data-testid={`badge-${spin.id}`}
        >
          {spin.badge}
        </Badge>
      </td>
    </tr>
  );
}
