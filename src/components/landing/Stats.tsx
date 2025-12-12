import { Users, BookOpen, Code, Award, Globe, MessageCircle } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "50,000+",
    label: "Active Students",
    description: "Learning together daily",
    gradient: "from-primary to-creativity",
  },
  {
    icon: BookOpen,
    value: "100,000+",
    label: "Posts Shared",
    description: "Quality educational content",
    gradient: "from-accent to-growth",
  },
  {
    icon: Code,
    value: "500,000+",
    label: "Code Executions",
    description: "Programs run successfully",
    gradient: "from-knowledge to-energy",
  },
  {
    icon: Award,
    value: "25,000+",
    label: "Badges Earned",
    description: "Achievements unlocked",
    gradient: "from-creativity to-primary",
  },
  {
    icon: Globe,
    value: "50+",
    label: "Countries",
    description: "Global student community",
    gradient: "from-growth to-accent",
  },
  {
    icon: MessageCircle,
    value: "1M+",
    label: "AI Explanations",
    description: "Concepts simplified",
    gradient: "from-energy to-knowledge",
  },
];

const Stats = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/95 to-foreground" />
      
      {/* Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,hsl(var(--primary)/0.15),transparent_50%),radial-gradient(circle_at_80%_50%,hsl(var(--accent)/0.15),transparent_50%)]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                <stat.icon className="w-7 h-7 text-white" />
              </div>

              {/* Value */}
              <div className="text-3xl md:text-4xl font-bold font-display text-background mb-1">
                {stat.value}
              </div>

              {/* Label */}
              <div className="text-background/90 font-medium mb-1">
                {stat.label}
              </div>

              {/* Description */}
              <div className="text-sm text-background/60">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
