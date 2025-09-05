import { Zap, Smartphone, Award, Activity, Trophy, Database, Check } from "lucide-react";
import { Link } from "wouter";
import { Section } from "@/components/Section";
import { CTAButton } from "@/components/CTAButton";
import { Card } from "@/components/ui/card";

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="text-center max-w-4xl mx-auto relative z-10">
          {/* Animated vinyl record background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <div className="w-96 h-96 rounded-full border-4 border-muted spin-vinyl vinyl-grooves">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-primary/20 to-accent/20 vinyl-grooves">
                <div className="w-20 h-20 rounded-full bg-muted/50 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-poppins font-bold mb-6 bg-gradient-to-r from-primary via-accent to-success bg-clip-text text-transparent">
            TrueGroove
          </h1>
          <p className="text-xl sm:text-2xl lg:text-3xl font-poppins font-medium mb-4 text-muted-foreground">
            Every Spin Has a Score.
          </p>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            The first clip-on vinyl diagnostic device that scores record fidelity and gamifies your listening experience.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton 
              variant="primary" 
              size="lg"
              testId="button-get-app"
            >
              Get the App
            </CTAButton>
            <Link href="/dashboard">
              <CTAButton 
                variant="secondary" 
                size="lg"
                testId="button-see-how-it-works"
              >
                See How It Works
              </CTAButton>
            </Link>
          </div>
        </div>
      </Section>

      {/* How It Works Section */}
      <Section className="bg-card/50">
        <h2 className="text-3xl lg:text-4xl font-poppins font-bold text-center mb-16">
          How TrueGroove Works
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {/* Step 1: Stylus */}
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-poppins font-semibold mb-3">Attach Sensor</h3>
            <p className="text-muted-foreground">
              Clip TrueGroove to your turntable's tonearm for real-time audio analysis
            </p>
          </div>

          {/* Step 2: App */}
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-accent to-accent/60 flex items-center justify-center">
              <Smartphone className="w-8 h-8 text-accent-foreground" />
            </div>
            <h3 className="text-xl font-poppins font-semibold mb-3">Sync to App</h3>
            <p className="text-muted-foreground">
              Connect wirelessly and watch real-time fidelity metrics
            </p>
          </div>

          {/* Step 3: Score */}
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-success to-success/60 flex items-center justify-center">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-poppins font-semibold mb-3">Get Your Score</h3>
            <p className="text-muted-foreground">
              Receive detailed fidelity analysis and unlock achievement badges
            </p>
          </div>

          {/* Step 4: Connect */}
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-warning to-warning/60 flex items-center justify-center">
              <Database className="w-8 h-8 text-accent-foreground" />
            </div>
            <h3 className="text-xl font-poppins font-semibold mb-3">Share & Compare</h3>
            <p className="text-muted-foreground">
              Connect with the community and compare your collection quality
            </p>
          </div>
        </div>
      </Section>

      {/* Features Section */}
      <Section>
        <h2 className="text-3xl lg:text-4xl font-poppins font-bold text-center mb-16">
          Why Vinyl Lovers Choose TrueGroove
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1: Objective Analysis */}
          <Card className="rounded-2xl p-8 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 border border-border">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <Activity className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-poppins font-semibold mb-4">Objective Analysis</h3>
            <p className="text-muted-foreground mb-4">
              Scientific measurement of wow & flutter, signal-to-noise ratio, frequency response deviation, and stereo balance.
            </p>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex items-center">
                <Check className="w-4 h-4 text-success mr-2" />
                Real-time frequency analysis
              </li>
              <li className="flex items-center">
                <Check className="w-4 h-4 text-success mr-2" />
                Distortion measurement
              </li>
              <li className="flex items-center">
                <Check className="w-4 h-4 text-success mr-2" />
                Channel balance detection
              </li>
            </ul>
          </Card>

          {/* Feature 2: Gamification */}
          <Card className="rounded-2xl p-8 hover:shadow-xl hover:shadow-accent/10 transition-all duration-300 border border-border">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-6">
              <Trophy className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-xl font-poppins font-semibold mb-4">Level Up Your Listening</h3>
            <p className="text-muted-foreground mb-4">
              Earn badges, compete with friends, and track your collection's quality over time.
            </p>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex items-center">
                <Check className="w-4 h-4 text-success mr-2" />
                Achievement system
              </li>
              <li className="flex items-center">
                <Check className="w-4 h-4 text-success mr-2" />
                Global leaderboards
              </li>
              <li className="flex items-center">
                <Check className="w-4 h-4 text-success mr-2" />
                Progress tracking
              </li>
            </ul>
          </Card>

          {/* Feature 3: Collection Integration */}
          <Card className="rounded-2xl p-8 hover:shadow-xl hover:shadow-success/10 transition-all duration-300 border border-border">
            <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center mb-6">
              <Database className="w-6 h-6 text-success" />
            </div>
            <h3 className="text-xl font-poppins font-semibold mb-4">Discogs Integration</h3>
            <p className="text-muted-foreground mb-4">
              Automatically identify pressings and compare your copy's quality against the community average.
            </p>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex items-center">
                <Check className="w-4 h-4 text-success mr-2" />
                Auto-identification
              </li>
              <li className="flex items-center">
                <Check className="w-4 h-4 text-success mr-2" />
                Collection sync
              </li>
              <li className="flex items-center">
                <Check className="w-4 h-4 text-success mr-2" />
                Community comparisons
              </li>
            </ul>
          </Card>
        </div>
      </Section>
    </div>
  );
}
