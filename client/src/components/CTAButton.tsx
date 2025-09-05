import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CTAButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  href?: string;
  testId?: string;
}

export function CTAButton({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className, 
  onClick, 
  href,
  testId
}: CTAButtonProps) {
  const sizeClasses = {
    sm: 'px-6 py-3 text-sm',
    md: 'px-8 py-4 text-lg',
    lg: 'px-10 py-5 text-xl'
  };

  const variantClasses = {
    primary: 'bg-gradient-to-r from-primary to-primary/80 text-primary-foreground hover:shadow-lg hover:shadow-primary/25 transform hover:scale-105',
    secondary: 'border border-border bg-card text-card-foreground hover:bg-muted'
  };

  const baseClasses = cn(
    "rounded-2xl font-poppins font-semibold transition-all duration-300 button-press",
    sizeClasses[size],
    variantClasses[variant],
    className
  );

  if (href) {
    return (
      <a 
        href={href} 
        className={baseClasses}
        data-testid={testId}
      >
        {children}
      </a>
    );
  }

  return (
    <Button 
      className={baseClasses}
      onClick={onClick}
      data-testid={testId}
    >
      {children}
    </Button>
  );
}
