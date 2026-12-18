import { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import Breadcrumbs from "@/components/Breadcrumbs";

const modifications = [
  {
    rank: 1,
    title: "Sport intake kit",
    description:
      "One of the most effective upgrades for increasing engine power.",
    benefits: [
      "10-15% more power",
      "Faster throttle response",
      "Distinctive sport sound",
      "Relatively simple install",
    ],
    price: "from 450 RON",
    link: "/piese/kit-admisie",
  },
  {
    rank: 2,
    title: "Sport exhaust",
    description:
      "Optimizes exhaust flow for better performance and sound.",
    benefits: [
      "8-12% more power",
      "Weight reduction",
      "Authentic sport sound",
      "Greater durability",
    ],
    price: "from 800 RON",
  },
  {
    rank: 3,
    title: "Sport suspension upgrade",
    description:
      "Improves handling and stability for stronger performance in corners.",
    benefits: [
      "30-40% better handling",
      "More stability",
      "Less body roll",
      "Tuned comfort",
    ],
    price: "from 2000 RON",
    link: "/servicii/suspensie-sport",
  },
  {
    rank: 4,
    title: "Performance intercooler",
    description:
      "Cools intake air for higher density and more power.",
    benefits: [
      "15-20% more power",
      "Thermal stability",
      "Greater reliability",
      "Consistent performance",
    ],
    price: "from 1200 RON",
  },
  {
    rank: 5,
    title: "Aerodynamic optimization",
    description:
      "Aero parts for stability and efficiency at high speed.",
    benefits: [
      "More stability",
      "5-8% lower consumption",
      "Optimized downforce",
      "Distinctive sport look",
    ],
    price: "from 1200 RON",
    link: "/servicii/optimizare-aerodinamica",
  },
];

const faqItems = [
  {
    question: "What is the most effective modification for beginners?",
    answer:
      "A sport intake kit is ideal for beginners — it offers a clear power gain, a relatively simple install and an accessible price. It is a strong first step into tuning.",
  },
  {
    question: "Can I combine several modifications for better results?",
    answer:
      "Yes. The modifications complement each other. An intake kit combined with an exhaust and an intercooler can add up to 40-50% power. Plan the upgrades so the parts work together.",
  },
  {
    question: "Do modifications affect the car warranty?",
    answer:
      "Yes, most modifications can affect the factory warranty. We warranty our parts and services. Talk to the dealer before modifying the car, and keep the original parts.",
  },
  {
    question: "How much do all 5 modifications cost in total?",
    answer:
      "The total depends on the make and model, but for most cars the five main modifications cost between 5,000 and 8,000 RON. Complete packages are available for multiple modifications.",
  },
  {
    question: "Which modification offers the best price-to-performance ratio?",
    answer:
      "A sport intake kit offers the best price-to-performance ratio — for about 450-800 RON you get a 10-15% power gain. It is an excellent starting investment.",
  },
];

const tips = [
  {
    title: "Plan the modifications",
    text: "Start with simple changes, such as an intake kit, then move on to more complex upgrades.",
  },
  {
    title: "Get a proper plan",
    text: "Talk through the platform and the goals so the modifications fit the car.",
  },
  {
    title: "Keep the original parts",
    text: "Keep the original parts so you can return to the factory setup if needed.",
  },
  {
    title: "Regular maintenance",
    text: "After the modifications, keep up regular maintenance so performance stays consistent.",
  },
];

const Top5ModificariPerformanta = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-demo-bg text-white">
      <SEO
        title="Top 5 Car Performance Modifications - Complete Guide | DROSU Engineering"
        description="The five most effective performance modifications for your car. Intake kit, sport exhaust, suspension, intercooler and aerodynamic optimization. A complete guide with prices and benefits."
        keywords="top performance modifications, effective car modifications, intake kit, sport exhaust, sport suspension, intercooler, aerodynamic optimization, car tuning"
        url="https://www.drosuengineering.com/blog/top-5-modificari-performanta"
        publishedTime="2025-01-15T10:00:00+02:00"
        modifiedTime="2025-01-15T10:00:00+02:00"
        section="Blog"
        tags={[
          "performance modifications",
          "car tuning",
          "car upgrades",
          "car guides",
        ]}
        faqSchema={faqItems}
        breadcrumbs={[
          { name: "Blog", url: "/#blog" },
          {
            name: "Top 5 performance modifications",
            url: "/blog/top-5-modificari-performanta",
          },
        ]}
      />
      <Header />

      <main className="max-w-[800px] mx-auto px-5 md:px-10 pt-12 pb-20 md:pb-[110px]">
        <Breadcrumbs
          items={[
            { name: "Blog", url: "/#blog" },
            {
              name: "Top 5 performance modifications",
              url: "/blog/top-5-modificari-performanta",
            },
          ]}
        />

        <article>
          <div className="font-mono text-[12px] tracking-[0.28em] text-demo-accent uppercase mb-4">
            Performance guide
          </div>
          <h1 className="font-display font-bold text-[36px] md:text-[48px] uppercase leading-[1.05] mb-5">
            Top 5 performance modifications — complete guide
          </h1>
          <p className="text-lg leading-relaxed text-demo-muted mb-6">
            The most effective performance modifications for your car. From an
            intake kit to aerodynamic optimization, find the changes that match
            what you need.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-sm text-demo-dim font-mono tracking-wide mb-12">
            <span>Published: 15 January 2025</span>
            <span className="text-white/20">·</span>
            <span>DROSU Engineering</span>
          </div>

          <div className="border-l-2 border-demo-accent bg-demo-surface p-6 mb-12">
            <h2 className="font-display font-semibold text-[20px] uppercase mb-3">
              Which modifications are the most effective?
            </h2>
            <p className="text-[17px] leading-relaxed text-demo-muted">
              The most effective performance modifications are:{" "}
              <span className="text-white">Sport intake kit</span> (10-15% more
              power),{" "}
              <span className="text-white">Sport exhaust</span>{" "}
              (8-12% more power),{" "}
              <span className="text-white">Sport suspension upgrade</span>{" "}
              (30-40% better handling),{" "}
              <span className="text-white">Performance intercooler</span>{" "}
              (15-20% more power) and{" "}
              <span className="text-white">Aerodynamic optimization</span>{" "}
              (more stability and efficiency).
            </p>
          </div>

          <p className="text-[17px] leading-relaxed text-demo-muted mb-5">
            If you care about performance and want to improve your car, this
            guide covers the{" "}
            <span className="text-white">top 5 performance modifications</span>{" "}
            that offer the best price-to-performance ratio and clear results.
          </p>
          <p className="text-[17px] leading-relaxed text-demo-muted mb-14">
            Whether you drive a street car or a race car, these modifications
            help you get stronger performance, better handling and a more
            engaging drive.
          </p>

          <div className="space-y-5 mb-14">
            {modifications.map((mod) => (
              <div
                key={mod.rank}
                className="border border-white/10 bg-demo-surface p-6 md:p-8"
              >
                <div className="flex items-start gap-5">
                  <span className="font-mono text-[13px] text-demo-accent shrink-0 pt-1">
                    0{mod.rank}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h2 className="font-display font-semibold text-[22px] md:text-[26px] uppercase mb-2">
                      {mod.title}
                    </h2>
                    <p className="text-[15px] leading-relaxed text-demo-dim mb-5">
                      {mod.description}
                    </p>
                    <div className="mb-5">
                      <div className="font-mono text-[11px] tracking-[0.14em] text-demo-dim uppercase mb-3">
                        Benefits
                      </div>
                      <ul className="space-y-2">
                        {mod.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex gap-3 text-[15px] text-demo-muted"
                          >
                            <span className="text-demo-accent shrink-0">→</span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-white/10">
                      <span className="font-mono text-[14px] text-demo-accent tracking-wide">
                        {mod.price}
                      </span>
                      {mod.link && (
                        <Link
                          to={mod.link}
                          className="text-[14px] font-semibold text-white hover:text-demo-accent transition-colors"
                        >
                          See details →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h2 className="font-display font-bold text-[28px] md:text-[34px] uppercase leading-none mb-8">
            Tips for the right modifications
          </h2>
          <div className="space-y-4 mb-14">
            {tips.map((tip) => (
              <div
                key={tip.title}
                className="border border-white/10 bg-demo-surface p-6"
              >
                <h3 className="font-display font-semibold text-[18px] uppercase mb-2">
                  {tip.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-demo-dim">
                  {tip.text}
                </p>
              </div>
            ))}
          </div>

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
              Ready to improve performance?
            </h3>
            <p className="text-demo-muted max-w-[440px] mx-auto mb-8 leading-relaxed">
              Contact us for a quote on the modifications that fit your car.
            </p>
            <div className="flex flex-col sm:flex-row gap-3.5 justify-center">
              <Link
                to="/#contact"
                className="btn-fill bg-white text-demo-bg font-semibold text-[15px] px-8 py-[15px]"
              >
                Contact us
              </Link>
              <Link
                to="/#blog"
                className="btn-out border border-white/30 text-white font-semibold text-[15px] px-8 py-[15px]"
              >
                Back to blog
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
            to="/blog/ce-modificari-pot-face"
            className="text-demo-muted hover:text-white transition-colors text-[15px]"
          >
            What modifications can I make →
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Top5ModificariPerformanta;
