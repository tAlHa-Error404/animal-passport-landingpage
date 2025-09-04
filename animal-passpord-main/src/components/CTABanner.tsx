import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTABanner = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1920&h=600&fit=crop&crop=faces,focalpoint')` 
        }}
      >
        <div className="absolute inset-0 bg-gradient-hero opacity-90"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Ready to Start Your Journey?
          </h2>
          
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join thousands of pet owners who trust Animal Passport for hassle-free travel with their beloved companions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="hero" size="lg" className="text-lg px-8 py-6 h-auto bounce-subtle">
              <i className="fas fa-paw mr-2"></i>
              Apply for Passport Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 h-auto bg-white/10 border-white/30 text-white hover:bg-white/20">
              <i className="fas fa-phone mr-2"></i>
              Call Us Today
            </Button>
          </div>

          <div className="mt-12 flex justify-center items-center gap-8 text-white/80">
            <div className="flex items-center gap-2">
              <i className="fas fa-shield-alt text-primary-glow"></i>
              <span className="text-sm">100% Secure</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fas fa-clock text-primary-glow"></i>
              <span className="text-sm">Fast Approval</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fas fa-globe text-primary-glow"></i>
              <span className="text-sm">Global Recognition</span>
            </div>
          </div>
        </div>

        {/* Floating Animations */}
        <div className="absolute top-10 right-10 animate-float opacity-20">
          <i className="fas fa-paw text-4xl text-primary-glow"></i>
        </div>
        <div className="absolute bottom-20 left-10 animate-float opacity-30" style={{ animationDelay: '1s' }}>
          <i className="fas fa-heart text-3xl text-accent"></i>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;