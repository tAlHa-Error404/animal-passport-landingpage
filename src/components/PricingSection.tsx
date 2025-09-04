import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Star } from "lucide-react";

const plans = [
  {
    name: "Basic Plan",
    price: "$29",
    description: "Perfect for single pet owners",
    features: [
      "Single Pet Passport",
      "Digital Document Access",
      "Basic Email Support",
      "Standard Processing (5-7 days)",
    ],
    popular: false
  },
  {
    name: "Standard Plan",
    price: "$49",
    description: "Most popular choice for pet families",
    features: [
      "Single Pet Passport",
      "Digital + Physical Documents",
      "Veterinarian Support Line",
      "Priority Processing (2-3 days)",
      "Travel Guidelines Included",
    ],
    popular: true
  },
  {
    name: "Premium Plan",
    price: "$99",
    description: "Complete solution for frequent travelers",
    features: [
      "Multi-Pet Support (up to 3 pets)",
      "Digital + Physical Documents",
      "24/7 Priority Support",
      "Express Processing (24-48 hours)",
      "Travel Insurance Coverage",
      "Concierge Travel Service",
    ],
    popular: false
  }
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Choose the Right Plan
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Flexible pricing options to meet every pet owner's travel needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={`relative group transition-all duration-300 hover:shadow-elegant hover:-translate-y-2 ${
                plan.popular 
                  ? 'border-primary shadow-glow scale-105' 
                  : 'border-border/50'
              }`}
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-primary text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <i className="fas fa-star"></i>
                    Most Popular
                  </div>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl font-bold text-foreground mb-2">
                  {plan.name}
                </CardTitle>
                <div className="mb-3">
                  <span className="text-4xl font-bold text-primary">{plan.price}</span>
                  <span className="text-muted-foreground ml-1">/ per pet</span>
                </div>
                <CardDescription className="text-muted-foreground">
                  {plan.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <i className="fas fa-check text-primary flex-shrink-0 mt-1"></i>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  variant={plan.popular ? "hero" : "default"}
                  size="lg"
                  className="w-full"
                >
                  <i className="fas fa-id-card mr-2"></i>
                  Get Passport
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;