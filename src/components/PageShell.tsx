import type { ReactNode } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Nav } from "./Nav";
import { Cursor } from "./Cursor";
import { Footer } from "./Footer";

export function PageShell({ children }: { children: ReactNode }) {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <div className="relative">
      <Cursor />
      <motion.div
        className="fixed inset-x-0 top-0 z-[80] h-px origin-left bg-gradient-to-r from-accent to-accent-2"
        style={{ scaleX: progress }}
        aria-hidden
      />
      <Nav />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
