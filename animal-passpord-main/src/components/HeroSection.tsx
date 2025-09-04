import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-pet-travel.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-hero opacity-80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div data-aos="fade-up" data-aos-delay="200">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Your Pet's Passport
            <span className="block text-primary-glow">to the World</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Travel anywhere with your furry friend — easy, legal, and stress-free.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="hero" size="lg" className="text-lg px-8 py-6 h-auto pulse-glow">
              <i className="fas fa-paw mr-2"></i>
              Apply Now
              <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
            
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 h-auto bg-white/10 border-white/30 text-white hover:bg-white/20">
              <i className="fas fa-play mr-2"></i>
              Learn More
            </Button>
          </div>
        </div>

        {/* Floating Animation */}
        <div className="absolute top-20 right-10 animate-float opacity-20">
          <i className="fas fa-paw text-6xl text-primary-glow"></i>
        </div>
        <div className="absolute bottom-32 left-10 animate-float opacity-30" style={{ animationDelay: '1s' }}>
          <i className="fas fa-globe text-5xl text-accent rotate-gentle"></i>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-white/70" />
      </div>
    </section>
  );
};

export default HeroSection;