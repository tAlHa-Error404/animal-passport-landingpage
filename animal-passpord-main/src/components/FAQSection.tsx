import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "Do I need a passport for domestic travel?",
    answer: "For domestic travel within your country, you typically don't need a pet passport. However, some airlines may require health certificates. Our passports include all necessary documentation for both domestic and international travel."
  },
  {
    question: "How long does the approval process take?",
    answer: "Processing times vary by plan: Basic Plan takes 5-7 business days, Standard Plan takes 2-3 business days, and Premium Plan offers express processing in 24-48 hours. We'll keep you updated throughout the entire process."
  },
  {
    question: "Is the passport valid worldwide?",
    answer: "Yes! Our passports meet international standards and are recognized by major airlines and customs authorities worldwide. We stay updated with the latest regulations for all major travel destinations."
  },
  {
    question: "Can I use one passport for multiple pets?",
    answer: "Each pet needs their own individual passport. However, our Premium Plan supports up to 3 pets with a single application, making it cost-effective for multi-pet families."
  },
  {
    question: "What documents do I need to provide?",
    answer: "You'll need your pet's vaccination records, veterinary health certificate, proof of rabies vaccination, and a recent photo of your pet. Our team will guide you through the exact requirements based on your destination."
  },
  {
    question: "What if my pet passport gets lost or damaged?",
    answer: "Don't worry! With our digital passport feature, you'll always have backup access. For physical replacements, Premium Plan members get free replacements, while other plans have a small replacement fee."
  },
  {
    question: "Do you offer refunds if my application is rejected?",
    answer: "Yes, we offer a full refund if your application is rejected due to our error. If rejection is due to incomplete or invalid documentation provided, we'll work with you to resubmit at no additional cost."
  },
  {
    question: "Is my pet's information secure?",
    answer: "Absolutely! We use bank-level encryption and secure servers to protect all your pet's information. We never share your data with third parties and comply with all privacy regulations."
  }
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get answers to the most common questions about pet passports and our services
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border border-border/50 rounded-lg px-6 hover:shadow-card transition-shadow"
            >
              <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary">
                <div className="flex items-center gap-3">
                  <i className="fas fa-paw text-primary"></i>
                  {faq.question}
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pt-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Still have questions? We're here to help!
          </p>
          <a 
            href="#contact" 
            className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-glow transition-colors"
          >
            <i className="fas fa-envelope"></i>
            Contact Our Support Team
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;