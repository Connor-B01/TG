import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Sun, Moon, Disc3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "./ThemeProvider";
import { mockUser, mockDeviceConnected } from "@/data/mock";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();

  const navigation = [
    { name: 'Home', href: '/', current: location === '/' },
    { name: 'Dashboard', href: '/dashboard', current: location === '/dashboard' },
    { name: 'Community', href: '/community', current: location === '/community' },
    { name: 'Badges', href: '/badges', current: location === '/badges' },
    { name: 'Wrapped', href: '/wrapped', current: location === '/wrapped' },
    { name: 'Settings', href: '/settings', current: location === '/settings' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 -ml-4 sm:-ml-6 lg:-ml-8 group" data-testid="link-home">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Disc3 className="w-4 h-4 text-white group-hover:spin-vinyl-fast" />
            </div>
            <h1 className="text-xl font-poppins font-bold group-hover:text-primary transition-colors duration-300">TrueGroove</h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.slice(0, 4).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`transition-colors ${
                  item.current
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-primary'
                }`}
                data-testid={`link-${item.name.toLowerCase()}`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* User Profile & Theme Toggle */}
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              className="rounded-xl"
              data-testid="button-theme-toggle"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </Button>
            
            <Link
              href="/settings"
              className="hidden md:flex items-center space-x-2 bg-card rounded-2xl px-3 py-2 hover:bg-muted transition-colors"
              data-testid="link-profile"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-success flex items-center justify-center">
                <span className="text-xs font-poppins font-bold text-accent-foreground">
                  {mockUser.avatar}
                </span>
              </div>
              <span className="text-sm font-medium">{mockUser.name}</span>
              {mockDeviceConnected && (
                <div 
                  className="w-2 h-2 rounded-full bg-success animate-pulse" 
                  title="Device connected"
                  data-testid="status-device-connected"
                />
              )}
            </Link>

            {/* Mobile menu button */}
            <Button
              variant="outline"
              size="icon"
              className="md:hidden rounded-xl"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <div className="px-4 py-4 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`block px-3 py-2 rounded-xl transition-colors ${
                  item.current
                    ? 'text-foreground bg-muted'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid={`link-mobile-${item.name.toLowerCase()}`}
              >
                {item.name}
              </Link>
            ))}
            
            {/* Mobile profile */}
            <div className="border-t border-border pt-4 mt-4">
              <div className="flex items-center space-x-3 px-3 py-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-success flex items-center justify-center">
                  <span className="text-xs font-poppins font-bold text-accent-foreground">
                    {mockUser.avatar}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-medium">{mockUser.name}</div>
                  <div className="text-xs text-muted-foreground flex items-center">
                    {mockDeviceConnected && (
                      <>
                        <div className="w-2 h-2 rounded-full bg-success mr-2" />
                        Device connected
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
