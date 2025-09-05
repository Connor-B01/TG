import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import Landing from "@/pages/Landing";
import Dashboard from "@/pages/Dashboard";
import RecordDetail from "@/pages/RecordDetail";
import Community from "@/pages/Community";
import Library from "@/pages/Library";
import Comparison from "@/pages/Comparison";
import Badges from "@/pages/Badges";
import VinylWrapped from "@/pages/VinylWrapped";
import Connect from "@/pages/Connect";
import Settings from "@/pages/Settings";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        <Switch>
          <Route path="/" component={Landing} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/record/:id" component={RecordDetail} />
          <Route path="/community" component={Community} />
          <Route path="/library" component={Library} />
          <Route path="/compare/:album" component={Comparison} />
          <Route path="/badges" component={Badges} />
          <Route path="/wrapped" component={VinylWrapped} />
          <Route path="/connect" component={Connect} />
          <Route path="/settings" component={Settings} />
          <Route component={NotFound} />
        </Switch>
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark" storageKey="truegroove-ui-theme">
        <TooltipProvider>
          <Router />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
