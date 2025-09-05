import { Check, Loader2, Wifi } from "lucide-react";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Connect() {
  const steps = [
    {
      id: 1,
      title: "Wi-Fi Pairing Complete",
      description: "TrueGroove device connected to your network",
      status: "completed",
      detail: 'Connected to "Home_WiFi"'
    },
    {
      id: 2,
      title: "Testing Signal Quality",
      description: "Verifying audio input and calibrating sensors",
      status: "in-progress",
      detail: "Testing audio input..."
    },
    {
      id: 3,
      title: "Ready to Analyze",
      description: "Start listening to see fidelity scores",
      status: "pending",
      detail: null
    }
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl lg:text-4xl font-poppins font-bold mb-4">Connect Your TrueGroove</h1>
          <p className="text-muted-foreground">Follow these steps to pair your device</p>
        </div>

        {/* Connection Stepper */}
        <div className="space-y-6 mb-8">
          {steps.map((step) => (
            <Card 
              key={step.id}
              className={`rounded-2xl border p-6 ${
                step.status === 'completed' 
                  ? 'border-success/20 bg-success/5' 
                  : step.status === 'in-progress'
                  ? 'border-primary/20 bg-primary/5'
                  : 'border-border opacity-50'
              }`}
              data-testid={`card-step-${step.id}`}
            >
              <div className="flex items-start space-x-4">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold flex-shrink-0 ${
                  step.status === 'completed'
                    ? 'bg-success text-white'
                    : step.status === 'in-progress'
                    ? 'bg-primary text-white'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {step.status === 'completed' ? (
                    <Check className="w-4 h-4 score-bounce" />
                  ) : step.status === 'in-progress' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    step.id
                  )}
                </div>
                
                <div className="flex-1">
                  <h3 className={`font-poppins font-semibold mb-2 ${
                    step.status === 'completed'
                      ? 'text-success'
                      : step.status === 'in-progress'
                      ? 'text-primary'
                      : 'text-foreground'
                  }`} data-testid={`text-step-title-${step.id}`}>
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-3" data-testid={`text-step-description-${step.id}`}>
                    {step.description}
                  </p>
                  
                  {step.detail && (
                    <div className={`text-sm flex items-center ${
                      step.status === 'completed'
                        ? 'text-success'
                        : 'text-primary'
                    }`}>
                      {step.status === 'completed' ? (
                        <>
                          <div className="w-2 h-2 bg-success rounded-full mr-2" />
                          {step.detail}
                        </>
                      ) : (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          {step.detail}
                        </>
                      )}
                    </div>
                  )}

                  {step.status === 'in-progress' && (
                    <div className="w-full bg-muted rounded-full h-2 mt-3">
                      <div 
                        className="bg-gradient-to-r from-primary to-accent h-2 rounded-full animate-pulse"
                        style={{ width: '75%' }}
                        data-testid="progress-setup"
                      />
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Action Button */}
        <div className="text-center">
          <Link href="/dashboard">
            <Button 
              className="bg-primary text-primary-foreground px-8 py-4 rounded-2xl font-poppins font-semibold hover:bg-primary/90 transition-colors"
              data-testid="button-continue-dashboard"
            >
              Continue to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
