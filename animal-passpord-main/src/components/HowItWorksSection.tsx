const steps = [
  {
    icon: "fas fa-edit",
    title: "Register Your Pet",
    description: "Fill out pet details online with our simple form"
  },
  {
    icon: "fas fa-upload",
    title: "Upload Documents",
    description: "Submit vet records, vaccines, and required documents"
  },
  {
    icon: "fas fa-check-circle",
    title: "Verification & Approval",
    description: "Our experts quickly review and verify your submission"
  },
  {
    icon: "fas fa-id-card",
    title: "Receive Passport",
    description: "Get your digital and physical passport versions"
  }
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How Animal Passport Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get your pet travel-ready in four simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="text-center group"
              data-aos="slide-up"
              data-aos-delay={index * 200}
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 mx-auto bg-gradient-primary rounded-full flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform duration-300">
                  <i className={`${step.icon} text-3xl text-white`}></i>
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary-glow rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {index + 1}
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;