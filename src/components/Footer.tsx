import { PawPrint, Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo & About */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative">
                <PawPrint className="h-8 w-8 text-primary-glow" />
                <Globe className="h-4 w-4 text-primary absolute -top-1 -right-1 rotate-gentle" />
              </div>
              <span className="text-xl font-bold">Animal Passport</span>
            </div>
            <p className="text-background/80 leading-relaxed mb-4 max-w-md">
              Making pet travel easy, legal, and stress-free. Trusted by thousands of pet owners worldwide for safe and compliant international travel documentation.
            </p>
            <div className="flex gap-4">
              <a href="#" className="social-hover text-background/60 hover:text-primary-glow">
                <i className="fab fa-facebook-f text-xl"></i>
              </a>
              <a href="#" className="social-hover text-background/60 hover:text-primary-glow">
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a href="#" className="social-hover text-background/60 hover:text-primary-glow">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="social-hover text-background/60 hover:text-primary-glow">
                <i className="fab fa-linkedin-in text-xl"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-glow">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-background/80 hover:text-background transition-colors">Home</a></li>
              <li><a href="#how-it-works" className="text-background/80 hover:text-background transition-colors">How It Works</a></li>
              <li><a href="#features" className="text-background/80 hover:text-background transition-colors">Features</a></li>
              <li><a href="#pricing" className="text-background/80 hover:text-background transition-colors">Pricing</a></li>
              <li><a href="#faq" className="text-background/80 hover:text-background transition-colors">FAQ</a></li>
              <li><a href="#contact" className="text-background/80 hover:text-background transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-glow">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-background/80 hover:text-background transition-colors">Help Center</a></li>
              <li><a href="#" className="text-background/80 hover:text-background transition-colors">Travel Guidelines</a></li>
              <li><a href="#" className="text-background/80 hover:text-background transition-colors">Document Templates</a></li>
              <li><a href="#" className="text-background/80 hover:text-background transition-colors">Country Requirements</a></li>
              <li><a href="#" className="text-background/80 hover:text-background transition-colors">Emergency Support</a></li>
              <li><a href="#" className="text-background/80 hover:text-background transition-colors">Report Issue</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-background/60 text-sm">
              © 2025 Animal Passport. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-background/60 hover:text-background transition-colors">Privacy Policy</a>
              <a href="#" className="text-background/60 hover:text-background transition-colors">Terms of Service</a>
              <a href="#" className="text-background/60 hover:text-background transition-colors">Cookie Policy</a>
            </div>
          </div>
          <div className="text-center mt-4 text-background/50 text-xs">
            <p>Disclaimer: Travel regulations vary by country and destination. Please verify current requirements with relevant authorities before travel.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;