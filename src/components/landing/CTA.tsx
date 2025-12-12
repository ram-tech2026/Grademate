import { Download, Sparkles, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-creativity" />
      
      {/* Pattern Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.1),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.1),transparent_40%)]" />
      
      {/* Floating Shapes */}
      <div className="absolute top-10 left-10 w-20 h-20 border border-white/20 rounded-2xl rotate-12 animate-float" />
      <div className="absolute bottom-10 right-10 w-32 h-32 border border-white/10 rounded-full animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-white/5 rounded-xl rotate-45 animate-float" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Rating Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium mb-8">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-knowledge text-knowledge" />
              ))}
            </div>
            <span>4.9 Rating on Play Store</span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6 leading-tight">
            Ready to Transform
            <br />
            Your Learning Journey?
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Join thousands of students already using Grademate to learn smarter, 
            collaborate better, and achieve more. Download the app today!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button 
              size="lg"
              className="btn-3d bg-white text-primary hover:bg-white/90 px-8 py-6 text-lg rounded-2xl shadow-xl font-semibold"
            >
              <Download className="w-5 h-5 mr-2" />
              Download for Android
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="btn-3d border-2 border-white/30 bg-white/10 backdrop-blur text-white hover:bg-white/20 px-8 py-6 text-lg rounded-2xl"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Coming Soon on iOS
            </Button>
          </div>

          {/* Features List */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            {["Free to Download", "No Ads", "Offline Mode", "24/7 Support"].map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-white/80">
                <div className="w-5 h-5 rounded-full bg-growth/30 flex items-center justify-center">
                  <ArrowRight className="w-3 h-3 text-growth" />
                </div>
                {feature}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
