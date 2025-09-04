import { BadgeCard } from "@/components/BadgeCard";
import { Card } from "@/components/ui/card";
import { mockBadges } from "@/data/mock";

export default function Badges() {
  const unlockedBadges = mockBadges.filter(badge => badge.unlocked);
  const totalBadges = mockBadges.length;
  const progressPercentage = (unlockedBadges.length / totalBadges) * 100;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl lg:text-4xl font-poppins font-bold mb-4">Badge Collection</h1>
        <p className="text-muted-foreground text-lg">
          Unlock achievements as you explore the world of vinyl fidelity
        </p>
      </div>

      {/* Badge Progress */}
      <Card className="rounded-2xl border border-border p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-poppins font-semibold">Progress</h2>
          <span className="text-muted-foreground" data-testid="text-badge-progress">
            {unlockedBadges.length} / {totalBadges} badges earned
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-primary to-success h-3 rounded-full transition-all duration-1000"
            style={{ width: `${progressPercentage}%` }}
            data-testid="progress-badges"
          />
        </div>
      </Card>

      {/* Badge Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {mockBadges.map((badge) => (
          <BadgeCard key={badge.id} badge={badge} />
        ))}
      </div>
    </div>
  );
}
