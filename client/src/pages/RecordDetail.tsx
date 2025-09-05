import { useState } from "react";
import { useRoute } from "wouter";
import { Disc3, Lightbulb, Info, CheckCircle, Share } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  mockCurrentRecord,
  mockFrequencyData,
  mockClicksData,
  mockWowFlutterData
} from "@/data/mock";

export default function RecordDetail() {
  const [match, params] = useRoute("/record/:id");
  const [shareModalOpen, setShareModalOpen] = useState(false);
  
  if (!match) return null;

  const record = mockCurrentRecord; // In a real app, would fetch by params.id

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Record Header */}
      <Card className="rounded-2xl border border-border p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:space-x-6">
          {/* Album art placeholder */}
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 md:mb-0 flex-shrink-0 vinyl-lift cursor-pointer vinyl-grooves">
            <Disc3 className="w-12 h-12 md:w-16 md:h-16 text-primary hover:spin-vinyl-fast transition-all duration-300" />
          </div>
          
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-poppins font-bold mb-2" data-testid="text-record-title">
              {record.title}
            </h1>
            <p className="text-lg text-muted-foreground mb-4" data-testid="text-record-artist">
              {record.artist} • {record.pressing}
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">Last Score:</span>
                <span className="text-2xl font-poppins font-bold text-success" data-testid="text-last-score">
                  {record.lastScore}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">Average:</span>
                <span className="text-lg font-medium" data-testid="text-avg-score">
                  {record.avgScore}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">Total Plays:</span>
                <span className="text-lg font-medium" data-testid="text-total-plays">
                  {record.plays}
                </span>
              </div>
            </div>
          </div>
          
          <Dialog open={shareModalOpen} onOpenChange={setShareModalOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground px-6 py-3 rounded-2xl font-poppins font-semibold hover:bg-primary/90 transition-colors" data-testid="button-share-score">
                <Share className="w-4 h-4 mr-2" />
                Share Score
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md" data-testid="modal-share-score">
              <DialogHeader>
                <DialogTitle>Share Your Score</DialogTitle>
              </DialogHeader>
              
              {/* Score Card Preview */}
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-6 mb-6 text-center border border-primary/20">
                <div className="text-3xl font-poppins font-bold text-primary mb-2">{record.lastScore}</div>
                <div className="font-medium mb-1">{record.title}</div>
                <div className="text-sm text-muted-foreground">{record.artist} • {record.pressing}</div>
                <div className="mt-4 text-xs text-muted-foreground">Analyzed by TrueGroove</div>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="rounded-xl" data-testid="button-save-png">
                  Save as PNG
                </Button>
                <Button variant="outline" className="rounded-xl" data-testid="button-copy-link">
                  Copy Link
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </Card>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Frequency Response Chart */}
        <Card className="rounded-2xl border border-border p-6">
          <h3 className="text-lg font-poppins font-semibold mb-4">Frequency Response Deviation</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockFrequencyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="frequency" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '12px'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="deviation" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Clicks/Pops Chart */}
        <Card className="rounded-2xl border border-border p-6">
          <h3 className="text-lg font-poppins font-semibold mb-4">Clicks & Pops Analysis</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockClicksData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="timeRange" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '12px'
                  }} 
                />
                <Bar dataKey="clicks" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pops" fill="hsl(var(--warning))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Analysis Tips */}
      <Card className="rounded-2xl border border-border p-6">
        <h3 className="text-lg font-poppins font-semibold mb-4 flex items-center">
          <Lightbulb className="w-5 h-5 text-accent mr-2" />
          Optimization Tips
        </h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3 p-3 bg-accent/10 rounded-xl" data-testid="tip-frequency-rolloff">
            <Info className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
            <p className="text-sm">
              Slight high-frequency roll-off detected. Consider cleaning your stylus for optimal performance.
            </p>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-success/10 rounded-xl" data-testid="tip-stereo-imaging">
            <CheckCircle className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
            <p className="text-sm">
              Excellent stereo imaging and minimal distortion. This pressing is in great condition!
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
