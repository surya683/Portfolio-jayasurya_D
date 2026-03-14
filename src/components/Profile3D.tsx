import { useState, useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

const Profile3D = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 800 }}
      className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 mx-auto mb-8 cursor-pointer"
    >
      {/* Outer glow ring */}
      <motion.div
        style={{ rotateX, rotateY }}
        animate={{ scale: hovered ? 1.05 : 1 }}
        transition={{ duration: 0.3 }}
        className="relative w-full h-full rounded-full"
      >
        {/* Animated glow border */}
        <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-primary via-secondary to-accent opacity-60 blur-md animate-pulse" />
        <div className="absolute -inset-0.5 rounded-full bg-gradient-to-br from-primary via-secondary to-accent opacity-80" />

        {/* Shadow layers for 3D depth */}
        <motion.div
          style={{
            rotateX: useTransform(rotateX, v => v * 0.3),
            rotateY: useTransform(rotateY, v => v * 0.3),
          }}
          className="absolute inset-2 rounded-full"
          animate={{
            boxShadow: hovered
              ? "0 25px 60px -10px hsl(var(--primary) / 0.5), 0 15px 30px -5px rgba(0,0,0,0.6)"
              : "0 15px 40px -10px hsl(var(--primary) / 0.3), 0 10px 20px -5px rgba(0,0,0,0.4)",
          }}
        />

        {/* Profile image */}
        <div className="absolute inset-1 rounded-full overflow-hidden border-2 border-background">
          <img
            src="\Profie.jpeg"
            alt="Dharmavarapu Jaya Surya"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Glass highlight overlay for 3D illusion */}
        <motion.div
          className="absolute inset-1 rounded-full"
          style={{
            background: useTransform(
              [x, y],
              ([latestX, latestY]) =>
                `radial-gradient(circle at ${50 + (latestX as number) * 60}% ${50 + (latestY as number) * 60}%, rgba(255,255,255,0.15) 0%, transparent 60%)`
            ),
          }}
        />
      </motion.div>

      {/* Floating particles */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-primary/40"
          style={{
            top: `${20 + i * 25}%`,
            left: i % 2 === 0 ? "-8%" : "100%",
          }}
          animate={{
            y: [0, -10, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 2 + i,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        />
      ))}
    </motion.div>
  );
};

export default Profile3D;
