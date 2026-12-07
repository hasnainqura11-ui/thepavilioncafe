import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { CAFE_IMAGES } from '../data/cafeData';

interface AnimatedCoffeeShowcaseProps {
  alt?: string;
  size?: 'hero' | 'compact';
}

export const AnimatedCoffeeShowcase: React.FC<AnimatedCoffeeShowcaseProps> = ({
  alt = 'The Pavilion Cafe freshly brewed espresso and roasted coffee beans',
  size = 'hero',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Smooth spring physics so scroll rotation & parallax feel fluid like a looping video/GIF
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.4,
  });

  const scrollRotate = useTransform(smoothProgress, [0, 0.5, 1], [-8, 0, 14]);
  const scrollY = useTransform(smoothProgress, [0, 1], [-18, 26]);
  const scrollScale = useTransform(smoothProgress, [0, 0.5, 1], [0.96, 1.03, 0.95]);
  const beanOrbitRotate = useTransform(smoothProgress, [0, 1], [0, 48]);

  const dimensions =
    size === 'hero'
      ? 'w-72 h-72 sm:w-96 sm:h-96'
      : 'w-44 h-44 sm:w-52 sm:h-52';

  return (
    <div
      ref={containerRef}
      className={`relative ${dimensions} flex items-center justify-center select-none`}
    >
      {/* Warm Breathing Caramel Aura */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.09, 1],
          opacity: [0.65, 0.95, 0.65],
        }}
        transition={{
          duration: 3.8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute inset-3 rounded-full bg-radial from-[#FAF0DD] via-[#E4BA7C]/45 to-transparent blur-2xl pointer-events-none"
      />

      {/* Orbiting Floating Coffee Beans Ring (Scroll + Continuous Loop) */}
      <motion.div
        aria-hidden="true"
        style={{ rotate: beanOrbitRotate }}
        className="absolute -inset-4 pointer-events-none"
      >
        <motion.svg
          viewBox="0 0 320 320"
          className="w-full h-full opacity-65 text-[#4A2210]"
          animate={{ rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        >
          <g fill="currentColor">
            <ellipse cx="42" cy="76" rx="9" ry="5.5" transform="rotate(-32 42 76)" />
            <ellipse cx="282" cy="96" rx="8" ry="5" transform="rotate(28 282 96)" />
            <ellipse cx="268" cy="244" rx="9.5" ry="5.5" transform="rotate(-20 268 244)" />
            <ellipse cx="56" cy="238" rx="8.5" ry="5" transform="rotate(42 56 238)" />
            <ellipse cx="162" cy="14" rx="7.5" ry="4.5" transform="rotate(12 162 14)" />
          </g>
        </motion.svg>
      </motion.div>

      {/* Rising Animated Steam Wisps */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 inset-x-0 flex justify-center gap-4 z-20"
      >
        {[0, 0.9, 1.8].map((delay, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 18, scaleX: 0.9 }}
            animate={{
              opacity: [0, 0.55, 0.25, 0],
              y: [22, -14, -36, -56],
              x: [0, idx % 2 === 0 ? 7 : -7, idx % 2 === 0 ? -5 : 5, 0],
              scaleX: [0.85, 1.15, 0.95, 1.2],
            }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              delay,
              ease: 'easeOut',
            }}
            className="w-4 h-14 rounded-full bg-gradient-to-t from-[#FBF3E6]/65 via-[#FBF3E6]/35 to-transparent blur-[5px]"
          />
        ))}
      </div>

      {/* Scroll-Linked + Continuous Levitating Espresso Cup */}
      <motion.div
        style={{
          y: scrollY,
          rotate: scrollRotate,
          scale: scrollScale,
        }}
        className="relative w-full h-full z-10"
      >
        <motion.div
          animate={{
            y: [0, -9, 0, 5, 0],
            rotate: [-2.2, 2.2, -1.5, 1.8, -2.2],
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative w-full h-full rounded-full overflow-hidden shadow-[0_26px_52px_-16px_rgba(74,34,16,0.42)] border-4 border-[#F4E4C8]/80"
        >
          <img
            src={CAFE_IMAGES.heroCoffee}
            alt={alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-[1.04]"
          />
          {/* Subtle animated golden crema light shimmer */}
          <motion.div
            aria-hidden="true"
            animate={{
              x: ['-120%', '140%'],
              opacity: [0, 0.28, 0],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              repeatDelay: 2,
              ease: 'easeInOut',
            }}
            className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-[#FFF7E8]/55 to-transparent -skew-x-12 pointer-events-none"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};
