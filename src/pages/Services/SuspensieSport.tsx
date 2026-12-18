import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { Car, Zap, CheckCircle, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const SuspensieSport = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    "Adjustable sport springs for better handling",
    "Adjustable dampers for comfort and performance",
    "Upgraded anti-roll bars for stability",
    "Complete sport suspension kits",
    "Professional setup for track or street",
    "Suspension geometry upgrades"
  ];

  const benefits = [
    "Better handling in corners",
    "More stability at high speed",
    "More precise steering response",
    "A clear reduction in body roll",
    "Comfort tuned for daily use",
    "Stronger performance on track"
  ];

  const processSteps = [
    {
      step: 1,
      title: "Assessment",
      description: "We look at how you drive and what you want, then recommend the right suspension setup."
    },
    {
      step: 2,
      title: "Parts selection",
      description: "We choose springs, dampers and suspension parts from established manufacturers."
    },
    {
      step: 3,
      title: "Professional installation",
      description: "Our team installs and sets the suspension with precision for maximum performance."
    },
    {
      step: 4,
      title: "Testing and fine-tuning",
      description: "We test the vehicle and adjust the settings until it behaves the way you want."
    }
  ];

  const faqItems = [
    {
      question: "What does a sport suspension upgrade include?",
      answer: "A complete upgrade includes sport springs, adjustable dampers, upgraded anti-roll bars and a suspension geometry setup. You can also choose a partial upgrade based on budget and needs."
    },
    {
      question: "Does sport suspension affect comfort?",
      answer: "Modern sport suspensions are designed to balance performance and comfort. With adjustable dampers, you can set the stiffness to suit how you drive."
    },
    {
      question: "How long does a sport suspension installation take?",
      answer: "A complete sport suspension usually takes 1-2 days, depending on the vehicle and the upgrades you choose."
    },
    {
      question: "Is sport suspension legal in Romania?",
      answer: "Yes, sport suspensions are legal if they meet RAR rules and the vehicle passes the ITP. We help you choose parts that comply with Romanian regulations."
    },
    {
      question: "Can I use a car with sport suspension every day?",
      answer: "Yes. Modern sport suspensions are designed for daily use, with stronger performance without giving up comfort."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Sport Suspension - Professional Upgrades | DROSU Engineering"
        description="Professional sport suspension upgrades for street and race cars. Sport springs, adjustable dampers, anti-roll bars. Prices from 2000 RON."
        keywords="sport suspension, sport springs, adjustable dampers, suspension upgrade, car handling, suspension tuning"
        url="https://www.drosuengineering.com/servicii/suspensie-sport"
        serviceSchema={{
          name: "Sport suspension",
          description: "Complete suspension upgrades for better handling and performance",
          serviceType: "Auto Suspension Upgrade",
          areaServed: "Country",
          provider: {
            name: "DROSU Engineering"
          }
        }}
        faqSchema={faqItems}
        breadcrumbs={[
          { name: "Services", url: "/#services" },
          { name: "Sport suspension", url: "/servicii/suspensie-sport" }
        ]}
        isLocalBusiness={true}
      />
      <Header />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6 xl:max-w-[1320px] 2xl:max-w-[1500px]">
          <Breadcrumbs items={[
            { name: "Services", url: "/#services" },
            { name: "Sport suspension", url: "/servicii/suspensie-sport" }
          ]} />

          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-primary rounded-full mb-6">
                <Car className="w-10 h-10 text-performance-red" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-chrome-white mb-6">
                Sport suspension - 
                <span className="text-performance-red"> maximum handling</span>
              </h1>
              <p className="text-xl text-steel-gray mb-8 max-w-3xl mx-auto">
                Complete suspension upgrades for better handling, 
                more stability and strong performance on the street and the track.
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
                Ready to upgrade your suspension?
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

export default SuspensieSport;
