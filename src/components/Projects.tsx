import { useEffect, useState } from "react";
import { PROJECTS, type CarProject } from "@/data/projects";

const Projects = () => {
  const [openId, setOpenId] = useState<string | null>(null);
  const [photo, setPhoto] = useState(0);
  const open = PROJECTS.find((project) => project.id === openId) ?? null;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenId(null);
      if (event.key === "ArrowRight") {
        setPhoto((index) => (index + 1) % open.images.length);
      }
      if (event.key === "ArrowLeft") {
        setPhoto((index) => (index - 1 + open.images.length) % open.images.length);
      }
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const show = (project: CarProject) => {
    setPhoto(0);
    setOpenId(project.id);
  };

  return (
    <section
      id="proiecte"
      className="border-t border-white/10"
    >
      <div className="max-w-[1100px] mx-auto px-5 md:px-10 py-20 md:py-[110px] text-center">
        <div className="font-mono text-[12px] tracking-[0.28em] text-demo-accent uppercase mb-4">
          Portfolio
        </div>
        <h2 className="font-display font-bold text-[36px] md:text-[52px] uppercase leading-[1.05]">
          Projects
        </h2>
        <p className="max-w-[620px] mx-auto mt-[22px] text-lg leading-relaxed text-demo-muted">
          Cars we have modified — from street builds to race cars. Every new
          project is added to this list.
        </p>

        {PROJECTS.length === 0 ? (
          <p className="mt-14 text-demo-dim">
            No projects added yet.
          </p>
        ) : (
          <div className="mt-14 flex flex-col gap-6">
            {PROJECTS.map((project, index) => (
              <article
                key={project.id}
                className="border border-white/10 bg-demo-surface grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => show(project)}
                  className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[360px] bg-[#0e0e10] text-left group"
                >
                  <img
                    src={project.images[0]?.src}
                    alt={project.images[0]?.alt ?? project.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
                <div className="p-8 md:p-10 flex flex-col items-center text-center">
                  <div className="flex items-center justify-center gap-4 w-full">
                    <span className="font-mono text-[12px] tracking-[0.18em] text-demo-accent uppercase">
                      {project.category}
                    </span>
                    <span className="font-mono text-[12px] text-demo-dim">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-[32px] md:text-[40px] uppercase leading-none mt-4">
                    {project.name}
                  </h3>
                  <p className="mt-4 text-[16px] leading-relaxed text-demo-muted">
                    {project.summary}
                  </p>
                  <ul className="mt-6 flex flex-col items-center gap-2.5">
                    {project.work.map((item) => (
                      <li
                        key={item}
                        className="flex items-center justify-center gap-3 text-[14.5px] text-[#D6D6D8]"
                      >
                        <span className="w-1.5 h-1.5 bg-demo-accent shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => show(project)}
                    className="mt-8 font-semibold text-[14px] text-white"
                  >
                    View project →
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[110] bg-black/75 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setOpenId(null)}
        >
          <div
            className="animate-popin w-full max-w-[980px] max-h-[90vh] overflow-y-auto bg-demo-surface border border-white/10"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
          >
            <div className="relative aspect-[16/9] bg-[#0e0e10]">
              <img
                src={open.images[photo]?.src}
                alt={open.images[photo]?.alt ?? open.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
              {open.images.length > 1 && (
                <>
                  <button
                    type="button"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 text-white"
                    aria-label="Previous photo"
                    onClick={() =>
                      setPhoto(
                        (index) =>
                          (index - 1 + open.images.length) % open.images.length
                      )
                    }
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/60 text-white"
                    aria-label="Next photo"
                    onClick={() =>
                      setPhoto((index) => (index + 1) % open.images.length)
                    }
                  >
                    →
                  </button>
                </>
              )}
            </div>
            {open.images.length > 1 && (
              <div className="flex gap-2 p-3 border-b border-white/10 overflow-x-auto">
                {open.images.map((image, index) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setPhoto(index)}
                    className={`shrink-0 w-20 h-14 border ${
                      index === photo
                        ? "border-demo-accent"
                        : "border-white/15 opacity-70"
                    }`}
                    aria-label={`Photo ${index + 1}`}
                  >
                    <img
                      src={image.src}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
            <div className="p-7 md:p-9 text-center">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="font-mono text-[12px] tracking-[0.18em] text-demo-accent uppercase">
                    {open.category}
                  </div>
                  <h3
                    id="project-title"
                    className="font-display font-bold text-[32px] md:text-[40px] uppercase leading-none mt-2"
                  >
                    {open.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenId(null)}
                  className="text-[#5A5A60] hover:text-white text-lg"
                  aria-label="Close project"
                >
                  ✕
                </button>
              </div>
              <p className="mt-4 max-w-[640px] mx-auto text-[16px] leading-relaxed text-demo-muted">
                {open.summary}
              </p>
              <ul className="mt-6 flex flex-col items-center gap-2.5">
                {open.work.map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-center gap-3 text-[14.5px] text-[#D6D6D8]"
                  >
                    <span className="w-1.5 h-1.5 bg-demo-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
