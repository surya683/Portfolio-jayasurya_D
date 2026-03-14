import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Full Stack Developer Intern",
    company: "Cognifyz Technologies",
    period: "01-2026 to 02-2026",
    bullets: [
      "Built responsive web applications using React and Node.js with REST API integration",
      "Implemented user authentication and authorization with JWT tokens",
      "Collaborated with the team on code reviews and agile development practices",
      "Deployed full-stack applications with CI/CD pipelines",
    ],
  },
  {
    role: "Java Full Stack Training",
    company: "Codegnan",
    period: "02-2024 to 06-2024",
    bullets: [
      "Completed intensive training on Java, Spring Boot, and full-stack development",
      "Developed multiple projects applying OOP concepts and design patterns",
      "Gained hands-on experience with databases, REST APIs, and frontend frameworks",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding gradient-bg">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
            <span className="glow-text">Experience</span>
          </h2>
          <p className="text-muted-foreground text-center mb-12">Where I've worked and trained</p>

          <div className="space-y-6">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="glass-card-hover p-6 md:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0">
                    <Briefcase size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
                      <h3 className="text-lg font-semibold">{exp.role}</h3>
                      <span className="code-font text-xs text-primary">{exp.period}</span>
                    </div>
                    <p className="text-secondary text-sm mb-3">{exp.company}</p>
                    <ul className="space-y-2">
                      {exp.bullets.map((b, j) => (
                        <li key={j} className="text-muted-foreground text-sm flex gap-2">
                          <span className="text-accent mt-1 shrink-0">▹</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
