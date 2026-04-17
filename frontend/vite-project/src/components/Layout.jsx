import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Layout({ children }) {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    // Generate random stars for the background
    const newStars = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: `${Math.random() * 3}px`,
      duration: `${Math.random() * 10 + 10}s`,
      delay: `${Math.random() * 10}s`,
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden mesh-gradient">
      {/* Star Field Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {stars.map((star) => (
          <div
            key={star.id}
            className="star"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              animationDuration: star.duration,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      {/* Glass Overlay for Depth */}
      <div className="absolute inset-0 bg-white/5 dark:bg-black/20 pointer-events-none z-1" />

      {/* Main Content */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {children}
        </motion.div>
      </main>

      {/* Decorative Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-pulse-slow pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px] animate-pulse-slow animation-delay-2000 pointer-events-none z-0" />
    </div>
  );
}
