import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Gauge, Wrench } from "lucide-react";
import intake1 from "@/assets/kituri/kit_admisie1.jpg";
import intake2 from "@/assets/kituri/kit_admisie2.jpg";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const KitDetails = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollToContact = () => {
    window.location.href = '/#contact';
    
    setTimeout(() => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const features = [
    "High-performance sport filter",
    "Aluminium intake pipes",
    "Silicone couplers for a tight seal",
    "Professional workshop installation",
    "Testing and checks after installation"
  ];

  const benefits = [
    "Faster engine response",
    "More power across the rev range",
    "Distinctive sport sound",
    "Optimized fuel consumption",
    "Improved durability"
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Sport Intake Kit - Prices and Installation | DROSU Engineering"
        description="Complete sport intake kit with high-performance filters, aluminium pipes and professional installation. Improves engine response and power. Prices from 450 RON."
        keywords="sport intake kit, performance filters, aluminium intake pipes, engine tuning, performance parts"
        image="https://www.drosuengineering.com/src/assets/kituri/kit_admisie1.jpg"
        url="https://www.drosuengineering.com/piese/kit-admisie"
        tags={["intake kit", "sport intake", "performance parts", "engine tuning"]}
        isLocalBusiness={true}
        productSchema={{
          name: "Sport intake kit",
          description: "Complete sport intake kit with high-performance filters, aluminium pipes and silicone couplers. A complete way to improve engine performance by optimizing airflow.",
          image: [
            "https://www.drosuengineering.com/src/assets/kituri/kit_admisie1.jpg",
            "https://www.drosuengineering.com/src/assets/kituri/kit_admisie2.jpg"
          ],
          price: "450",
          priceCurrency: "RON",
          availability: "https://schema.org/InStock",
          brand: "DROSU Engineering",
          sku: "KIT-ADMISIE-001",
          aggregateRating: {
            ratingValue: 4.8,
            reviewCount: 24
          }
        }}
        breadcrumbs={[
          { name: "Home", url: "https://www.drosuengineering.com" },
          { name: "Performance parts", url: "https://www.drosuengineering.com/piese" },
          { name: "Sport intake kit", url: "https://www.drosuengineering.com/piese/kit-admisie" }
        ]}
      />
      <Header />

      <main className="pt-28 pb-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <Breadcrumbs 
            items={[
              { name: "Performance parts", url: "/piese" },
              { name: "Sport intake kit", url: "/piese/kit-admisie" }
            ]} 
          />

          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-performance-red/20 text-performance-red rounded-full text-sm font-semibold mb-4">
              Intake kits
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-chrome-white mb-4">
              Sport intake kit
            </h1>
            <p className="text-xl text-steel-gray max-w-3xl mx-auto">
              A complete way to improve engine performance by optimizing airflow
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div className="space-y-6">
              <div className="w-full overflow-hidden rounded-lg aspect-[4/3]">
                <img 
                  src={intake1} 
                  alt="Sport intake kit - performance filters and aluminium pipes for street and race cars" 
                  className="w-full h-full object-cover"
                  loading="lazy"
                  width={800}
                  height={600}
                />
              </div>
              <div className="w-full overflow-hidden rounded-lg aspect-[4/3]">
                <img 
                  src={intake2} 
                  alt="Sport intake kit - installation detail at DROSU Engineering" 
                  className="w-full h-full object-cover"
                  loading="lazy"
                  width={800}
                  height={600}
                />
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-card border border-carbon-gray rounded-lg p-6">
                <div className="text-center mb-6">
                  <span className="text-3xl font-bold text-performance-orange">from 450 RON</span>
                </div>
                <Button variant="performance" size="xl" className="w-full" asChild>
                  <Link to="/#contact">
                    Book installation
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-chrome-white flex items-center gap-3">
                  <Zap className="w-6 h-6 text-performance-red" />
                  Technical features
                </h3>
                <ul className="space-y-3">
                  {features.map((feature, index) => (
                    <li key={index} className="flex items-center text-steel-gray">
                      <div className="w-2 h-2 bg-performance-red rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-chrome-white flex items-center gap-3">
                  <Gauge className="w-6 h-6 text-performance-red" />
                  Benefits
                </h3>
                <ul className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center text-steel-gray">
                      <div className="w-2 h-2 bg-performance-orange rounded-full mr-3"></div>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-card border border-carbon-gray rounded-lg p-8 mb-16">
            <h3 className="text-2xl font-bold text-chrome-white mb-6 flex items-center gap-3">
              <Wrench className="w-6 h-6 text-performance-red" />
              Technical specifications
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-chrome-white mb-2">Materials</h4>
                  <p className="text-steel-gray">Anodized aluminium, industrial silicone, high-performance filter</p>
                </div>
                <div>
                  <h4 className="font-semibold text-chrome-white mb-2">Compatibility</h4>
                  <p className="text-steel-gray">Most European and Japanese models</p>
                </div>
                <div>
                  <h4 className="font-semibold text-chrome-white mb-2">Warranty</h4>
                  <p className="text-steel-gray">24 months on materials, 12 months on installation</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-chrome-white mb-2">Installation time</h4>
                  <p className="text-steel-gray">2-4 hours depending on the model</p>
                </div>
                <div>
                  <h4 className="font-semibold text-chrome-white mb-2">Testing</h4>
                  <p className="text-steel-gray">Full check after installation</p>
                </div>
                <div>
                  <h4 className="font-semibold text-chrome-white mb-2">Documentation</h4>
                  <p className="text-steel-gray">Installation certificate and user manual</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold text-chrome-white mb-4">
              Ready to improve performance?
            </h3>
            <p className="text-steel-gray mb-6 max-w-2xl mx-auto">
              Contact us to find out whether this kit fits your car
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="performance" size="xl" onClick={scrollToContact}>
                Contact us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link to="/piese">
                  See all parts
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default KitDetails;
