import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

type Category = "All" | "Web" | "ML" | "Backend";

const projects: {
  title: string;
  description: string;
  tech: string[];
  category: Category[];
  github?: string;
  live?: string;
}[] = [
  {
    title: "Refurbished Car Price Prediction",
    description:
      "Machine learning model using Random Forest algorithm to predict refurbished car prices based on features like make, model, year, and mileage. Achieved high accuracy with feature engineering and hyperparameter tuning.",
    tech: ["Python", "Scikit-learn", "Pandas", "Random Forest"],
    category: ["ML"],
    github: "https://github.com/surya683/Final_Year_Project/tree/main/Car%20Price%20Prediction",
  },
  /*{
    title: "JC Mount – Freelance Website",
    description:
      "A modern React-based website designed and developed as a freelance project, deployed on Vercel with responsive design, smooth animations, and optimized performance.",
    tech: ["React", "Tailwind CSS", "Vercel"],
    category: ["Web"],
    github: "https://github.com/jayasurya",
    live: "https://jcmount.vercel.app",
  },*/
  {
    title: "House Price Prediction",
    description:
      "House price prediction involves forecasting the future price of a property based on various factors and market trends. This process can be achieved through several methods, including statistical analysis, machine learning, and economic modeling. Here’s an overview of key components involved in house price prediction:",
    tech: ["Python", "Excel", "Tkinter"],
    category: ["Backend"],
    github: "https://github.com/surya683/Bharatintern/tree/main/house_price_prediction",
  },
  {
    title: "Iris Flower Classification",
    description:
      "A machine learning project to classify iris flowers into different species based on their physical characteristics. Implemented using Python and scikit-learn.",
    tech: ["Python", "Scikit-learn", "Pandas"],
    category: ["ML"],
    github: "https://github.com/surya683/Bharatintern/tree/main/iris_classification",
  },
  {
    title: "Full Stack  Website",
    description:
      "A full-stack e-commerce website built with modern technologies, featuring a responsive design, user authentication, and seamless payment integration.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    category: ["Web", "Backend"],
  }
];

const filters: Category[] = ["All", "Web", "ML", "Backend"];

const ProjectsSection = () => {
  const [active, setActive] = useState<Category>("All");

  const filtered = active === "All" ? projects : projects.filter((p) => p.category.includes(active));

  return (
    <section id="projects" className="section-padding gradient-bg">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
            Featured <span className="glow-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-center mb-8">Things I've built</p>

          {/* Filters */}
          <div className="flex justify-center gap-3 mb-10 flex-wrap">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  active === f
                    ? "btn-primary"
                    : "text-muted-foreground border border-border hover:border-primary/30 hover:text-foreground"
                }`}
                aria-label={`Filter projects by ${f}`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <motion.div
                  key={p.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  whileHover={{ y: -4, rotateX: 2, rotateY: -2 }}
                  className="glass-card-hover p-6 flex flex-col"
                  style={{ perspective: 800 }}
                >
                  <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 flex-1">{p.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.tech.map((t) => (
                      <span key={t} className="badge-glow text-[11px]">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors"
                        aria-label={`${p.title} GitHub repository`}
                      >
                        <Github size={18} />
                      </a>
                    )}
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-accent transition-colors"
                        aria-label={`${p.title} live demo`}
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
