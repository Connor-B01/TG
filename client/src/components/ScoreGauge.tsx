import { cn } from "@/lib/utils";

interface ScoreGaugeProps {
  score: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

export function ScoreGauge({ score, className, size = 'lg', animated = true }: ScoreGaugeProps) {
  const circumference = 2 * Math.PI * 80;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  
  const sizeClasses = {
    sm: 'w-32 h-32',
    md: 'w-48 h-48',
    lg: 'w-64 h-64'
  };

  const textSizeClasses = {
    sm: 'text-2xl',
    md: 'text-3xl',
    lg: 'text-5xl'
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-success';
    if (score >= 70) return 'text-warning';
    return 'text-destructive';
  };

  return (
    <div className={cn("relative inline-block vinyl-lift", sizeClasses[size], className)}>
      <svg 
        className="transform -rotate-90 w-full h-full groove-glow" 
        viewBox="0 0 200 200"
        data-testid="score-gauge"
      >
        {/* Background circle */}
        <circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="20"
        />
        
        {/* Score arc */}
        <circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          stroke="url(#scoreGradient)"
          strokeWidth="20"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className={animated ? "transition-all duration-1000" : ""}
        />
        
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: "hsl(var(--destructive))" }} />
            <stop offset="50%" style={{ stopColor: "hsl(var(--warning))" }} />
            <stop offset="100%" style={{ stopColor: "hsl(var(--success))" }} />
          </linearGradient>
        </defs>
      </svg>
      
      <div className="absolute inset-0 flex items-center justify-center flex-col">
        <span 
          className={cn(
            "font-poppins font-bold", 
            textSizeClasses[size],
            getScoreColor(score),
            animated && "pulse-score"
          )}
          data-testid="text-score-value"
        >
          {score}
        </span>
        <span className="text-sm text-muted-foreground">TrueGroove Score</span>
      </div>
    </div>
  );
}
