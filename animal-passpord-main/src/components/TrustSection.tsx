import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Shield, Plane, FileText, Lock } from "lucide-react";

const trustDetails = [
  {
    icon: Plane,
    title: "International Travel Rules",
    content: "We stay current with travel regulations for all major destinations including the EU, United States, Asia, and Australia. Our team monitors changes in pet import/export requirements, quarantine rules, and documentation standards to ensure your pet's passport meets all necessary criteria for smooth border crossings."
  },
  {
    icon: FileText,
    title: "Vaccination & Health Requirements", 
    content: "Our passports include comprehensive vaccination records, health certificates, and veterinary attestations. We work with certified veterinarians to ensure all medical documentation meets international standards, including rabies vaccinations, parasite treatments, and health examinations required by destination countries."
  },
  {
    icon: Shield,
    title: "Lost Passport Replacement Process",
    content: "If your physical passport is lost or damaged, our digital backup system ensures you're never stranded. Premium members receive free express replacement within 24 hours, while Standard members get replacement within 48 hours. Our 24/7 emergency support team can provide digital verification documents immediately."
  },
  {
    icon: Lock,
    title: "Data Security & Compliance",
    content: "Your pet's information is protected with bank-level AES-256 encryption and stored on secure, GDPR-compliant servers. We never share your data with third parties and maintain strict privacy protocols. All our systems undergo regular security audits and penetration testing to ensure maximum protection."
  }
];

const TrustSection = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Built for Safe & Legal Pet Travel
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive compliance and security measures to ensure your pet travels safely and legally worldwide
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Trust Details */}
          <div>
            <Accordion type="single" collapsible className="space-y-4">
              {trustDetails.map((detail, index) => {
                const Icon = detail.icon;
                return (
                  <AccordionItem 
                    key={index} 
                    value={`trust-${index}`}
                    className="border border-border/50 rounded-lg px-6 hover:shadow-card transition-shadow"
                  >
                    <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        {detail.title}
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed pt-4 pl-13">
                      {detail.content}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>

          {/* Trust Badges & Stats */}
          <div className="space-y-8">
            <div className="bg-gradient-primary rounded-2xl p-8 text-white text-center">
              <div className="mb-4">
                <i className="fas fa-certificate text-4xl text-white/90"></i>
              </div>
              <h3 className="text-2xl font-bold mb-2">Globally Recognized</h3>
              <p className="text-white/90">
                Accepted by airlines and customs authorities in over 180 countries worldwide
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-card rounded-xl shadow-card">
                <div className="text-3xl font-bold text-primary mb-2">99.8%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </div>
              <div className="text-center p-6 bg-card rounded-xl shadow-card">
                <div className="text-3xl font-bold text-primary mb-2">15k+</div>
                <div className="text-sm text-muted-foreground">Happy Pets</div>
              </div>
              <div className="text-center p-6 bg-card rounded-xl shadow-card">
                <div className="text-3xl font-bold text-primary mb-2">180+</div>
                <div className="text-sm text-muted-foreground">Countries</div>
              </div>
              <div className="text-center p-6 bg-card rounded-xl shadow-card">
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </div>

            <div className="flex justify-center gap-8 opacity-60">
              <i className="fab fa-cc-visa text-2xl"></i>
              <i className="fab fa-cc-mastercard text-2xl"></i>
              <i className="fab fa-cc-paypal text-2xl"></i>
              <i className="fab fa-cc-american-express text-2xl"></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;