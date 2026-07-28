import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Background() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-background pointer-events-none">
      {/* Noise overlay */}
      <div className="absolute inset-0 bg-noise z-10 opacity-30"></div>
      
      {/* Dynamic blurred spheres */}
      <motion.div
        animate={{
          x: mousePosition.x - 300,
          y: mousePosition.y - 300,
        }}
        transition={{ type: 'spring', damping: 40, stiffness: 50, mass: 2 }}
        className="absolute w-[600px] h-[600px] rounded-full bg-accent-purple/5 blur-[120px] mix-blend-screen"
      />
      <motion.div
        animate={{
          x: mousePosition.x * -0.2 + window.innerWidth * 0.8,
          y: mousePosition.y * -0.2 + window.innerHeight * 0.5,
        }}
        transition={{ type: 'spring', damping: 50, stiffness: 20 }}
        className="absolute w-[800px] h-[800px] rounded-full bg-accent-blue/5 blur-[150px] mix-blend-screen"
      />
      <motion.div
        animate={{
          x: mousePosition.x * 0.1 + window.innerWidth * 0.2,
          y: mousePosition.y * 0.1 + window.innerHeight * 0.8,
        }}
        transition={{ type: 'spring', damping: 60, stiffness: 10 }}
        className="absolute w-[500px] h-[500px] rounded-full bg-accent-teal/5 blur-[100px] mix-blend-screen"
      />
    </div>
  );
}
