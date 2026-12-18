import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "@/assets/drosu-wordmark.png";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#capabilities" },
  { name: "Projects", href: "#proiecte" },
  { name: "Video", href: "#videos" },
];

const Header = () => {
  const [activeId, setActiveId] = useState("home");
  const location = useLocation();
  const navigate = useNavigate();
  const onHome = location.pathname === "/";

  useEffect(() => {
    if (!onHome) return;
    const links = navItems.map((n) => n.href.replace("#", ""));
    let raf = 0;

    const spy = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const header = document.querySelector("header");
        const line = (header?.getBoundingClientRect().bottom ?? 120) + 24;
        let next: string | null = null;
        let bestTop = -Infinity;
        for (const id of links) {
          const el = document.getElementById(id);
          if (!el) continue;
          const t = el.getBoundingClientRect().top;
          if (t <= line && t > bestTop) {
            bestTop = t;
            next = id;
          }
        }
        if (next) setActiveId(next);
      });
    };

    window.addEventListener("scroll", spy, true);
    window.addEventListener("resize", spy);
    spy();
    return () => {
      window.removeEventListener("scroll", spy, true);
      window.removeEventListener("resize", spy);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [onHome]);

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    if (!onHome) {
      navigate(`/${href}`);
      return;
    }
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <header className="sticky top-0 z-50 bg-demo-bg border-b border-white/10">
      <nav className="max-w-[1280px] mx-auto px-5 pt-4 pb-3 flex flex-col items-center gap-3">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("#home");
          }}
          className="flex items-center"
        >
          <img
            src={logo}
            alt="DROSU Engineering"
            className="h-auto w-[200px] sm:w-[250px]"
          />
        </a>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-8 text-[15px] tracking-[0.01em]">
          {navItems.map((item) => {
            const id = item.href.replace("#", "");
            const active = activeId === id;
            return (
              <a
                key={item.name}
                href={item.href}
                className={`nav-link ${active ? "text-white font-medium" : "text-demo-muted"}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.href);
                }}
              >
                {item.name}
              </a>
            );
          })}
          <a
            href="#contact"
            className="btn-fill bg-white text-demo-bg font-semibold text-[14px] px-5 py-2"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#contact");
            }}
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
