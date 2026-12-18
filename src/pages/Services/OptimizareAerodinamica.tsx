import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { Zap, CheckCircle, ArrowLeft, Wind } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const OptimizareAerodinamica = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    "Front splitter for more downforce",
    "Rear spoiler for stability",
    "Diffuser to manage airflow",
    "Complete aerodynamic kits",
    "Wind-tunnel simulation",
    "Professional installation and setup"
  ];

  const benefits = [
    "More stability at high speed",
    "Lower fuel consumption",
    "Downforce tuned for performance",
    "Distinctive sport look",
    "Less aerodynamic noise",
    "Stronger performance on track"
  ];

  const processSteps = [
    {
      step: 1,
      title: "Aerodynamic review",
      description: "We inspect your vehicle and identify where aero work will do the most."
    },
    {
      step: 2,
      title: "Design and selection",
      description: "We choose aerodynamic parts from established manufacturers, matched to your vehicle."
    },
    {
      step: 3,
      title: "Precise installation",
      description: "Our team installs the parts with precision for function and appearance."
    },
    {
      step: 4,
      title: "Testing and setup",
      description: "We test the vehicle and adjust the parts for the best aerodynamic result."
    }
  ];

  const faqItems = [
    {
      question: "Which aerodynamic parts can I fit?",
      answer: "You can fit a front splitter, rear spoiler, diffuser, side skirts and more. Each part is chosen to improve how your vehicle performs."
    },
    {
      question: "Do aerodynamic parts affect fuel consumption?",
      answer: "Yes. Well-matched aerodynamic parts can reduce fuel consumption by cutting drag and managing airflow."
    },
    {
      question: "How long does aerodynamic installation take?",
      answer: "It depends on the work. A simple part such as a spoiler can take 2-4 hours, while a complete kit can take 1-2 days."
    },
    {
      question: "Are aerodynamic parts legal in Romania?",
      answer: "Most aerodynamic parts are legal if they meet RAR rules and stay within the allowed dimensions. We help you choose parts that comply with the regulations."
    },
    {
      question: "Can I use the car every day with aerodynamic parts?",
      answer: "Yes. Modern aerodynamic parts are designed for daily use, with benefits on the street and on track."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Car Aerodynamic Optimization - Splitter, Spoiler, Diffuser | DROSU Engineering"
        description="Professional aerodynamic optimization for street and race cars. Splitter, spoiler, diffuser and more. Prices from 1200 RON."
        keywords="aerodynamic optimization, car splitter, car spoiler, car diffuser, aerodynamic parts, aero tuning"
        url="https://www.drosuengineering.com/servicii/optimizare-aerodinamica"
        serviceSchema={{
          name: "Aerodynamic optimization",
          description: "Vehicle aerodynamic work for high-speed stability and lower consumption",
          serviceType: "Auto Aerodynamic Optimization",
          areaServed: "Country",
          provider: {
            name: "DROSU Engineering"
          }
        }}
        faqSchema={faqItems}
        breadcrumbs={[
          { name: "Services", url: "/#services" },
          { name: "Aerodynamic optimization", url: "/servicii/optimizare-aerodinamica" }
        ]}
        isLocalBusiness={true}
      />
      <Header />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6 xl:max-w-[1320px] 2xl:max-w-[1500px]">
          <Breadcrumbs items={[
            { name: "Services", url: "/#services" },
            { name: "Aerodynamic optimization", url: "/servicii/optimizare-aerodinamica" }
          ]} />

          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-primary rounded-full mb-6">
                <Wind className="w-10 h-10 text-performance-red" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-chrome-white mb-6">
                Aerodynamic optimization - 
                <span className="text-performance-red"> maximum performance</span>
              </h1>
              <p className="text-xl text-steel-gray mb-8 max-w-3xl mx-auto">
                Aerodynamic work for high-speed stability, 
                lower consumption and stronger performance on the street and the track.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="performance" 
                  size="lg"
                  onClick={() => {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Request a quote
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-performance-red text-performance-red hover:bg-performance-red hover:text-chrome-white"
                  asChild
                >
                  <Link to="/#services">
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    Back to services
                  </Link>
                </Button>
              </div>
            </div>

            <div className="mb-16">
              <h2 className="text-3xl font-bold text-chrome-white mb-8 text-center">
                What the service includes
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-card border border-carbon-gray rounded-lg">
                    <CheckCircle className="w-6 h-6 text-performance-red flex-shrink-0 mt-1" />
                    <p className="text-steel-gray">{feature}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-16">
              <h2 className="text-3xl font-bold text-chrome-white mb-8 text-center">
                Benefits
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-gradient-to-br from-card to-carbon-gray border border-performance-red/20 rounded-lg">
                    <Zap className="w-6 h-6 text-performance-orange flex-shrink-0 mt-1" />
                    <p className="text-steel-gray font-medium">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-16">
              <h2 className="text-3xl font-bold text-chrome-white mb-8 text-center">
                How we work
              </h2>
              <div className="space-y-6">
                {processSteps.map((step) => (
                  <div key={step.step} className="flex gap-6 p-6 bg-card border border-carbon-gray rounded-lg">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-chrome-white font-bold text-xl">
                      {step.step}
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-xl font-bold text-chrome-white mb-2">{step.title}</h3>
                      <p className="text-steel-gray">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-16">
              <h2 className="text-3xl font-bold text-chrome-white mb-8 text-center">
                Frequently asked questions
              </h2>
              <div className="space-y-4">
                {faqItems.map((faq, index) => (
                  <div key={index} className="p-6 bg-card border border-carbon-gray rounded-lg">
                    <h3 className="text-lg font-bold text-chrome-white mb-2">{faq.question}</h3>
                    <p className="text-steel-gray">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center p-8 bg-gradient-to-r from-performance-red/20 to-performance-orange/20 border border-performance-red rounded-lg">
              <h2 className="text-2xl font-bold text-chrome-white mb-4">
                Ready to optimize your car's aerodynamics?
              </h2>
              <p className="text-steel-gray mb-6">
                Contact us for a quote matched to your car.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="performance" 
                  size="lg"
                  onClick={() => {
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Request a quote
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-chrome-white text-chrome-white hover:bg-chrome-white hover:text-background"
                  asChild
                >
                  <Link to="/#services">See all services</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default OptimizareAerodinamica;
