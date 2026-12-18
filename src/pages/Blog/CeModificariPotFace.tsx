import { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";

const modificari = [
  {
    title: "Sport intake kit",
    description:
      "Improves airflow to the engine, for faster response and more power.",
    benefits: ["Faster response", "More power", "Sport sound"],
  },
  {
    title: "Sport exhaust",
    description:
      "Reduces exhaust restriction, improving performance and giving a distinctive sound.",
    benefits: ["More performance", "Sport sound", "Better efficiency"],
  },
  {
    title: "Sport suspension",
    description:
      "Sport springs and dampers for better handling and high-speed stability.",
    benefits: ["Better handling", "More stability", "Tuned comfort"],
  },
  {
    title: "Performance intercooler",
    description:
      "Cools intake air more effectively, for more power and efficiency.",
    benefits: ["More power", "Better efficiency", "Reliability"],
  },
  {
    title: "Turbo upgrade",
    description:
      "A larger or optimized turbocharger for a significant power increase.",
    benefits: ["Much more power", "Better response", "Stronger performance"],
  },
];

const faqItems = [
  {
    question: "What modifications can I make to my car?",
    answer:
      "You can fit a sport intake kit, exhaust systems, sport suspension, a performance intercooler, turbo upgrades and more. Each modification brings specific gains in performance, handling or sound.",
  },
  {
    question: "Do modifications affect fuel consumption?",
    answer:
      "It depends on the modification. Some can improve efficiency, such as a well-matched intake, while others can increase consumption, such as aggressive turbo upgrades. We help you choose a balanced set of changes.",
  },
  {
    question: "How much do performance modifications cost?",
    answer:
      "Prices range from about 450 RON for a simple intake kit to several thousand RON for complex work. Tell us your budget and we will say which modifications make sense.",
  },
  {
    question: "Are the modifications legal in Romania?",
    answer:
      "Most modifications are legal if they meet RAR rules and pass the ITP inspection. We help you choose parts that comply with Romanian regulations and obtain the required approvals.",
  },
];

const publishedDate = "2024-01-15";
const modifiedDate = "2024-01-15";

const CeModificariPotFace = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-demo-bg text-white">
      <SEO
        title="What Modifications Can I Make to My Car - Complete Guide 2024 | DROSU Engineering"
        description="A complete guide to the performance modifications you can make to your car: intake kit, sport exhaust, suspension, intercooler and more."
        keywords="what modifications can I make to my car, car performance modifications, car modification guide, performance parts, legal car modifications romania"
        url="https://www.drosuengineering.com/blog/ce-modificari-pot-face"
        type="article"
        publishedTime={publishedDate}
        modifiedTime={modifiedDate}
        author="DROSU Engineering"
        section="Car guides"
        tags={["performance modifications", "car guide", "tuning", "performance parts"]}
        faqSchema={faqItems}
        breadcrumbs={[
          { name: "Blog", url: "/#blog" },
          { name: "What Modifications Can I Make", url: "/blog/ce-modificari-pot-face" },
        ]}
        isLocalBusiness={false}
      />
      <Header />

      <main className="max-w-[800px] mx-auto px-5 md:px-10 pt-12 pb-20 md:pb-[110px]">
        <Breadcrumbs
          items={[
            { name: "Blog", url: "/#blog" },
            { name: "What Modifications Can I Make", url: "/blog/ce-modificari-pot-face" },
          ]}
        />

        <article>
          <div className="font-mono text-[12px] tracking-[0.28em] text-demo-accent uppercase mb-4">
            Car guide
          </div>
          <h1 className="font-display font-bold text-[36px] md:text-[48px] uppercase leading-[1.05] mb-5">
            What Modifications Can I Make to My Car — Complete Guide
          </h1>
          <p className="text-lg leading-relaxed text-demo-muted mb-6">
            Discover the most popular performance modifications you can make
            to your car, and how they help you get the results you want.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-sm text-demo-dim font-mono tracking-wide mb-12">
            <span>
              Published:{" "}
              {new Date(publishedDate).toLocaleDateString("en-GB")}
            </span>
            <span className="text-white/20">·</span>
            <span>DROSU Engineering</span>
          </div>

          <div className="border-l-2 border-demo-accent bg-demo-surface p-6 mb-12">
            <p className="text-[17px] leading-relaxed text-demo-muted">
              <span className="text-white font-semibold">Short answer:</span>{" "}
              You can make a range of performance modifications, including a
              sport intake kit, exhaust systems, sport suspension, a
              performance intercooler and turbo upgrades. Each one brings
              specific gains in performance, handling or sound. Plan the
              changes around your car and your goals.
            </p>
          </div>

          <p className="text-[17px] leading-relaxed text-demo-muted mb-12">
            If you care about performance and want to improve your car, there
            are many modifications you can make. This guide covers the most
            popular performance upgrades for street and race cars.
          </p>

          <h2 className="font-display font-bold text-[28px] md:text-[34px] uppercase leading-none mb-8">
            Top 5 performance modifications
          </h2>

          <div className="space-y-5 mb-14">
            {modificari.map((modificare, index) => (
              <div
                key={modificare.title}
                className="border border-white/10 bg-demo-surface p-6 md:p-8"
              >
                <div className="flex items-start gap-5">
                  <span className="font-mono text-[13px] text-demo-accent shrink-0 pt-1">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-[22px] uppercase mb-2">
                      {modificare.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-demo-dim mb-4">
                      {modificare.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {modificare.benefits.map((benefit) => (
                        <span
                          key={benefit}
                          className="font-mono text-[11px] tracking-[0.08em] uppercase text-demo-muted border border-white/10 px-3 py-1.5"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h2 className="font-display font-bold text-[28px] md:text-[34px] uppercase leading-none mb-6">
            How to choose the right modifications
          </h2>
          <p className="text-[17px] leading-relaxed text-demo-muted mb-5">
            The right modifications depend on a few factors:
          </p>
          <ul className="space-y-4 mb-14 text-[16px] leading-relaxed text-demo-muted">
            <li className="flex gap-3">
              <span className="text-demo-accent shrink-0">→</span>
              <span>
                <span className="text-white font-medium">Your goal:</span>{" "}
                Do you want more power, better handling, or a sportier sound?
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-demo-accent shrink-0">→</span>
              <span>
                <span className="text-white font-medium">Your budget:</span>{" "}
                Modifications range from a few hundred to several thousand RON.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="text-demo-accent shrink-0">→</span>
              <span>
                <span className="text-white font-medium">Legality:</span>{" "}
                Make sure the modifications meet RAR rules and pass the ITP.
              </span>
            </li>
          </ul>

          <h2 className="font-display font-bold text-[28px] md:text-[34px] uppercase leading-none mb-6">
            Why choose DROSU Engineering
          </h2>
          <p className="text-[17px] leading-relaxed text-demo-muted mb-14">
            At DROSU Engineering in Râmnicu Vâlcea, we help you choose the
            modifications that fit your car. With motorsport experience and
            attention to detail, we turn each vehicle into a performance car.
          </p>

          <h2 className="font-display font-bold text-[28px] md:text-[34px] uppercase leading-none mb-8">
            Frequently asked questions
          </h2>
          <div className="space-y-4 mb-14">
            {faqItems.map((faq) => (
              <div
                key={faq.question}
                className="border border-white/10 bg-demo-surface p-6"
              >
                <h3 className="font-display font-semibold text-[18px] uppercase mb-2">
                  {faq.question}
                </h3>
                <p className="text-[15px] leading-relaxed text-demo-dim">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden border border-white/10 bg-demo-surface px-6 py-12 md:px-10 text-center">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80px] h-1 bg-demo-accent" />
            <h3 className="font-display font-bold text-[28px] md:text-[34px] uppercase leading-none mb-4">
              Ready to modify your car?
            </h3>
            <p className="text-demo-muted max-w-[440px] mx-auto mb-8 leading-relaxed">
              Contact us and we will tell you which modifications fit your
              vehicle.
            </p>
            <div className="flex flex-col sm:flex-row gap-3.5 justify-center">
              <Link
                to="/#contact"
                className="btn-fill bg-white text-demo-bg font-semibold text-[15px] px-8 py-[15px]"
              >
                Contact us
              </Link>
              <Link
                to="/#services"
                className="btn-out border border-white/30 text-white font-semibold text-[15px] px-8 py-[15px]"
              >
                See the services
              </Link>
            </div>
          </div>
        </article>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row gap-4 justify-between">
          <Link
            to="/#blog"
            className="text-demo-muted hover:text-white transition-colors text-[15px]"
          >
            ← Back to blog
          </Link>
          <Link
            to="/blog/top-5-modificari-performanta"
            className="text-demo-muted hover:text-white transition-colors text-[15px]"
          >
            Top 5 modifications →
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CeModificariPotFace;
