import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: "fas fa-globe",
    title: "Global Travel Compliance",
    description: "Meet international travel requirements for pets across all major destinations"
  },
  {
    icon: "fas fa-shield-alt",
    title: "Secure & Verified Data",
    description: "Bank-level security ensures your pet's information is always protected"
  },
  {
    icon: "fas fa-clock",
    title: "Fast & Hassle-Free Approval",
    description: "Get approved in 24-48 hours with our streamlined verification process"
  },
  {
    icon: "fas fa-users",
    title: "Multi-Pet Support",
    description: "Manage passports for multiple pets from a single convenient dashboard"
  },
  {
    icon: "fas fa-headphones",
    title: "24/7 Customer Support",
    description: "Expert help available around the clock for all your travel questions"
  },
  {
    icon: "fas fa-bolt",
    title: "Digital & Physical Passport",
    description: "Receive both digital access and a premium physical passport document"
  }
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose Animal Passport?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by thousands of pet owners worldwide for safe and legal pet travel
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="group hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 border-border/50"
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            >
              <CardHeader className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-primary rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <i className={`${feature.icon} text-2xl text-white`}></i>
                </div>
                <CardTitle className="text-xl font-semibold text-foreground">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-muted-foreground leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;