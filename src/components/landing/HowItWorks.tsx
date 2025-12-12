import { Download, Lightbulb, Code, Share2, Trophy, ArrowRight } from "lucide-react";

const steps = [
  {
    step: 1,
    icon: Download,
    title: "Download the App",
    description: "Get Grademate from Play Store for free. Quick setup, no credit card required.",
    color: "from-primary to-creativity",
  },
  {
    step: 2,
    icon: Lightbulb,
    title: "Explore & Learn",
    description: "Browse educational content, ask questions, and get AI-powered explanations instantly.",
    color: "from-creativity to-accent",
  },
  {
    step: 3,
    icon: Code,
    title: "Practice & Code",
    description: "Write and run code in multiple languages. Get instant feedback and improve your skills.",
    color: "from-accent to-growth",
  },
  {
    step: 4,
    icon: Share2,
    title: "Share & Collaborate",
    description: "Post your knowledge, help others, and learn from the community.",
    color: "from-growth to-knowledge",
  },
  {
    step: 5,
    icon: Trophy,
    title: "Earn & Grow",
    description: "Collect badges, maintain streaks, and build your impressive academic profile.",
    color: "from-knowledge to-energy",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden bg-gradient-to-b from-secondary/30 via-background to-secondary/30">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--accent)/0.05),transparent_70%)]" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-growth/10 border border-growth/20 text-growth text-sm font-medium mb-6">
            <Lightbulb className="w-4 h-4" />
            <span>Simple Process</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
            How
            <span className="gradient-text-accent"> Grademate Works</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Get started in minutes and begin your journey to academic excellence.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-energy hidden lg:block" style={{ transform: 'translateY(-50%)' }} />

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={step.step} className="relative group">
                {/* Card */}
                <div className="perspective-container">
                  <div className="card-3d glass-card rounded-3xl p-6 text-center transition-all duration-500 hover:shadow-2xl">
                    {/* Step Number */}
                    <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                      <step.icon className="w-8 h-8 text-white" />
                    </div>

                    {/* Step Badge */}
                    <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-muted text-xs font-medium mb-3">
                      Step {step.step}
                    </div>

                    {/* Content */}
                    <h3 className="text-lg font-bold font-display mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Arrow (hidden on last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-6 h-6 text-muted-foreground/50" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
