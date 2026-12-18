import logo from "@/assets/drosu-wordmark.png";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-demo-deep">
      <div className="max-w-[760px] mx-auto px-5 md:px-10 py-14 flex flex-col items-center text-center gap-8">
        <div>
          <img
            src={logo}
            alt="DROSU Engineering"
            className="h-auto w-[200px] mx-auto mb-[22px]"
          />
          <p className="text-sm leading-relaxed text-demo-dim max-w-[360px] mx-auto">
            Performance modifications for the street and custom race
            projects.
          </p>
        </div>
        <div>
          <div className="font-mono text-[11px] tracking-[0.16em] text-demo-dim uppercase mb-4">
            Navigation
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-[15px] text-demo-muted">
            <a href="/#capabilities" className="foot-link">
              About
            </a>
            <a href="/#proiecte" className="foot-link">
              Projects
            </a>
            <a href="/#videos" className="foot-link">
              Video
            </a>
            <a href="/#contact" className="foot-link">
              Contact
            </a>
            <a href="#contact" className="foot-link">
              Request a quote
            </a>
            <a
              href="https://www.youtube.com/@Drosu_Engineering"
              target="_blank"
              rel="noopener noreferrer"
              className="foot-link"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-5 border-t border-white/10 flex flex-col items-center gap-2 text-center text-[12px] text-demo-dim font-mono tracking-wide">
        <span>© 2026 Drosu Engineering. All rights reserved.</span>
        <span>Performance · Fabrication · Tuning</span>
      </div>
    </footer>
  );
};

export default Footer;
