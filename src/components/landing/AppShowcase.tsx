import { useState } from "react";
import { Smartphone, Monitor, Tablet, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const screens = [
  {
    id: "feed",
    title: "Smart Feed",
    description: "AI-curated educational content tailored to your interests",
    gradient: "from-primary via-creativity to-accent",
  },
  {
    id: "code",
    title: "Code Runner",
    description: "Write, run, and debug code in multiple languages instantly",
    gradient: "from-accent via-growth to-knowledge",
  },
  {
    id: "profile",
    title: "Your Profile",
    description: "Showcase achievements, badges, and learning streaks",
    gradient: "from-knowledge via-energy to-creativity",
  },
  {
    id: "ai",
    title: "AI Assistant",
    description: "Get instant explanations and learn concepts faster",
    gradient: "from-creativity via-primary to-accent",
  },
];

const AppShowcase = () => {
  const [activeScreen, setActiveScreen] = useState(0);

  return (
    <section id="screenshots" className="py-24 relative overflow-hidden bg-gradient-to-b from-background via-secondary/30 to-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--primary)/0.08),transparent_50%),radial-gradient(circle_at_70%_80%,hsl(var(--accent)/0.08),transparent_50%)]" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
            Experience the
            <span className="gradient-text-accent"> Future of Learning</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore our beautifully designed app screens that make learning 
            engaging and intuitive.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Screen Selector */}
          <div className="space-y-4 order-2 lg:order-1">
            {screens.map((screen, index) => (
              <button
                key={screen.id}
                onClick={() => setActiveScreen(index)}
                className={`w-full text-left p-6 rounded-2xl transition-all duration-300 ${
                  activeScreen === index
                    ? "glass-card shadow-xl border-primary/20"
                    : "hover:bg-card/50"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${screen.gradient} flex items-center justify-center transition-transform ${
                    activeScreen === index ? "scale-110" : ""
                  }`}>
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-bold font-display text-lg ${
                      activeScreen === index ? "text-primary" : ""
                    }`}>
                      {screen.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {screen.description}
                    </p>
                  </div>
                  <ArrowRight className={`w-5 h-5 transition-all ${
                    activeScreen === index 
                      ? "text-primary translate-x-1" 
                      : "text-muted-foreground opacity-0"
                  }`} />
                </div>
              </button>
            ))}

            <div className="pt-6">
              <Button size="lg" className="w-full btn-3d bg-gradient-to-r from-primary to-creativity text-primary-foreground rounded-2xl py-6">
                <Smartphone className="w-5 h-5 mr-2" />
                Download Grademate Now
              </Button>
            </div>
          </div>

          {/* 3D Phone Display */}
          <div className="perspective-container order-1 lg:order-2 flex justify-center">
            <div className="relative">
              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${screens[activeScreen].gradient} blur-3xl opacity-30 scale-90`} />
              
              {/* Phone Frame */}
              <div className="relative w-72 h-[580px] bg-gradient-to-br from-foreground via-foreground/95 to-foreground/90 rounded-[3rem] p-3 shadow-2xl animate-rotate-3d">
                <div className="w-full h-full bg-background rounded-[2.5rem] overflow-hidden relative">
                  {/* Screen Content */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${screens[activeScreen].gradient} opacity-10`} />
                  
                  {/* Dynamic Content Based on Active Screen */}
                  <div className="relative h-full flex flex-col">
                    {/* Status Bar */}
                    <div className="flex justify-between items-center px-6 py-3 text-xs text-muted-foreground">
                      <span>9:41</span>
                      <div className="flex gap-1">
                        <div className="w-4 h-2 bg-muted-foreground/50 rounded-sm" />
                      </div>
                    </div>

                    {/* Screen Title */}
                    <div className="px-6 py-4">
                      <h3 className="text-2xl font-bold font-display gradient-text">
                        {screens[activeScreen].title}
                      </h3>
                    </div>

                    {/* Dynamic Content Based on Screen */}
                    <div className="flex-1 px-4 space-y-4 overflow-y-auto">
                      {activeScreen === 0 && (
                        // Smart Feed
                        <>
                          <div className="glass-card rounded-2xl p-4">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-creativity" />
                              <div className="flex-1">
                                <div className="h-3 bg-muted rounded w-24 mb-1" />
                                <div className="h-2 bg-muted/50 rounded w-16" />
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="h-2 bg-muted rounded w-full" />
                              <div className="h-2 bg-muted rounded w-5/6" />
                            </div>
                          </div>
                          <div className="glass-card rounded-2xl p-4">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-growth" />
                              <div className="flex-1">
                                <div className="h-3 bg-muted rounded w-20 mb-1" />
                                <div className="h-2 bg-muted/50 rounded w-14" />
                              </div>
                            </div>
                            <div className="h-20 bg-muted/30 rounded-xl mb-2" />
                          </div>
                        </>
                      )}
                      
                      {activeScreen === 1 && (
                        // Code Runner
                        <>
                          <div className="glass-card rounded-2xl p-4 bg-slate-900/90">
                            <div className="flex items-center gap-2 mb-3">
                              <div className="w-3 h-3 rounded-full bg-red-500" />
                              <div className="w-3 h-3 rounded-full bg-yellow-500" />
                              <div className="w-3 h-3 rounded-full bg-green-500" />
                            </div>
                            <div className="font-mono text-xs space-y-1">
                              <div className="text-purple-400">def</div>
                              <div className="text-blue-400 ml-2">hello():</div>
                              <div className="text-green-400 ml-4">print("Hi")</div>
                            </div>
                          </div>
                          <div className="glass-card rounded-xl p-3">
                            <div className="h-2 bg-muted rounded w-20 mb-2" />
                            <div className="h-2 bg-success/30 rounded w-full" />
                          </div>
                        </>
                      )}
                      
                      {activeScreen === 2 && (
                        // Your Profile
                        <>
                          <div className="glass-card rounded-2xl p-4 text-center">
                            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-knowledge to-energy mb-3" />
                            <div className="h-3 bg-muted rounded w-24 mx-auto mb-2" />
                            <div className="h-2 bg-muted/50 rounded w-32 mx-auto" />
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            <div className="glass-card rounded-xl p-3 text-center">
                              <div className="text-lg font-bold">24</div>
                              <div className="h-1.5 bg-muted rounded w-full mt-1" />
                            </div>
                            <div className="glass-card rounded-xl p-3 text-center">
                              <div className="text-lg font-bold">12</div>
                              <div className="h-1.5 bg-muted rounded w-full mt-1" />
                            </div>
                            <div className="glass-card rounded-xl p-3 text-center">
                              <div className="text-lg font-bold">8</div>
                              <div className="h-1.5 bg-muted rounded w-full mt-1" />
                            </div>
                          </div>
                        </>
                      )}
                      
                      {activeScreen === 3 && (
                        // AI Assistant
                        <>
                          <div className="glass-card rounded-2xl p-3 bg-primary/5">
                            <div className="flex items-start gap-2">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-creativity to-primary flex-shrink-0" />
                              <div className="space-y-1 flex-1">
                                <div className="h-2 bg-muted rounded w-full" />
                                <div className="h-2 bg-muted rounded w-4/5" />
                              </div>
                            </div>
                          </div>
                          <div className="glass-card rounded-2xl p-3 bg-accent/5 ml-8">
                            <div className="space-y-1">
                              <div className="h-2 bg-muted rounded w-3/4" />
                              <div className="h-2 bg-muted rounded w-full" />
                            </div>
                          </div>
                          <div className="glass-card rounded-2xl p-3 bg-primary/5">
                            <div className="flex items-start gap-2">
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-creativity to-primary flex-shrink-0" />
                              <div className="h-2 bg-muted rounded w-2/3" />
                            </div>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Bottom Nav */}
                    <div className="p-4">
                      <div className="flex justify-around items-center bg-card/80 backdrop-blur rounded-2xl py-3">
                        {[0, 1, 2, 3].map((i) => (
                          <div
                            key={i}
                            className={`w-10 h-10 rounded-xl ${
                              i === activeScreen 
                                ? `bg-gradient-to-br ${screens[activeScreen].gradient}` 
                                : "bg-muted"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Dynamic Island */}
                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-7 bg-foreground rounded-full" />
              </div>

              {/* Decorative Elements */}
              <div className="absolute -z-10 top-10 -right-20 w-40 h-40 bg-gradient-to-br from-accent to-growth rounded-full blur-2xl opacity-30" />
              <div className="absolute -z-10 bottom-10 -left-20 w-40 h-40 bg-gradient-to-br from-primary to-creativity rounded-full blur-2xl opacity-30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;
