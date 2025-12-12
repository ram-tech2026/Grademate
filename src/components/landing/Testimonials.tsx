import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Computer Science, 3rd Year",
    avatar: "PS",
    content: "Grademate's AI explanations helped me understand complex algorithms in minutes. The code runner is a game-changer for practicing on the go!",
    rating: 5,
    gradient: "from-primary to-creativity",
  },
  {
    name: "Rahul Verma",
    role: "Data Science Student",
    avatar: "RV",
    content: "I love how the community shares quality content. No distractions, just pure learning. My grades improved significantly since using Grademate.",
    rating: 5,
    gradient: "from-accent to-growth",
  },
  {
    name: "Ananya Patel",
    role: "Engineering Student",
    avatar: "AP",
    content: "The profile badges and streaks keep me motivated. It's like having a study group in my pocket. Highly recommend for all students!",
    rating: 5,
    gradient: "from-knowledge to-energy",
  },
  {
    name: "Mohammed Ali",
    role: "Physics Major",
    avatar: "MA",
    content: "Finally an app that understands students! The AI tutor explains concepts better than most textbooks. Worth every minute spent on it.",
    rating: 5,
    gradient: "from-creativity to-primary",
  },
  {
    name: "Sneha Reddy",
    role: "Medical Student",
    avatar: "SR",
    content: "Even for non-coding subjects, Grademate helps me organize my learning. The collaborative features are amazing for group study sessions.",
    rating: 5,
    gradient: "from-growth to-accent",
  },
  {
    name: "Arjun Kumar",
    role: "MBA Student",
    avatar: "AK",
    content: "Clean interface, smart recommendations, and a supportive community. Grademate has become an essential part of my daily study routine.",
    rating: 5,
    gradient: "from-energy to-knowledge",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-creativity/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-creativity/10 border border-creativity/20 text-creativity text-sm font-medium mb-6">
            <Quote className="w-4 h-4" />
            <span>Student Stories</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
            Loved by
            <span className="gradient-text"> Students Worldwide</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Join thousands of students who are already transforming their learning experience with Grademate.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="group perspective-container"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="card-3d glass-card rounded-3xl p-6 h-full transition-all duration-500 hover:shadow-2xl relative overflow-hidden">
                {/* Quote Icon Background */}
                <div className="absolute top-4 right-4 opacity-10">
                  <Quote className="w-16 h-16" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-knowledge text-knowledge" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-muted-foreground leading-relaxed mb-6 relative z-10">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white font-bold`}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold font-display">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
