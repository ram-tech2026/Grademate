import { Smartphone, Laptop, Shield, Wifi, Battery, Zap } from "lucide-react";

const requirements = [
  { icon: Smartphone, label: "Android 8.0+", desc: "or higher" },
  { icon: Wifi, label: "Internet", desc: "for AI features" },
  { icon: Battery, label: "Low Battery", desc: "usage optimized" },
  { icon: Shield, label: "Secure", desc: "encrypted data" },
];

const DownloadSection = () => {
  return (
    <section id="download" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-background to-primary/5" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium">
              <Zap className="w-4 h-4" />
              <span>Available Now</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold font-display">
              Download Grademate
              <span className="gradient-text-accent"> Today</span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Start your journey to academic excellence. Download Grademate now and join 
              a community of learners who are shaping the future of education.
            </p>

            {/* Download Button */}
            <div className="space-y-4">
              <a 
                href="#" 
                className="inline-flex items-center gap-4 bg-foreground text-background px-6 py-4 rounded-2xl hover:bg-foreground/90 transition-colors group"
              >
                <div className="w-12 h-12 bg-background/10 rounded-xl flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-background/70 uppercase tracking-wider">Get it on</div>
                  <div className="text-xl font-bold">Google Play</div>
                </div>
              </a>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Laptop className="w-4 h-4" />
                <span>iOS version coming soon!</span>
              </div>
            </div>

            {/* Requirements */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              {requirements.map((req) => (
                <div key={req.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                    <req.icon className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{req.label}</div>
                    <div className="text-xs text-muted-foreground">{req.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - QR Code & Phone */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Phone Mockup */}
              <div className="w-64 h-[520px] bg-gradient-to-br from-foreground to-foreground/90 rounded-[2.5rem] p-3 shadow-2xl">
                <div className="w-full h-full bg-background rounded-[2rem] overflow-hidden relative">
                  {/* App Install Screen */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 shadow-lg">
                      <span className="text-3xl font-bold text-white">G</span>
                    </div>
                    <h3 className="text-xl font-bold font-display mb-2">Grademate</h3>
                    <p className="text-sm text-muted-foreground mb-6">Learn. Share. Grow.</p>
                    <div className="w-full h-12 bg-gradient-to-r from-primary to-accent rounded-xl flex items-center justify-center text-white font-semibold">
                      Install
                    </div>
                    <div className="flex gap-1 mt-4">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="w-2 h-2 rounded-full bg-knowledge" />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">4.9 ★ Rating</p>
                  </div>
                </div>
                {/* Dynamic Island */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-6 bg-foreground rounded-full" />
              </div>

              {/* QR Code Card */}
              <div className="absolute -left-20 bottom-20 glass-card rounded-2xl p-4 shadow-xl animate-float">
                <div className="text-center mb-3">
                  <div className="text-xs text-muted-foreground">Scan to Download</div>
                </div>
                <div className="w-24 h-24 bg-foreground rounded-xl p-2">
                  <div className="w-full h-full bg-background rounded grid grid-cols-5 gap-0.5 p-1">
                    {/* QR Pattern Simulation */}
                    {[...Array(25)].map((_, i) => (
                      <div 
                        key={i} 
                        className={`rounded-sm ${
                          [0,1,2,4,5,6,10,12,14,18,20,22,24].includes(i) 
                            ? "bg-foreground" 
                            : "bg-background"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -z-10 top-10 -right-10 w-32 h-32 bg-gradient-to-br from-accent to-growth rounded-full blur-2xl opacity-40" />
              <div className="absolute -z-10 bottom-10 -left-10 w-32 h-32 bg-gradient-to-br from-primary to-creativity rounded-full blur-2xl opacity-40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DownloadSection;
