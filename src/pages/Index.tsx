import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Stats from "@/components/landing/Stats";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import AppShowcase from "@/components/landing/AppShowcase";
import Testimonials from "@/components/landing/Testimonials";
import DownloadSection from "@/components/landing/DownloadSection";
import FAQ from "@/components/landing/FAQ";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <Stats />
        <Features />
        <HowItWorks />
        <AppShowcase />
        <Testimonials />
        <DownloadSection />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
