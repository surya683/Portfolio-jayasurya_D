import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Frontend",
    color: "primary",
    skills: ["React", "HTML5", "CSS3", "JavaScript", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    color: "secondary",
    skills: ["Node.js", "Express.js", "Java", "Python"],
  },
  {
    title: "Databases",
    color: "accent",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Tools & Platforms",
    color: "primary",
    skills: ["Git", "GitHub", "Vercel", "VS Code", "Excel", "Power Platform"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding gradient-bg">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
            Tech <span className="glow-text">Stack</span>
          </h2>
          <p className="text-muted-foreground text-center mb-12">Technologies I work with</p>

          <div className="grid sm:grid-cols-2 gap-6">
            {skillGroups.map((group, i) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card-hover p-6"
              >
                <h3 className="text-lg font-semibold mb-4 glow-text">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="badge-glow">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
