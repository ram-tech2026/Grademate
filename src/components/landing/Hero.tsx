import { Download, Play, Sparkles, Code, BookOpen, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute top-40 right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-creativity/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Learning Platform</span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display leading-tight">
              <span className="block">Learn.</span>
              <span className="block gradient-text">Share.</span>
              <span className="block gradient-text-accent">Grow.</span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
              An educational social platform built for students — AI explanations, 
              run code, collaborate, and build your academic profile.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="btn-3d bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-primary-foreground px-8 py-6 text-lg rounded-2xl shadow-lg"
              >
                <Download className="w-5 h-5 mr-2" />
                Download App
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="btn-3d px-8 py-6 text-lg rounded-2xl border-2 hover:bg-accent/10"
              >
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">50K+</div>
                <div className="text-sm text-muted-foreground">Students</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">100K+</div>
                <div className="text-sm text-muted-foreground">Posts Shared</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-growth">4.9★</div>
                <div className="text-sm text-muted-foreground">Rating</div>
              </div>
            </div>
          </div>

          {/* Right - 3D Phone Mockup */}
          <div className="perspective-container flex justify-center lg:justify-end">
            <div className="relative">
              {/* Main Phone */}
              <div className="card-3d relative w-72 h-[580px] bg-gradient-to-br from-foreground to-foreground/90 rounded-[3rem] p-3 shadow-2xl">
                <div className="w-full h-full bg-background rounded-[2.5rem] overflow-hidden relative">
                  {/* Phone Screen Content */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5">
                    {/* Status Bar */}
                    <div className="flex justify-between items-center px-6 py-3 text-xs text-muted-foreground">
                      <span>9:41</span>
                      <div className="flex gap-1">
                        <div className="w-4 h-2 bg-muted-foreground/50 rounded-sm" />
                        <div className="w-4 h-2 bg-muted-foreground/30 rounded-sm" />
                      </div>
                    </div>
                    
                    {/* App Header */}
                    <div className="px-4 py-3 border-b border-border/50">
                      <h3 className="text-lg font-bold font-display gradient-text">Grademate</h3>
                    </div>

                    {/* Feed Preview */}
                    <div className="p-4 space-y-4">
                      {/* Post Card 1 */}
                      <div className="glass-card rounded-2xl p-4 space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent" />
                          <div>
                            <div className="text-sm font-semibold">Alex Chen</div>
                            <div className="text-xs text-muted-foreground">Data Structures</div>
                          </div>
                        </div>
                        <p className="text-sm">How does binary search work? 🤔</p>
                        <div className="flex gap-2">
                          <span className="px-3 py-1 bg-accent/20 text-accent text-xs rounded-full">AI Explain</span>
                          <span className="px-3 py-1 bg-growth/20 text-growth text-xs rounded-full">Run Code</span>
                        </div>
                      </div>

                      {/* Post Card 2 */}
                      <div className="glass-card rounded-2xl p-4 space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-creativity to-energy" />
                          <div>
                            <div className="text-sm font-semibold">Sara M.</div>
                            <div className="text-xs text-muted-foreground">Physics</div>
                          </div>
                        </div>
                        <div className="h-16 bg-gradient-to-r from-knowledge/20 to-energy/20 rounded-lg flex items-center justify-center text-xs text-muted-foreground">
                          📊 Shared a diagram
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Dynamic Island */}
                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-7 bg-foreground rounded-full" />
              </div>

              {/* Floating Feature Cards */}
              <div className="absolute -left-20 top-20 glass-card rounded-2xl p-4 animate-float shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-growth flex items-center justify-center">
                    <Code className="w-5 h-5 text-accent-foreground" />
                  </div>
                  <div className="text-sm font-medium">Run Code</div>
                </div>
              </div>

              <div className="absolute -right-16 top-40 glass-card rounded-2xl p-4 animate-float shadow-xl" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-creativity flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div className="text-sm font-medium">AI Explain</div>
                </div>
              </div>

              <div className="absolute -left-12 bottom-32 glass-card rounded-2xl p-4 animate-float shadow-xl" style={{ animationDelay: '2s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-knowledge to-energy flex items-center justify-center">
                    <Users className="w-5 h-5 text-foreground" />
                  </div>
                  <div className="text-sm font-medium">Collaborate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
