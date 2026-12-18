import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import intake1 from "@/assets/kituri/kit_admisie1.jpg";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const Kits = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Performance Car Parts - DROSU Engineering"
        description="The full range of performance parts for cars: intake kits, exhaust, suspension and more. High quality and professional installation."
        keywords="performance car parts, intake kit, sport exhaust, sport suspension, tuning parts, drosu engineering"
        image="https://www.drosuengineering.com/src/assets/kituri/kit_admisie1.jpg"
        url="https://www.drosuengineering.com/piese"
        tags={["performance parts", "intake kit", "sport exhaust", "sport suspension", "tuning parts"]}
        isLocalBusiness={true}
      />
      <Header />

      <main className="pt-28 pb-20">
        <section className="container mx-auto px-6 max-w-4xl">
          <Breadcrumbs items={[{ name: "Performance parts", url: "/piese" }]} />

          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-performance-red/20 text-performance-red rounded-full text-sm font-semibold mb-4">
              Performance parts
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-chrome-white mb-4">
              The full parts range
            </h1>
            <p className="text-xl text-steel-gray max-w-3xl mx-auto">
              Performance parts for street and race cars.
              From intake kits to exhaust systems and sport suspension.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            <div className="bg-card border border-carbon-gray rounded-lg overflow-hidden hover:border-performance-red transition-all duration-300 group">
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={intake1} 
                  alt="Sport intake kit - performance filters and aluminium pipes" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  width={400}
                  height={300}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-chrome-white mb-2">Sport intake kit</h3>
                <p className="text-steel-gray mb-4">Improves airflow and engine response</p>
                <div className="flex items-center justify-between">
                  <span className="text-performance-orange font-bold">from 450 RON</span>
                  <Link to="/piese/kit-admisie" className="text-performance-red hover:text-chrome-white transition-colors">
                    See details →
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-card border border-carbon-gray rounded-lg overflow-hidden opacity-60">
              <div className="aspect-[4/3] bg-gradient-to-br from-carbon-gray to-carbon-black flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-performance-red/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-performance-red text-2xl">🔧</span>
                  </div>
                  <h4 className="text-chrome-white font-semibold">Exhaust kit</h4>
                  <p className="text-steel-gray text-sm">Coming soon</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-chrome-white mb-2">Sport exhaust kit</h3>
                <p className="text-steel-gray mb-4">A complete exhaust system for maximum performance</p>
                <div className="flex items-center justify-between">
                  <span className="text-steel-gray">In development</span>
                  <span className="text-steel-gray">Soon</span>
                </div>
              </div>
            </div>

            <div className="bg-card border border-carbon-gray rounded-lg overflow-hidden opacity-60">
              <div className="aspect-[4/3] bg-gradient-to-br from-carbon-gray to-carbon-black flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-performance-red/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-performance-red text-2xl">⚙️</span>
                  </div>
                  <h4 className="text-chrome-white font-semibold">Sport suspension</h4>
                  <p className="text-steel-gray text-sm">Coming soon</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-chrome-white mb-2">Sport suspension</h3>
                <p className="text-steel-gray mb-4">Springs and dampers for better handling</p>
                <div className="flex items-center justify-between">
                  <span className="text-steel-gray">In development</span>
                  <span className="text-steel-gray">Soon</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-steel-gray space-y-4 mb-12">
            <h2 className="text-2xl font-semibold text-chrome-white text-center">Why choose our parts?</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <li className="flex items-start"><span className="w-2 h-2 bg-performance-red rounded-full mt-2 mr-3"></span>High quality and durability</li>
              <li className="flex items-start"><span className="w-2 h-2 bg-performance-red rounded-full mt-2 mr-3"></span>Professional workshop installation</li>
              <li className="flex items-start"><span className="w-2 h-2 bg-performance-red rounded-full mt-2 mr-3"></span>Full warranty on every part</li>
              <li className="flex items-start"><span className="w-2 h-2 bg-performance-red rounded-full mt-2 mr-3"></span>Testing and checks after installation</li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/#contact">
              <Button variant="performance" size="xl">
                Request a quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
            <Link to="/" onClick={() => window.scrollTo(0, 0)}>
              <Button variant="outline" size="xl" className="border-chrome-white text-chrome-white hover:bg-chrome-white hover:text-carbon-black">
                Back
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Kits;
