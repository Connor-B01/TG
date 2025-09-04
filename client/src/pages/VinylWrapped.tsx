import { Download, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockVinylWrapped } from "@/data/mock";

export default function VinylWrapped() {
  const handleExport = () => {
    // Mock export functionality
    console.log("Exporting Vinyl Wrapped summary...");
  };

  const shareOptions = [
    { name: 'Twitter', icon: 'twitter' },
    { name: 'Instagram', icon: 'instagram' },
    { name: 'Facebook', icon: 'facebook' },
    { name: 'Copy Link', icon: 'link' }
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl lg:text-4xl font-poppins font-bold mb-4">Vinyl Wrapped 2024</h1>
          <p className="text-muted-foreground">Your year in vinyl, analyzed and visualized</p>
        </div>

        {/* Shareable Card */}
        <Card className="bg-gradient-to-br from-card to-primary/5 rounded-2xl border border-border p-8 mb-8">
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div className="text-center">
              <div className="text-4xl font-poppins font-bold text-primary mb-2" data-testid="text-total-spins">
                {mockVinylWrapped.totalSpins.toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Total Spins</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-poppins font-bold text-accent mb-2" data-testid="text-top-artist">
                {mockVinylWrapped.topArtist}
              </div>
              <div className="text-sm text-muted-foreground">Top Artist</div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div className="text-center">
              <div className="text-4xl font-poppins font-bold text-success mb-2" data-testid="text-highest-score">
                {mockVinylWrapped.highestScore}
              </div>
              <div className="text-sm text-muted-foreground">Highest Score</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-poppins font-bold text-warning mb-2" data-testid="text-badges-earned">
                {mockVinylWrapped.badgesEarned}
              </div>
              <div className="text-sm text-muted-foreground">Badges Earned</div>
            </div>
          </div>

          {/* Improvement Trend */}
          <div className="text-center mb-8">
            <h3 className="text-lg font-poppins font-semibold mb-4">Your Listening Quality Improved</h3>
            <div className="flex items-center justify-center space-x-2">
              <span className="text-2xl font-poppins font-bold text-success" data-testid="text-improvement">
                +{mockVinylWrapped.improvementPercent}%
              </span>
              <TrendingUp className="w-6 h-6 text-success" />
            </div>
            <p className="text-sm text-muted-foreground mt-2">compared to last year</p>
          </div>
          
          <div className="text-center">
            <Button 
              onClick={handleExport}
              className="bg-gradient-to-r from-accent to-warning text-accent-foreground px-8 py-4 rounded-2xl font-poppins font-semibold hover:shadow-lg transition-all duration-300"
              data-testid="button-export-summary"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Summary
            </Button>
          </div>
        </Card>

        {/* Share Options */}
        <Card className="rounded-2xl border border-border p-6">
          <h3 className="text-lg font-poppins font-semibold mb-4">Share Your Wrapped</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {shareOptions.map((option) => (
              <Button
                key={option.name}
                variant="outline"
                className="p-3 h-auto flex-col space-y-2 rounded-xl hover:bg-muted/80 transition-colors"
                data-testid={`button-share-${option.name.toLowerCase().replace(' ', '-')}`}
              >
                <div className="w-6 h-6" />
                <span className="text-xs">{option.name}</span>
              </Button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
