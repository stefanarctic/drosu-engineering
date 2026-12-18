const services = [
  {
    num: "01",
    title: "Street performance",
    desc: "Engine, exhaust, ECU, suspension, brakes and aero — tuned for real roads and repeatable results.",
  },
  {
    num: "02",
    title: "Chassis & handling",
    desc: "Geometry, coilovers, bushings and alignment set for confidence on the street or the track.",
  },
  {
    num: "03",
    title: "Race builds",
    desc: "Safety systems, lightweighting, powertrain and circuit-focused packaging, from a clean sheet.",
  },
];

const Services = () => {
  return (
    <section id="services" className="max-w-[1280px] mx-auto px-5 md:px-10 py-20 md:py-[110px]">
      <div className="font-mono text-[12px] tracking-[0.28em] text-demo-accent uppercase mb-4">
        What we do
      </div>
      <h2 className="font-display font-bold text-[36px] md:text-[52px] uppercase leading-[1.05] max-w-[640px]">
        Upgrades designed to work together
      </h2>
      <p className="max-w-[620px] mt-[22px] text-lg leading-relaxed text-demo-muted">
        Every build starts with a clear goal. We design upgrades that work
        together — not isolated parts that fight each other.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
        {services.map((s) => (
          <div
            key={s.num}
            className="card-do border border-white/10 bg-demo-surface p-8 md:p-[38px_34px]"
          >
            <div className="font-mono text-[13px] text-demo-accent mb-5">
              {s.num}
            </div>
            <div className="font-display font-semibold text-[24px] uppercase mb-3">
              {s.title}
            </div>
            <p className="text-[15px] leading-relaxed text-demo-dim">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
