"use client"; // Required for hooks like useRef, useInView, and useReducedMotion

import { motion, useReducedMotion, useInView, type Variants } from "framer-motion";
import { useRef, type ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "none";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  direction?: Direction;
  className?: string;
  // Use a union of the actual motion keys for better type safety
  as?: "div" | "section" | "li" | "article" | "span"; 
  once?: boolean;
  amount?: "some" | "all" | number; // Updated to match latest Framer Motion types
};

const offset = (direction: Direction, distance: number) => {
  switch (direction) {
    case "up": return { y: distance, x: 0 };
    case "down": return { y: -distance, x: 0 };
    case "left": return { y: 0, x: distance };
    case "right": return { y: 0, x: -distance };
    default: return { y: 0, x: 0 };
  }
};

export function Reveal({
  children,
  delay = 0,
  duration = 0.7,
  direction = "up",
  className,
  as = "div",
  once = true,
  amount = 0.05,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  
  // margin: "0px 0px -10% 0px" works well for triggering as the element enters the viewport
  const inView = useInView(ref, { once, amount });

  const variants: Variants = {
    hidden: shouldReduceMotion 
      ? { opacity: 0 } 
      : { opacity: 0, ...offset(direction, 24) },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { 
        duration, 
        delay, 
        ease: [0.22, 1, 0.36, 1] 
      },
    },
  };

  // Dynamically select the motion component
  const MotionTag = motion[as as keyof typeof motion] as any;

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={variants}
    >
      {children}
    </MotionTag>
  );
}

export function Stagger({ 
  children, 
  className, 
  delay = 0, 
  stagger = 0.08, 
  amount = 0.15 
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  amount?: "some" | "all" | number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: { 
          transition: { 
            staggerChildren: stagger, 
            delayChildren: delay 
          } 
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  direction?: Direction;
}) {
  const shouldReduceMotion = useReducedMotion();
  
  const variants: Variants = {
    hidden: shouldReduceMotion 
      ? { opacity: 0 } 
      : { opacity: 0, ...offset(direction, 20) },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { 
        duration: 0.6, 
        ease: [0.22, 1, 0.36, 1] 
      },
    },
  };

  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}
