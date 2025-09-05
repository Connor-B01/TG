import { useState } from "react";
import { useRoute } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlbumArt } from "@/components/AlbumArt";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  BarChart3,
  TrendingUp,
  TrendingDown,
  Minus,
  Plus,
  Star,
  ArrowLeft
} from "lucide-react";
import { Link } from "wouter";

// Mock comparison data
const mockComparisonData = {
  albumTitle: "Abbey Road",
  artist: "The Beatles",
  pressing1: {
    id: "1",
    name: "1969 Original UK",
    score: 74,
    wowFlutter: 0.15,
    snr: 65,
    frDeviation: 2.8,
    clicksPops: 4.2,
    stereoBalance: 0.3,
    thd: 1.1,
    plays: 12,
    addedDate: "2024-01-08"
  },
  pressing2: {
    id: "2", 
    name: "2019 Remaster",
    score: 87,
    wowFlutter: 0.09,
    snr: 72,
    frDeviation: 1.8,
    clicksPops: 1.5,
    stereoBalance: 0.1,
    thd: 0.6,
    plays: 23,
    addedDate: "2024-01-15"
  },
  artwork: "https://upload.wikimedia.org/wikipedia/en/4/42/Beatles_-_Abbey_Road.jpg"
};

const availablePressings = [
  { id: "1", name: "1969 Original UK" },
  { id: "2", name: "2019 Remaster" },
  { id: "3", name: "1987 CD Master" },
  { id: "4", name: "MFSL Half-Speed" },
  { id: "5", name: "2012 Stereo Remaster" }
];

const getComparisonIcon = (val1: number, val2: number, lowerIsBetter = false) => {
  const diff = lowerIsBetter ? val1 - val2 : val2 - val1;
  if (Math.abs(diff) < 0.01) return <Minus className="w-4 h-4 text-muted-foreground" />;
  return diff > 0 ? 
    <TrendingUp className="w-4 h-4 text-success" /> : 
    <TrendingDown className="w-4 h-4 text-destructive" />;
};

const getComparisonColor = (val1: number, val2: number, lowerIsBetter = false) => {
  const diff = lowerIsBetter ? val1 - val2 : val2 - val1;
  if (Math.abs(diff) < 0.01) return "text-muted-foreground";
  return diff > 0 ? "text-success" : "text-destructive";
};

export default function Comparison() {
  const [match, params] = useRoute("/compare/:album");
  const [selectedPressing1, setSelectedPressing1] = useState(mockComparisonData.pressing1.id);
  const [selectedPressing2, setSelectedPressing2] = useState(mockComparisonData.pressing2.id);
  
  if (!match) return null;

  const data = mockComparisonData;
  const { pressing1, pressing2 } = data;

  const metrics = [
    { 
      name: "Overall Score", 
      unit: "", 
      val1: pressing1.score, 
      val2: pressing2.score,
      lowerIsBetter: false
    },
    { 
      name: "Wow & Flutter", 
      unit: "%", 
      val1: pressing1.wowFlutter, 
      val2: pressing2.wowFlutter,
      lowerIsBetter: true
    },
    { 
      name: "SNR", 
      unit: "dB", 
      val1: pressing1.snr, 
      val2: pressing2.snr,
      lowerIsBetter: false
    },
    { 
      name: "FR Deviation", 
      unit: "dB", 
      val1: pressing1.frDeviation, 
      val2: pressing2.frDeviation,
      lowerIsBetter: true
    },
    { 
      name: "Clicks/Pops", 
      unit: "/min", 
      val1: pressing1.clicksPops, 
      val2: pressing2.clicksPops,
      lowerIsBetter: true
    },
    { 
      name: "Stereo Balance", 
      unit: "dB", 
      val1: pressing1.stereoBalance, 
      val2: pressing2.stereoBalance,
      lowerIsBetter: true
    },
    { 
      name: "THD", 
      unit: "%", 
      val1: pressing1.thd, 
      val2: pressing2.thd,
      lowerIsBetter: true
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <Link href="/library">
          <Button variant="outline" className="rounded-xl mb-4" data-testid="button-back">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Library
          </Button>
        </Link>
        
        <h1 className="text-4xl font-poppins font-bold mb-4 flex items-center gap-3">
          <BarChart3 className="w-8 h-8 text-primary" />
          Pressing Comparison
        </h1>
        <p className="text-muted-foreground text-lg">
          Compare different pressings of {data.albumTitle} by {data.artist}
        </p>
      </div>

      {/* Album Header */}
      <Card className="rounded-2xl mb-8">
        <CardContent className="p-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 vinyl-hover">
              <AlbumArt 
                artwork={data.artwork}
                albumName={`${data.albumTitle} by ${data.artist}`}
                size="xl"
              />
            </div>
            <div>
              <h2 className="text-2xl font-poppins font-semibold mb-2">{data.albumTitle}</h2>
              <p className="text-lg text-muted-foreground">{data.artist}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pressing Selection */}
      <Card className="rounded-2xl mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="w-5 h-5 text-primary" />
            Select Pressings to Compare
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">First Pressing</label>
              <Select value={selectedPressing1} onValueChange={setSelectedPressing1}>
                <SelectTrigger className="rounded-xl" data-testid="select-pressing1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {availablePressings.map(pressing => (
                    <SelectItem key={pressing.id} value={pressing.id}>
                      {pressing.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Second Pressing</label>
              <Select value={selectedPressing2} onValueChange={setSelectedPressing2}>
                <SelectTrigger className="rounded-xl" data-testid="select-pressing2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {availablePressings.map(pressing => (
                    <SelectItem key={pressing.id} value={pressing.id}>
                      {pressing.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Comparison Results */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* First Pressing */}
        <Card className="rounded-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-lg">{pressing1.name}</CardTitle>
            <div className="flex justify-center">
              <Badge variant="outline" className="text-xs">
                {pressing1.plays} plays
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {metrics.map((metric, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">{metric.name}</span>
                <span className="font-mono font-bold">
                  {metric.val1}{metric.unit}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Comparison Column */}
        <Card className="rounded-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-lg">Comparison</CardTitle>
            <p className="text-sm text-muted-foreground">Better values in green</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {metrics.map((metric, idx) => (
              <div key={idx} className="flex justify-center items-center">
                {getComparisonIcon(metric.val1, metric.val2, metric.lowerIsBetter)}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Second Pressing */}
        <Card className="rounded-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-lg">{pressing2.name}</CardTitle>
            <div className="flex justify-center">
              <Badge variant="outline" className="text-xs">
                {pressing2.plays} plays
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {metrics.map((metric, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">{metric.name}</span>
                <span className={`font-mono font-bold ${getComparisonColor(metric.val1, metric.val2, metric.lowerIsBetter)}`}>
                  {metric.val2}{metric.unit}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Summary */}
      <Card className="rounded-2xl mt-8">
        <CardHeader>
          <CardTitle>Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h4 className="font-poppins font-semibold">Winner: {pressing2.name}</h4>
              <p className="text-sm text-muted-foreground">
                The {pressing2.name} outperforms with better overall score, lower distortion, and improved frequency response.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-poppins font-semibold">Key Improvements</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• {((pressing2.score - pressing1.score) / pressing1.score * 100).toFixed(1)}% better overall score</li>
                <li>• {(pressing1.wowFlutter - pressing2.wowFlutter).toFixed(2)}% lower wow & flutter</li>
                <li>• {(pressing2.snr - pressing1.snr).toFixed(1)}dB better signal-to-noise ratio</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-center gap-4 mt-8">
        <Button className="rounded-xl" data-testid="button-save-comparison">
          <Plus className="w-4 h-4 mr-2" />
          Save Comparison
        </Button>
        <Button variant="outline" className="rounded-xl" data-testid="button-share-comparison">
          Share Results
        </Button>
      </div>
    </div>
  );
}