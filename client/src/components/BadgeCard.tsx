import { Lock, Award, VolumeOff, CalendarCheck, Disc3, Zap, Headphones, Crown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Badge as BadgeType } from "@/data/mock";

const iconMap = {
  'award': Award,
  'volume-off': VolumeOff,
  'calendar-check': CalendarCheck,
  'disc-3': Disc3,
  'zap': Zap,
  'headphones': Headphones,
  'crown': Crown,
};

interface BadgeCardProps {
  badge: BadgeType;
  className?: string;
}

export function BadgeCard({ badge, className }: BadgeCardProps) {
  const IconComponent = iconMap[badge.icon as keyof typeof iconMap] || Award;
  
  const getColorClasses = () => {
    if (!badge.unlocked) {
      return {
        card: 'bg-card border-border opacity-60',
        icon: 'bg-muted text-muted-foreground',
        badge: 'bg-muted text-muted-foreground'
      };
    }

    const colorMap = {
      success: {
        card: 'bg-gradient-to-br from-success/10 to-primary/10 border-success/20',
        icon: 'bg-gradient-to-br from-success to-primary text-white',
        badge: 'bg-success text-white'
      },
      accent: {
        card: 'bg-gradient-to-br from-accent/10 to-primary/10 border-accent/20',
        icon: 'bg-gradient-to-br from-accent to-warning text-white',
        badge: 'bg-accent text-accent-foreground'
      },
      primary: {
        card: 'bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20',
        icon: 'bg-gradient-to-br from-primary to-accent text-white',
        badge: 'bg-primary text-primary-foreground'
      },
      warning: {
        card: 'bg-gradient-to-br from-warning/10 to-primary/10 border-warning/20',
        icon: 'bg-gradient-to-br from-warning to-primary text-white',
        badge: 'bg-warning text-accent-foreground'
      },
      destructive: {
        card: 'bg-gradient-to-br from-destructive/10 to-warning/10 border-destructive/20',
        icon: 'bg-gradient-to-br from-destructive to-warning text-white',
        badge: 'bg-destructive text-destructive-foreground'
      }
    };
    
    return colorMap[badge.color];
  };

  const colors = getColorClasses();

  return (
    <Card 
      className={cn(
        "rounded-2xl border-2 p-6 text-center relative overflow-hidden transition-all hover:shadow-lg vinyl-lift",
        colors.card,
        className
      )}
      data-testid={`card-badge-${badge.id}`}
    >
      {!badge.unlocked && (
        <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
          <Lock className="w-8 h-8 text-muted-foreground" data-testid="icon-badge-locked" />
        </div>
      )}
      
      <div className={cn("w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center", colors.icon)}>
        <IconComponent className="w-8 h-8" />
      </div>
      
      <h3 className="font-poppins font-semibold mb-2" data-testid={`text-badge-name-${badge.id}`}>
        {badge.name}
      </h3>
      
      <p className="text-sm text-muted-foreground mb-3" data-testid={`text-badge-description-${badge.id}`}>
        {badge.description}
      </p>
      
      <Badge 
        className={cn("text-xs font-medium", colors.badge)}
        data-testid={`badge-status-${badge.id}`}
      >
        {badge.unlocked ? (
          "Unlocked"
        ) : badge.progress !== undefined && badge.total !== undefined ? (
          `${badge.progress} / ${badge.total}`
        ) : (
          "Locked"
        )}
      </Badge>
    </Card>
  );
}
