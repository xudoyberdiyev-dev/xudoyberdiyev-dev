import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { AlertCircle, Check, Github, Linkedin, Loader2, Mail, Send, Send as Telegram } from "lucide-react";
import { Reveal, WordReveal } from "../Reveal";
import { Magnetic } from "../Magnetic";
import { SITE, socialLinks } from "@/data/site";
import { sendContact } from "@/lib/contact";

const ICONS = { GitHub: Github, LinkedIn: Linkedin, Telegram, Email: Mail } as const;

const FIELD =
  "w-full rounded-2xl border border-border bg-card px-4 py-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-accent/60";

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    setError(null);

    try {
      await sendContact({
        data: {
          name: String(data.get("name") ?? ""),
          contact: String(data.get("contact") ?? ""),
          type: String(data.get("type") ?? ""),
          message: String(data.get("message") ?? ""),
          website: String(data.get("website") ?? ""),
        },
      });
      setStatus("sent");
      form.reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      const direct = SITE.telegram || (SITE.email ? `mailto:${SITE.email}` : "");
      setError(
        direct
          ? "Could not send the message. Please write to me directly — links are on the left."
          : "Could not send the message. Please try again later.",
      );
    }
  }

  return (
    <section id="contact" className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:py-32">
      <div className="grid gap-16 lg:grid-cols-[1fr_1fr]">
        <div>
          <Reveal>
            <p className="eyebrow">Contact</p>
          </Reveal>
          <h2 className="display mt-6 text-[clamp(2.4rem,6vw,4.6rem)]">
            <WordReveal text="Let's build something" />
            <br />
            <span className="grad-text">
              <WordReveal text="worth scaling." delay={0.1} />
            </span>
          </h2>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-md leading-relaxed text-secondary">
              Need an ERP, a logistics system or a SaaS product built and shipped? Tell me about it — I usually reply within a day.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-wrap gap-3">
              {socialLinks().map(({ label, href }) => {
                const Icon = ICONS[label as keyof typeof ICONS];
                return (
                <Magnetic key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer noopener"
                    data-cursor=""
                    className="group inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm text-secondary transition-colors hover:border-accent/50 hover:text-foreground"
                  >
                    <Icon size={15} className="transition-transform group-hover:-translate-y-0.5" />
                    {label}
                  </a>
                </Magnetic>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-10 rounded-3xl border border-border bg-card p-6">
              <p className="eyebrow">Based in</p>
              <p className="display mt-3 text-2xl">{SITE.location}</p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-mono text-[11px] tracking-[0.16em] text-muted-foreground">
                <span>{SITE.timezone}</span>
                <span className="text-accent">ON-SITE & REMOTE</span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={submit} className="relative space-y-4 rounded-3xl border border-border bg-card p-6 md:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="eyebrow">
                  Name
                </label>
                <input id="name" name="name" required className={`${FIELD} mt-2`} placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="contact-handle" className="eyebrow">
                  Telegram or email
                </label>
                <input
                  id="contact-handle"
                  name="contact"
                  required
                  minLength={3}
                  className={`${FIELD} mt-2`}
                  placeholder="@username or you@company.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="type" className="eyebrow">
                Project type
              </label>
              <select id="type" name="type" className={`${FIELD} mt-2`} defaultValue="Business system / ERP">
                <option>Business system / ERP</option>
                <option>Logistics / warehouse</option>
                <option>SaaS product</option>
                <option>Mobile application</option>
                <option>Job opportunity</option>
                <option>Something else</option>
              </select>
            </div>
            {/* Honeypot — odamlarga ko'rinmaydi, spam-botlarni ushlaydi */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] h-px w-px opacity-0"
            />
            <div>
              <label htmlFor="message" className="eyebrow">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                minLength={5}
                className={`${FIELD} mt-2 resize-none`}
                placeholder="What are you building?"
              />
            </div>
            <motion.button
              type="submit"
              disabled={status === "sending"}
              whileTap={{ scale: 0.97 }}
              data-cursor="SEND"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-foreground px-5 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "sending" && (
                <>
                  <Loader2 size={16} className="animate-spin" /> Sending...
                </>
              )}
              {status === "sent" && (
                <>
                  <Check size={16} /> Sent — I'll reply soon
                </>
              )}
              {(status === "idle" || status === "error") && (
                <>
                  <Send size={16} /> Send message
                </>
              )}
            </motion.button>
            {status === "error" && (
              <p className="flex items-center gap-1.5 text-sm text-red-500">
                <AlertCircle size={14} /> {error}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
