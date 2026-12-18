import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { Settings2, Zap, CheckCircle, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const MentenantaSpecializata = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    "Advanced diagnostics for modified vehicles",
    "Complete periodic inspections",
    "Replacement of performance parts",
    "Fine adjustments for consistent performance",
    "Advice on preventive maintenance",
    "Urgent service for race vehicles"
  ];

  const benefits = [
    "Greater vehicle reliability",
    "Performance kept at its best",
    "Prevention of costly failures",
    "Specialist knowledge of modified cars",
    "Quality OEM and aftermarket parts",
    "Warranty on the work carried out"
  ];

  const processSteps = [
    {
      step: 1,
      title: "Full diagnosis",
      description: "We run a detailed diagnosis to find any problems or areas that can be improved."
    },
    {
      step: 2,
      title: "Service planning",
      description: "We build a maintenance plan around how you use the vehicle and what has been modified."
    },
    {
      step: 3,
      title: "Carrying out the work",
      description: "Our team completes the required work with quality parts and professional equipment."
    },
    {
      step: 4,
      title: "Final check",
      description: "We test the vehicle to make sure everything works, and we recommend the next steps."
    }
  ];

  const faqItems = [
    {
      question: "What maintenance services do you offer?",
      answer: "We offer advanced diagnostics, periodic inspections, parts replacement, fine adjustments and urgent service for modified vehicles. Each job is matched to your car."
    },
    {
      question: "How often should I have a modified car checked?",
      answer: "For modified vehicles, we recommend a check every 5,000-10,000 km or every 6 months, depending on use. Race cars need more frequent checks."
    },
    {
      question: "Do you use OEM or aftermarket parts?",
      answer: "We use both OEM parts and high-quality aftermarket parts, depending on the vehicle and your budget. We always recommend the best option for the job."
    },
    {
      question: "Do you warranty maintenance work?",
      answer: "Yes. We warranty all work carried out and the parts we fit. The warranty period depends on the service and the part."
    },
    {
      question: "Can I book a preventive inspection?",
      answer: "Yes. We recommend periodic checks to prevent costly problems and keep the vehicle performing well."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Specialist Car Maintenance - Professional Services | DROSU Engineering"
        description="Complete specialist maintenance for modified vehicles. Advanced diagnostics, periodic inspections, parts replacement. Prices from 200 RON."
        keywords="car maintenance, car diagnostics, vehicle inspections, modified car maintenance, performance workshop"
        url="https://www.drosuengineering.com/servicii/mentenanta-specializata"
        serviceSchema={{
          name: "Specialist maintenance",
          description: "Complete maintenance for modified vehicles with advanced diagnostics and quality parts",
          serviceType: "Auto Maintenance Service",
          areaServed: "Country",
          provider: {
            name: "DROSU Engineering"
          }
        }}
        faqSchema={faqItems}
        breadcrumbs={[
          { name: "Services", url: "/#services" },
          { name: "Specialist maintenance", url: "/servicii/mentenanta-specializata" }
        ]}
        isLocalBusiness={true}
      />
      <Header />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6 xl:max-w-[1320px] 2xl:max-w-[1500px]">
          <Breadcrumbs items={[
            { name: "Services", url: "/#services" },
            { name: "Specialist maintenance", url: "/servicii/mentenanta-specializata" }
          ]} />

          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-primary rounded-full mb-6">
                <Settings2 className="w-10 h-10 text-performance-red" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-chrome-white mb-6">
                Specialist maintenance - 
                <span className="text-performance-red"> maximum reliability</span>
              </h1>
              <p className="text-xl text-steel-gray mb-8 max-w-3xl mx-auto">
                Complete maintenance for modified vehicles, with advanced diagnostics, 
                periodic inspections and high-quality parts.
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
                Ready to keep your car in top condition?
              </h2>
              <p className="text-steel-gray mb-6">
                Contact us to book maintenance and get a quote for your vehicle.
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

export default MentenantaSpecializata;
