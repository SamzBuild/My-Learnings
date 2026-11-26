import React from "react";
import { ArrowUpRight, Code2, PenTool, Search } from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    title: "Frontend Development",
    label: "Web experiences",
    detail: "Responsive websites",
    description: "Fast, responsive websites with thoughtful interactions that make every visit feel effortless.",
    icon: Code2,
  },
  {
    title: "Graphic Design",
    label: "Visual identity",
    detail: "Design that stands out",
    description: "Distinctive visual identities and polished creative that help your brand stand out everywhere.",
    icon: PenTool,
  },
  {
    title: "Local SEO",
    label: "Local visibility",
    detail: "Be found nearby",
    description: "Practical local search strategies that help nearby customers find and choose your business.",
    icon: Search,
  },
];

const Services = () => (
  <section id="services" className="bg-background px-4 py-24 md:py-32">
    <div className="mx-auto max-w-7xl">
      <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-accent mb-4 text-sm font-medium tracking-[0.2em] uppercase">
            What we do
          </p>
          <h2 className="text-primary max-w-2xl text-4xl leading-tight font-semibold md:text-6xl">
            Services built to move your brand <span className="text-accent">forward.</span>
          </h2>
        </div>
        <p className="text-primary/65 max-w-md text-base leading-7 md:text-lg">
          From the first impression to the first page of search, we help your
          business make a meaningful impact online.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {services.map(({ title, label, detail, description, icon: Icon }, index) => (
          <motion.article
            key={title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.12 }}
            className={`group relative flex aspect-[0.88] min-h-72 flex-col overflow-hidden rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 sm:p-6 ${index === 2 ? "border-white/10 bg-[#101113] text-white" : "border-black/5 bg-[#eef0f3] text-[#1b1d22]"}`}
          >
            {index === 2 && (
              <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,rgba(255,255,255,0.12),transparent_38%),linear-gradient(135deg,transparent_45%,rgba(255,255,255,0.05)_46%,transparent_47%)]" />
            )}
            <div className="relative flex items-center gap-2 text-xs font-medium">
              <Icon size={15} strokeWidth={2} />
              <span>{label}</span>
            </div>
            <div className="relative mt-auto">
              <p className={`mb-3 text-xs ${index === 2 ? "text-white/65" : "text-[#626873]"}`}>
                {description}
              </p>
              <h3 className="max-w-[18rem] text-2xl leading-tight font-semibold tracking-tight sm:text-[1.65rem]">
                {title}
              </h3>
              <div className={`mt-5 flex items-center justify-between border-t pt-4 text-xs ${index === 2 ? "border-white/15 text-white/70" : "border-black/10 text-[#626873]"}`}>
                <span>{detail}</span>
                <span className={`rounded-full p-2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${index === 2 ? "bg-white/10 text-white" : "bg-[#dfe3e8] text-[#30343b]"}`}>
                  <ArrowUpRight size={15} />
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
