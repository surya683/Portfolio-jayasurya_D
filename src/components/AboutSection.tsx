import { motion } from "framer-motion";
import { GraduationCap, Target } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding gradient-bg">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
            About <span className="glow-text">Me</span>
          </h2>
          <p className="text-muted-foreground text-center mb-12">Get to know me better</p>

          <div className="grid md:grid-cols-2 gap-6">

            {/* Education Card */}
            <div className="p-8 rounded-xl border border-white/10 bg-white/5 
              transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer">

              <GraduationCap className="text-primary mb-4" size={32} />

              <h3 className="text-lg font-semibold mb-4">Education</h3>

              <ul className="space-y-3 text-muted-foreground leading-relaxed">

                <li>
                  <strong>B.Tech in Information Technology</strong><br />
                  Tirumala Engineering College (TEC) | 2020 – 2024 | GPA: 7.65
                </li>

                <li>
                  <strong>Intermediate (MPC)</strong><br />
                  Sri Chaitanya Junior College | 2018 – 2020 | GPA: 8.02
                </li>

                <li>
                  <strong>Secondary Education (SSC)</strong><br />
                  Swami High School | 2018 | GPA: 9.5
                </li>

              </ul>

            </div>

            {/* Career Objective Card */}
            <div className="p-8 rounded-xl border border-white/10 bg-white/5 
              transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer">
              <Target className="text-secondary mb-4" size={32} />
              <h3 className="text-lg font-semibold mb-3">Career Objective</h3>
              <p className="text-muted-foreground leading-relaxed">
                Seeking opportunities to apply my full-stack development skills in a dynamic environment.
              </p>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
