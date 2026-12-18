import { Link } from "react-router-dom";

const blogPosts = [
  {
    num: "01",
    title: "Top 5 performance modifications",
    description:
      "The most effective upgrades for your car — from an intake kit to aero, with prices and benefits.",
    link: "/blog/top-5-modificari-performanta",
    date: "15 Jan 2025",
  },
  {
    num: "02",
    title: "What modifications can I make?",
    description:
      "A complete guide to street and race performance modifications — what is worth it, what is legal, and how to choose.",
    link: "/blog/ce-modificari-pot-face",
    date: "15 Jan 2024",
  },
];

const Blog = () => {
  return (
    <section
      id="blog"
      className="max-w-[1280px] mx-auto px-5 md:px-10 py-20 md:py-[110px]"
    >
      <div className="font-mono text-[12px] tracking-[0.28em] text-demo-accent uppercase mb-4">
        Blog & guides
      </div>
      <h2 className="font-display font-bold text-[36px] md:text-[52px] uppercase leading-[1.05] max-w-[640px]">
        Car tuning guides
      </h2>
      <p className="max-w-[620px] mt-[22px] text-lg leading-relaxed text-demo-muted">
        Clear information on performance modifications — what is worth it, in
        what order, and what fits your car.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-14">
        {blogPosts.map((post) => (
          <Link
            key={post.link}
            to={post.link}
            className="group border border-white/10 bg-demo-surface p-8 md:p-[38px_34px] flex flex-col transition-colors duration-200 hover:border-demo-accent/50"
          >
            <div className="flex items-center justify-between mb-5">
              <span className="font-mono text-[13px] text-demo-accent">
                {post.num}
              </span>
              <span className="font-mono text-[11px] tracking-[0.12em] text-demo-dim uppercase">
                {post.date}
              </span>
            </div>
            <h3 className="font-display font-semibold text-[24px] uppercase mb-3 group-hover:text-white transition-colors">
              {post.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-demo-dim flex-grow">
              {post.description}
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-semibold text-[14px] text-white">
              Read the article
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Blog;
