import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Capabilities from "@/components/Capabilities";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Videos from "@/components/Videos";
import CtaBand from "@/components/CtaBand";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace("#", "");
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    }
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-demo-bg text-white">
      <SEO
        title="DROSU Engineering - Performance Workshop | Street and Race Hardware"
        description="Hardware modifications for street and race cars. Three years in motorsport, dyno-verified builds, and custom race projects."
        keywords="performance car modifications, street car tuning, race car builds, ecu remap, drosu engineering"
        image="https://www.drosuengineering.com/src/assets/workshop-interior.jpg"
        url="https://www.drosuengineering.com"
        tags={[
          "car performance",
          "tuning",
          "hardware tuning",
          "street cars",
          "race cars",
          "car modifications",
        ]}
        isLocalBusiness={true}
      />
      <Header />
      <Hero />
      <Capabilities />
      <Process />
      <Projects />
      <Videos />
      <CtaBand />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
