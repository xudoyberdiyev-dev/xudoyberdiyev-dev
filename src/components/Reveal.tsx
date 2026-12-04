import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "motion/react";


type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
};

export function Reveal({ children, delay = 0, className, y = 26 }: Props) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function WordReveal({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) setShown(true);
  }, []);

  const visible = shown || inView;

  return (
    <span ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="-mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={visible ? { y: 0 } : { y: "110%" }}
            transition={{ duration: 0.9, delay: delay + i * 0.045, ease: [0.16, 1, 0.3, 1] }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>

      ))}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  statement,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  statement?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl"}>
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <h2 className="display mt-5 text-[clamp(2.4rem,5.4vw,4.5rem)]">
        <WordReveal text={title} />
      </h2>
      {statement ? (
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-secondary md:text-lg">
            {statement}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
