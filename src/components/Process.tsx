const steps = [
  {
    num: "01",
    title: "Baseline & goals",
    desc: "Dyno pull, inspection and a target spec.",
  },
  {
    num: "02",
    title: "Plan & parts",
    desc: "A staged build sheet — no parts that contradict each other.",
  },
  {
    num: "03",
    title: "Build & fabrication",
    desc: "In-house assembly, fabrication and ECU calibration.",
  },
  {
    num: "04",
    title: "Verify & handoff",
    desc: "Final dyno, data and a shakedown you can trust.",
  },
];

const Process = () => {
  return (
    <section id="process" className="border-t border-white/10 bg-demo-deep">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-20 md:py-[110px] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        <div>
          <div className="font-mono text-[12px] tracking-[0.28em] text-demo-accent uppercase mb-4">
            How we work
          </div>
          <h2 className="font-display font-bold text-[36px] md:text-[52px] uppercase leading-[1.05]">
            From baseline
            <br />
            to finished build
          </h2>
          <p className="mt-5 max-w-[460px] text-[17px] leading-relaxed text-demo-muted">
            Tell us the platform and the goals. We map a clear path — measure,
            plan, build, verify.
          </p>
        </div>
        <div className="flex flex-col">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`flex gap-[22px] py-[22px] ${
                i < steps.length - 1 ? "border-b border-white/10" : ""
              }`}
            >
              <span className="font-mono text-demo-accent text-sm shrink-0">
                {step.num}
              </span>
              <div>
                <div className="font-display font-semibold text-[20px] uppercase">
                  {step.title}
                </div>
                <p className="text-sm text-demo-dim mt-1">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
