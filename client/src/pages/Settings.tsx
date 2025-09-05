import { Database, Palette, Crown, Edit } from "lucide-react";
import { SiDiscogs } from "react-icons/si";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "@/components/ThemeProvider";
import { mockUser } from "@/data/mock";

export default function Settings() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-poppins font-bold mb-8">Settings</h1>

        {/* Profile Section */}
        <Card className="rounded-2xl border border-border p-6 mb-6">
          <h2 className="text-xl font-poppins font-semibold mb-6">Profile</h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-white font-poppins font-bold text-lg">
                  {mockUser.avatar}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="font-medium" data-testid="text-user-name">{mockUser.name}</h3>
                <p className="text-sm text-muted-foreground" data-testid="text-user-email">{mockUser.email}</p>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                className="rounded-xl"
                data-testid="button-edit-profile"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
            </div>
          </div>
        </Card>

        {/* Subscription Section */}
        <Card className="rounded-2xl border border-border p-6 mb-6">
          <h2 className="text-xl font-poppins font-semibold mb-6">Subscription Plan</h2>
          <div className="flex items-center justify-between p-4 bg-muted/20 rounded-xl">
            <div>
              <h3 className="font-medium" data-testid="text-plan-name">
                TrueGroove {mockUser.plan === 'free' ? 'Free' : 'Plus'}
              </h3>
              <p className="text-sm text-muted-foreground">
                {mockUser.plan === 'free' ? 'Basic fidelity analysis' : 'Advanced analytics and features'}
              </p>
            </div>
            {mockUser.plan === 'free' && (
              <Button 
                className="bg-gradient-to-r from-accent to-warning text-accent-foreground px-6 py-2 rounded-xl font-medium hover:shadow-lg transition-all"
                data-testid="button-upgrade-plus"
              >
                <Crown className="w-4 h-4 mr-2" />
                Upgrade to Plus
              </Button>
            )}
          </div>
        </Card>

        {/* Integrations Section */}
        <Card className="rounded-2xl border border-border p-6 mb-6">
          <h2 className="text-xl font-poppins font-semibold mb-6">Integrations</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted/20 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Database className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">Discogs</h3>
                  <p className="text-sm text-muted-foreground">Auto-identify your records</p>
                </div>
              </div>
              <Button 
                variant="outline"
                size="sm"
                className="rounded-xl border-primary/20 hover:bg-primary/10 hover:border-primary/40 text-foreground transition-all duration-200"
                data-testid="button-link-discogs"
              >
                <SiDiscogs className="w-4 h-4 mr-2 text-primary" />
                Link Account
              </Button>
            </div>
          </div>
        </Card>

        {/* Theme Section */}
        <Card className="rounded-2xl border border-border p-6">
          <h2 className="text-xl font-poppins font-semibold mb-6">Appearance</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted/20 rounded-xl">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Palette className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium">Dark Mode</h3>
                  <p className="text-sm text-muted-foreground">
                    Easier on the eyes for long sessions
                  </p>
                </div>
              </div>
              <Switch 
                checked={theme === 'dark'} 
                onCheckedChange={toggleTheme}
                data-testid="switch-dark-mode"
              />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
