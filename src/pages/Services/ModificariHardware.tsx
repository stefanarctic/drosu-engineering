import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { ArrowRight, Wrench, Zap, CheckCircle, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const ModificariHardware = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    "Sport intake with high-performance filters",
    "Performance intercooler for proper cooling",
    "Sport exhaust systems for sound and performance",
    "Turbochargers and turbo upgrades",
    "Improved cooling systems",
    "Fuel system upgrades"
  ];

  const benefits = [
    "A significant increase in engine power",
    "Faster throttle response",
    "Distinctive sport sound",
    "Improved fuel efficiency",
    "Greater system reliability",
    "Compatibility with later modifications"
  ];

  const processSteps = [
    {
      step: 1,
      title: "Review and analysis",
      description: "We inspect your vehicle and discuss the performance goals so we can recommend the right modifications."
    },
    {
      step: 2,
      title: "Planning and parts",
      description: "We select high-quality parts and plan the installation."
    },
    {
      step: 3,
      title: "Professional installation",
      description: "Our team installs the parts with precision and attention to detail."
    },
    {
      step: 4,
      title: "Testing and verification",
      description: "We test the vehicle to make sure every modification works correctly."
    }
  ];

  const faqItems = [
    {
      question: "What hardware modifications can I make to my car?",
      answer: "You can fit a sport intake kit, exhaust systems, a performance intercooler, turbo upgrades and more. We recommend a review of the car before choosing the modifications."
    },
    {
      question: "Do hardware modifications affect the car warranty?",
      answer: "Yes, hardware modifications can affect the factory warranty. We warranty our parts and services. Talk to the dealer before modifying the car."
    },
    {
      question: "How long does a hardware modification take to install?",
      answer: "It depends on the complexity. A simple change such as an intake kit can take 2-4 hours, while complex work can take several days."
    },
    {
      question: "Are hardware modifications legal in Romania?",
      answer: "Most hardware modifications are legal, but they must meet RAR rules and pass the ITP. We help you choose modifications that comply with Romanian regulations."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Car Hardware Modifications - Performance Services | DROSU Engineering"
        description="Professional hardware modifications for street and race cars. Intake kit, sport exhaust, intercooler and more. Prices from 1500 RON."
        keywords="hardware modifications, performance modifications, intake kit, sport exhaust, performance intercooler, car tuning"
        url="https://www.drosuengineering.com/servicii/modificari-hardware"
        serviceSchema={{
          name: "Hardware modifications",
          description: "Installation and setup of performance parts for complete vehicle upgrades",
          serviceType: "Auto Performance Modification",
          areaServed: "Country",
          provider: {
            name: "DROSU Engineering"
          }
        }}
        faqSchema={faqItems}
        breadcrumbs={[
          { name: "Services", url: "/#services" },
          { name: "Hardware modifications", url: "/servicii/modificari-hardware" }
        ]}
        isLocalBusiness={true}
      />
      <Header />

      <main className="pt-28 pb-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <Breadcrumbs 
            items={[
              { name: "Services", url: "/#services" },
              { name: "Hardware modifications", url: "/servicii/modificari-hardware" }
            ]} 
          />

          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-performance-red/20 text-performance-red rounded-full text-sm font-semibold mb-4">
              Performance services
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-chrome-white mb-4">
              Car hardware modifications
              <span className="text-performance-red"> Râmnicu Vâlcea</span>
            </h1>
            <p className="text-xl text-steel-gray max-w-3xl mx-auto">
              Professional installation and setup of performance parts for street and race cars.
              We turn your vehicle into a performance car with high-quality hardware modifications.
            </p>
          </div>

          <div className="bg-card border border-carbon-gray rounded-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-chrome-white mb-6 flex items-center gap-3">
              <Zap className="w-6 h-6 text-performance-red" />
              What the service includes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-performance-red mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-steel-gray">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border border-carbon-gray rounded-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-chrome-white mb-6 flex items-center gap-3">
              <Wrench className="w-6 h-6 text-performance-red" />
              Benefits of hardware modifications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-performance-orange rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-steel-gray">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-bold text-chrome-white mb-8 text-center">
              How we work
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step) => (
                <div key={step.step} className="bg-card border border-carbon-gray rounded-lg p-6 text-center">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-chrome-white font-bold text-xl">{step.step}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-chrome-white mb-2">{step.title}</h3>
                  <p className="text-steel-gray text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border border-carbon-gray rounded-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-chrome-white mb-6">
              Frequently asked questions
            </h2>
            <div className="space-y-6">
              {faqItems.map((faq, index) => (
                <div key={index}>
                  <h3 className="text-lg font-semibold text-chrome-white mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-steel-gray">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border border-carbon-gray rounded-lg p-8 mb-12 text-center">
            <h2 className="text-2xl font-bold text-chrome-white mb-4">
              Hardware modification prices
            </h2>
            <p className="text-steel-gray mb-6">
              Prices vary with the type of modification and the parts you choose.
              Tell us the vehicle and we will say which modifications fit.
            </p>
            <div className="text-3xl font-bold text-performance-orange mb-6">
              from 1500 RON
            </div>
            <Button 
              variant="performance" 
              size="xl"
              onClick={() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Request a quote
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="xl" asChild>
              <Link to="/#services">
                <ArrowLeft className="mr-2 h-5 w-5" />
                See all services
              </Link>
            </Button>
            <Button variant="performance" size="xl" onClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              Contact us
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ModificariHardware;
