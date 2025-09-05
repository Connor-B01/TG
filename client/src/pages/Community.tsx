import { useState } from "react";
import { Crown, CheckCircle, Award } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BadgeCard } from "@/components/BadgeCard";
import { mockFriendsLeaderboard, mockGlobalLeaderboard, mockBadges } from "@/data/mock";

export default function Community() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl lg:text-4xl font-poppins font-bold mb-4">Community</h1>
        <p className="text-muted-foreground text-lg">
          Connect with fellow vinyl enthusiasts and compare your collection
        </p>
      </div>

      {/* Community Content */}
      <Card className="rounded-2xl border border-border overflow-hidden">
        <Tabs defaultValue="friends" className="w-full">
          <div className="border-b border-border">
            <TabsList className="grid w-full grid-cols-3 bg-transparent h-auto p-0">
              <TabsTrigger 
                value="friends" 
                className="px-6 py-4 font-medium rounded-none data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary"
                data-testid="tab-friends"
              >
                Friends
              </TabsTrigger>
              <TabsTrigger 
                value="global" 
                className="px-6 py-4 font-medium rounded-none data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary"
                data-testid="tab-global"
              >
                Global
              </TabsTrigger>
              <TabsTrigger 
                value="badges" 
                className="px-6 py-4 font-medium rounded-none data-[state=active]:bg-primary/10 data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary"
                data-testid="tab-badges"
              >
                Badges
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="friends" className="mt-0">
            <div className="p-6">
              <div className="space-y-4">
                {mockFriendsLeaderboard.map((friend, index) => (
                  <div 
                    key={friend.id} 
                    className="flex items-center space-x-4 p-4 bg-muted/20 rounded-xl hover:bg-muted/30 transition-all duration-300 vinyl-lift cursor-pointer"
                    data-testid={`row-friend-${friend.id}`}
                  >
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full font-poppins font-bold text-sm ${
                      index === 0 ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'
                    }`}>
                      {index + 1}
                    </div>
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <span className="text-white font-poppins font-bold">{friend.avatar}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium" data-testid={`text-friend-name-${friend.id}`}>
                        {friend.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        <span data-testid={`text-friend-plays-${friend.id}`}>{friend.totalPlays.toLocaleString()}</span> plays • 
                        Avg: <span data-testid={`text-friend-avg-${friend.id}`}>{friend.avgScore}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-poppins font-bold text-success" data-testid={`text-friend-best-${friend.id}`}>
                        {friend.bestScore}
                      </div>
                      <div className="text-xs text-muted-foreground" data-testid={`text-friend-record-${friend.id}`}>
                        {friend.bestRecord}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="global" className="mt-0">
            <div className="p-6">
              <div className="space-y-4">
                {mockGlobalLeaderboard.map((user, index) => (
                  <div 
                    key={user.id}
                    className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 vinyl-lift cursor-pointer ${
                      index === 0 
                        ? 'bg-gradient-to-r from-accent/10 to-primary/10 border border-accent/20 groove-glow' 
                        : 'bg-muted/20 hover:bg-muted/30'
                    }`}
                    data-testid={`row-global-${user.id}`}
                  >
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full font-poppins font-bold text-sm ${
                      index === 0 
                        ? 'bg-gradient-to-br from-accent to-warning text-accent-foreground' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {index === 0 ? <Crown className="w-4 h-4" /> : index + 1}
                    </div>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      index === 0 
                        ? 'bg-gradient-to-br from-accent to-warning' 
                        : 'bg-gradient-to-br from-primary to-success'
                    }`}>
                      {index === 0 ? (
                        <Crown className="w-6 h-6 text-white" />
                      ) : (
                        <span className="text-white font-poppins font-bold">{user.avatar}</span>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium flex items-center" data-testid={`text-global-name-${user.id}`}>
                        {user.name}
                        {user.verified && (
                          <CheckCircle className="w-4 h-4 text-primary ml-2" />
                        )}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        <span data-testid={`text-global-plays-${user.id}`}>{user.totalPlays.toLocaleString()}</span> plays • 
                        Avg: <span data-testid={`text-global-avg-${user.id}`}>{user.avgScore}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-poppins font-bold text-success" data-testid={`text-global-best-${user.id}`}>
                        {user.bestScore}
                      </div>
                      <div className="text-xs text-muted-foreground" data-testid={`text-global-record-${user.id}`}>
                        {user.bestRecord}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="badges" className="mt-0">
            <div className="p-6">
              {/* Badge Progress */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-poppins font-semibold flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" />
                    Badge Collection
                  </h2>
                  <span className="text-muted-foreground" data-testid="text-badge-progress">
                    {mockBadges.filter(badge => badge.unlocked).length} / {mockBadges.length} badges earned
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-primary to-success h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${(mockBadges.filter(badge => badge.unlocked).length / mockBadges.length) * 100}%` }}
                    data-testid="progress-badges"
                  />
                </div>
              </div>

              {/* Badge Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {mockBadges.map((badge) => (
                  <BadgeCard key={badge.id} badge={badge} />
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
