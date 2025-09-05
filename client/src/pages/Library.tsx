import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlbumArt } from "@/components/AlbumArt";
import { Link } from "wouter";
import { 
  Disc,
  Trash2,
  Star,
  PlayCircle,
  Plus,
  BarChart3,
  Heart,
  Archive
} from "lucide-react";
import { mockCollection, mockWishlist } from "@/data/mock";

export default function Library() {
  const [activeTab, setActiveTab] = useState('collection');

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'warning';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-poppins font-bold mb-4 flex items-center gap-3">
          <Archive className="w-8 h-8 text-primary" />
          Music Library
        </h1>
        <p className="text-muted-foreground text-lg">
          Manage your vinyl collection and track records you want to analyze
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-8">
          <TabsTrigger value="collection" className="flex items-center gap-2" data-testid="tab-collection">
            <Disc className="w-4 h-4" />
            Collection ({mockCollection.length})
          </TabsTrigger>
          <TabsTrigger value="wishlist" className="flex items-center gap-2" data-testid="tab-wishlist">
            <Heart className="w-4 h-4" />
            Wishlist ({mockWishlist.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="collection">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-poppins font-semibold">Your Collection</h2>
              <Button className="rounded-xl" data-testid="button-add-record">
                <Plus className="w-4 h-4 mr-2" />
                Add Record
              </Button>
            </div>

            <div className="grid gap-4">
              {mockCollection.map((record) => (
                <Card key={record.id} className="rounded-2xl vinyl-lift" data-testid={`card-collection-${record.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 vinyl-hover group">
                        <AlbumArt 
                          artwork={record.artwork} 
                          albumName={`${record.albumTitle} by ${record.artist}`}
                          size="lg"
                        />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="font-poppins font-semibold text-lg mb-1">
                          {record.albumTitle}
                        </h3>
                        <p className="text-muted-foreground mb-2">{record.artist}</p>
                        <p className="text-sm text-muted-foreground mb-3">{record.pressing}</p>
                        
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <BarChart3 className="w-4 h-4 text-primary" />
                            <span className="font-mono text-lg font-bold score-glow">
                              {record.score}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <PlayCircle className="w-4 h-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">
                              {record.plays} plays
                            </span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            Added {new Date(record.addedAt).toLocaleDateString()}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <Link href={`/record/${record.id}`}>
                          <Button variant="outline" size="sm" className="rounded-xl" data-testid={`button-view-${record.id}`}>
                            View Details
                          </Button>
                        </Link>
                        <Button variant="ghost" size="sm" className="rounded-xl text-destructive hover:text-destructive" data-testid={`button-remove-${record.id}`}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="wishlist">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-poppins font-semibold">Your Wishlist</h2>
              <Button className="rounded-xl" data-testid="button-add-wishlist">
                <Plus className="w-4 h-4 mr-2" />
                Add to Wishlist
              </Button>
            </div>

            <div className="grid gap-4">
              {mockWishlist.map((record) => (
                <Card key={record.id} className="rounded-2xl vinyl-lift" data-testid={`card-wishlist-${record.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 vinyl-hover group">
                        <AlbumArt 
                          artwork={record.artwork} 
                          albumName={`${record.albumTitle} by ${record.artist}`}
                          size="lg"
                        />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="font-poppins font-semibold text-lg mb-1">
                          {record.albumTitle}
                        </h3>
                        <p className="text-muted-foreground mb-2">{record.artist}</p>
                        <p className="text-sm text-muted-foreground mb-3">{record.pressing}</p>
                        
                        <div className="flex items-center gap-4">
                          <Badge 
                            variant={getPriorityColor(record.priority) as any} 
                            className="flex items-center gap-1"
                          >
                            <Star className="w-3 h-3" />
                            {record.priority} priority
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            Added {new Date(record.addedAt).toLocaleDateString()}
                          </Badge>
                        </div>
                        
                        {record.notes && (
                          <p className="text-sm text-muted-foreground mt-2 italic">
                            "{record.notes}"
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col gap-2">
                        <Button className="rounded-xl" size="sm" data-testid={`button-add-collection-${record.id}`}>
                          <Plus className="w-4 h-4 mr-2" />
                          Add to Collection
                        </Button>
                        <Button variant="ghost" size="sm" className="rounded-xl text-destructive hover:text-destructive" data-testid={`button-remove-wishlist-${record.id}`}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}