import { Sparkles, Code, Users, Trophy, BookOpen, Zap, Brain, MessageCircle } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Explanations",
    description: "Get instant, simplified explanations with examples and step-by-step breakdowns for any concept.",
    color: "from-primary to-creativity",
    bgColor: "bg-primary/10",
  },
  {
    icon: Code,
    title: "Built-in Code Runner",
    description: "Write and execute Java, Python, JavaScript, C++ code instantly with real-time output.",
    color: "from-accent to-growth",
    bgColor: "bg-accent/10",
  },
  {
    icon: Users,
    title: "Community & Profiles",
    description: "Build your academic profile, showcase projects, earn badges, and track learning streaks.",
    color: "from-knowledge to-energy",
    bgColor: "bg-knowledge/10",
  },
  {
    icon: BookOpen,
    title: "Curated Learning Feed",
    description: "Distraction-free educational content from verified students and educators worldwide.",
    color: "from-creativity to-primary",
    bgColor: "bg-creativity/10",
  },
  {
    icon: Zap,
    title: "Real-time Collaboration",
    description: "Work together on problems, share solutions, and learn from peer explanations.",
    color: "from-growth to-accent",
    bgColor: "bg-growth/10",
  },
  {
    icon: MessageCircle,
    title: "Smart Discussions",
    description: "Engage in threaded discussions with AI-moderated quality content and helpful answers.",
    color: "from-energy to-knowledge",
    bgColor: "bg-energy/10",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Powerful Features</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
            Everything You Need to
            <span className="gradient-text"> Excel</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Grademate combines the power of AI with social learning to create 
            the ultimate educational experience for students.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group perspective-container"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="card-3d glass-card rounded-3xl p-8 h-full transition-all duration-500 hover:shadow-2xl">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl ${feature.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center`}>
                    <feature.icon className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold font-display mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Indicator */}
                <div className="mt-6 flex items-center gap-2 text-sm text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Learn more</span>
                  <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
