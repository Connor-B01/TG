import { TrendingUp, TrendingDown, Minus, Info, Volume2, Activity, AlertTriangle, Scale, Waves } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import type { Subscore } from "@/data/mock";

const iconMap = {
  'trending-up': TrendingUp,
  'volume-2': Volume2,
  'activity': Activity,
  'alert-triangle': AlertTriangle,
  'balance-scale': Scale,
  'waves': Waves,
};

interface SubscoreCardProps {
  subscore: Subscore;
  className?: string;
}

export function SubscoreCard({ subscore, className }: SubscoreCardProps) {
  const IconComponent = iconMap[subscore.icon as keyof typeof iconMap] || TrendingUp;
  
  const getTrendIcon = () => {
    switch (subscore.trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-success" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-destructive" />;
      default:
        return <Minus className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getTrendColor = () => {
    switch (subscore.trend) {
      case 'up':
        return 'text-success';
      case 'down':
        return 'text-destructive';
      default:
        return 'text-muted-foreground';
    }
  };

  const getBackgroundColor = () => {
    const colorMap = {
      primary: 'bg-primary/10',
      success: 'bg-success/10',
      warning: 'bg-warning/10',
      destructive: 'bg-destructive/10'
    };
    return colorMap[subscore.color];
  };

  const getIconColor = () => {
    const colorMap = {
      primary: 'text-primary',
      success: 'text-success',
      warning: 'text-warning',
      destructive: 'text-destructive'
    };
    return colorMap[subscore.color];
  };

  return (
    <Card 
      className={cn(
        "p-6 hover:border-primary/20 transition-colors cursor-pointer vinyl-lift",
        className
      )}
      data-testid={`card-subscore-${subscore.id}`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className={cn("w-8 h-8 rounded-full flex items-center justify-center", getBackgroundColor())}>
          <IconComponent className={cn("w-4 h-4", getIconColor())} />
        </div>
        <Tooltip>
          <TooltipTrigger asChild>
            <button data-testid={`button-info-${subscore.id}`}>
              <Info className="w-4 h-4 text-muted-foreground cursor-help" />
            </button>
          </TooltipTrigger>
          <TooltipContent>
            <p>{subscore.description}</p>
          </TooltipContent>
        </Tooltip>
      </div>
      
      <h3 className="text-sm font-medium text-muted-foreground mb-1">
        {subscore.name}
      </h3>
      
      <div className="flex items-center justify-between">
        <span 
          className="text-xl font-poppins font-bold"
          data-testid={`text-value-${subscore.id}`}
        >
          {subscore.value}{subscore.unit}
        </span>
        <div className={cn("flex items-center text-xs font-medium", getTrendColor())}>
          {getTrendIcon()}
          <span className="ml-1" data-testid={`text-trend-${subscore.id}`}>
            {subscore.trendValue}
          </span>
        </div>
      </div>
    </Card>
  );
}
