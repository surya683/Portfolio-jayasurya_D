import { motion } from "framer-motion";
import { Award } from "lucide-react";

const certs = [
  { title: "Microsoft PL-900", subtitle: "Power Platform Fundamentals" },
  { title: "Infosys Springboard", subtitle: "AI Foundation Certification" },
  { title: "Python Programming", subtitle: "Comprehensive Python Course" },
  { title: "APSCHE Internship", subtitle: "Python Development Internship" },
];

const CertificationsSection = () => {
  return (
    <section id="certifications" className="section-padding gradient-bg">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
            <span className="glow-text">Certifications</span>
          </h2>
          <p className="text-muted-foreground text-center mb-12">Credentials & achievements</p>

          <div className="grid sm:grid-cols-2 gap-5">
            {certs.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass-card-hover p-6 flex items-start gap-4"
              >
                <div className="p-2 rounded-lg bg-accent/10 text-accent shrink-0">
                  <Award size={22} />
                </div>
                <div>
                  <h3 className="font-semibold">{c.title}</h3>
                  <p className="text-muted-foreground text-sm">{c.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CertificationsSection;
