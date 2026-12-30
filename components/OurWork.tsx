import React from "react";
import { ArrowRight, ExternalLink } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  accentLabel: string;
  url: string;
  featured: boolean;
}

const projects: Project[] = [
  {
    id: "serendipity",
    title: "Serendipity — Handmade Products Storefront",
    category: "E-commerce",
    description:
      "A storefront concept crafted for artisan and handmade goods, pairing tactile product presentation with a clean shopping flow to turn casual browsers into buyers.",
    image: "/serendipity-demo.png",
    imageAlt: "Serendipity handmade products e-commerce website preview",
    accentLabel: "ARTISAN STOREFRONT",
    url: "https://serendipity-ivory.vercel.app/",
    featured: false,
  },
  {
    id: "the-heaven-palace",
    title: "The Heaven Palace — Premium Bakery",
    category: "Business Websites",
    description:
      "An editorial bakery experience built to make pastries, cakes, and signature bakes look irresistible on mobile while guiding visitors straight toward orders and visits.",
    image: "/heaven-palace-demo.png",
    imageAlt: "The Heaven Palace premium bakery website preview",
    accentLabel: "BAKERY SHOWCASE",
    url: "https://the-heaven-palace.vercel.app/",
    featured: false,
  },
];

export default function OurWork() {
  return (
    <section
      id="work"
      className="relative bg-[#07090e] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden text-slate-100 border-t border-slate-900/50"
    >
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[350px] sm:w-[700px] h-[350px] sm:h-[700px] bg-gradient-to-tr from-pink-600/10 via-purple-600/10 to-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs font-semibold tracking-widest text-indigo-300 uppercase mb-4 shadow-sm">
            OUR WORK
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4 font-sans">
            Built to make brands stand out.
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-normal">
            Explore digital experiences designed to look sharp, feel effortless and turn attention into action.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <article
              key={project.id}
              className={`group relative bg-slate-900/60 rounded-2xl border border-slate-800/80 overflow-hidden hover:border-purple-500/50 transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                project.featured ? "md:col-span-2" : ""
              }`}
            >
              {/* Stretches the demo link across the entire card without nesting <a> tags */}
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 z-10 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              >
                <span className="sr-only">Open {project.title} live demo</span>
              </a>

              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-800/80 bg-gradient-to-br from-slate-950 via-indigo-950/40 to-slate-900 flex items-center justify-center">
                <span className="text-xs font-mono tracking-[0.25em] text-slate-500 uppercase">
                  {project.accentLabel}
                </span>
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="eager"
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                )}
              </div>

              <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between">
                <div>
                  <span className="text-xs font-mono font-semibold text-indigo-400 uppercase tracking-widest">
                    {project.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-2 mb-3 group-hover:text-indigo-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-400 mb-6 font-normal leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-indigo-300 group-hover:underline w-fit">
                  <span>View Project</span>
                  <ExternalLink className="w-4 h-4 text-pink-400" aria-hidden="true" />
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-sm text-slate-400 mb-4 font-normal">Have a project in mind?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-xs sm:text-sm text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 shadow-lg shadow-indigo-500/25 transition-all duration-200"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
