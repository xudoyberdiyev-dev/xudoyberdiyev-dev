import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { NAV, SITE } from "@/data/site";
import { Magnetic } from "./Magnetic";

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  // Boshlang'ich holat <head> dagi skript qo'ygan klassdan olinadi.
  useEffect(() => {
    setLight(document.documentElement.classList.contains("light"));
  }, []);

  const toggleTheme = () => {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("light", next);
    document.documentElement.classList.toggle("dark", !next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {
      /* localStorage mavjud bo'lmasa — faqat shu sahifada amal qiladi */
    }
  };

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav
          aria-label="Primary"
          className="flex w-full max-w-6xl items-center justify-between rounded-2xl border px-4 transition-all duration-500"
          style={{
            paddingBlock: scrolled ? "0.55rem" : "0.85rem",
            borderColor: scrolled ? "var(--border-strong)" : "transparent",
            backgroundColor: scrolled ? "color-mix(in oklab, var(--background) 72%, transparent)" : "transparent",
            backdropFilter: scrolled ? "blur(14px)" : "none",
          }}
        >
          <a href="/#top" className="flex items-center gap-3" data-cursor="">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-2 font-mono text-[11px] font-semibold tracking-tight text-white">
              {SITE.initials}
            </span>
            <span className="hidden text-sm font-medium tracking-tight sm:block">{SITE.shortName}</span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-cursor=""
                className="rounded-full px-3.5 py-1.5 text-sm text-secondary transition-colors hover:bg-muted hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
              onClick={toggleTheme}
              data-cursor=""
              className="grid h-9 w-9 place-items-center rounded-full border border-border text-secondary transition-colors hover:border-border-strong hover:text-foreground"
            >
              {light ? <Moon size={15} /> : <Sun size={15} />}
            </button>
            <Magnetic className="hidden md:inline-flex">
              {SITE.cv ? (
                <a
                  href={SITE.cv}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-cursor="CV"
                  className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  Resume
                </a>
              ) : (
                <a
                  href="/#contact"
                  data-cursor="TALK"
                  className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  Let's talk
                </a>
              )}
            </Magnetic>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-full border border-border md:hidden"
            >
              <Menu size={16} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[60] bg-background px-6 py-6 md:hidden"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between">
              <span className="eyebrow">Menu</span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-full border border-border"
              >
                <X size={16} />
              </button>
            </div>
            <div className="mt-16 flex flex-col gap-2">
              {NAV.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="display border-b border-border py-4 text-4xl"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
