import { useEffect } from "react";
import { Link } from "wouter";
import { ScoreGauge } from "@/components/ScoreGauge";
import { SubscoreCard } from "@/components/SubscoreCard";
import { AlbumArt } from "@/components/AlbumArt";
import { RecordRow } from "@/components/RecordRow";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  mockCurrentScore,
  mockCurrentRecord,
  mockSubscores,
  mockRecentSpins,
  mockDeviceConnected
} from "@/data/mock";

export default function Dashboard() {
  const { toast } = useToast();

  useEffect(() => {
    // Simulate device connection notification
    if (mockDeviceConnected) {
      toast({
        title: "Device Connected",
        description: "TrueGroove is ready to analyze your vinyl",
      });
    }

    // Simulate periodic notifications
    const interval = setInterval(() => {
      const shouldNotify = Math.random() > 0.8;
      if (shouldNotify) {
        toast({
          title: "New Spin Analyzed",
          description: "Latest track has been scored and saved",
        });
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [toast]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-poppins font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Track your vinyl's fidelity and listening progress</p>
        </div>
        
        <div className="flex items-center space-x-3 bg-card rounded-2xl px-4 py-3 border border-border mt-4 sm:mt-0">
          <div className="w-3 h-3 rounded-full bg-success animate-pulse" data-testid="status-device-indicator" />
          <span className="text-sm font-medium" data-testid="text-device-status">
            Device Connected
          </span>
        </div>
      </div>

      {/* Score Gauge Section */}
      <div className="text-center mb-12">
        <div className="mb-4">
          <ScoreGauge score={mockCurrentScore} />
        </div>
        <div className="flex justify-center mb-4">
          <AlbumArt 
            artwork={mockCurrentRecord.artwork}
            albumName={mockCurrentRecord.title}
            size="lg"
            showVinylEffects={true}
          />
        </div>
        <h2 className="text-2xl font-poppins font-bold mt-4 mb-2 hover:text-primary transition-colors duration-300 cursor-default" data-testid="text-current-album">
          {mockCurrentRecord.title}
        </h2>
        <p className="text-muted-foreground" data-testid="text-current-artist">
          {mockCurrentRecord.artist} • {mockCurrentRecord.pressing}
        </p>
      </div>

      {/* Sub-scores Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-12">
        {mockSubscores.map((subscore) => (
          <SubscoreCard key={subscore.id} subscore={subscore} />
        ))}
      </div>

      {/* Recent Spins */}
      <Card className="rounded-2xl border border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-poppins font-semibold">Recent Spins</h2>
            <Button 
              variant="link" 
              className="text-primary hover:text-primary/80 p-0"
              data-testid="button-view-all-spins"
            >
              View All
            </Button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="text-left border-b border-border">
                <th className="px-6 py-5 text-sm font-semibold text-foreground font-poppins">Album</th>
                <th className="px-6 py-5 text-sm font-semibold text-foreground font-poppins hidden md:table-cell">Pressing</th>
                <th className="px-6 py-5 text-sm font-semibold text-foreground font-poppins hidden lg:table-cell">Date</th>
                <th className="px-6 py-5 text-sm font-semibold text-foreground font-poppins text-center">Score</th>
                <th className="px-6 py-5 text-sm font-semibold text-foreground font-poppins hidden sm:table-cell">Badge</th>
              </tr>
            </thead>
            <tbody>
              {mockRecentSpins.map((spin, index) => (
                <RecordRow 
                  key={spin.id} 
                  spin={spin} 
                  onClick={() => window.location.href = `/record/${spin.id}`}
                  className={index % 2 === 0 ? "bg-muted/20" : ""}
                />
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
