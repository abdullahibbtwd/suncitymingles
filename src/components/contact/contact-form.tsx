"use client";

import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Loader2, Send } from "lucide-react";
import { useRef, useState } from "react";

type FormStatus = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus("loading");

    try {
      await emailjs.sendForm(
        "service_rgu82zv",
        "template_gfbeq0x",
        formRef.current,
        { publicKey: "rsmQTxk9KMvN1yr1Q" }
      );

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <motion.div
      className="relative z-10 w-full"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 2.8, duration: 0.8, ease: "easeOut" }}
    >
      <form
        ref={formRef}
        onSubmit={sendEmail}
        className="flex flex-col gap-5 rounded-2xl border border-border/60 bg-card/50 p-6 backdrop-blur-sm md:p-8"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="from_name"
              className="text-[10px] font-medium uppercase tracking-[0.28em] text-warm-gray"
            >
              Name
            </label>
            <input
              id="from_name"
              type="text"
              name="from_name"
              required
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-xl border border-border/70 bg-surface/80 px-4 py-3 font-sans text-sm text-text placeholder:text-warm-gray/70 outline-none transition-colors focus:border-primary/50 focus:ring-1 focus:ring-primary/20"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="from_email"
              className="text-[10px] font-medium uppercase tracking-[0.28em] text-warm-gray"
            >
              Email
            </label>
            <input
              id="from_email"
              type="email"
              name="from_email"
              required
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-xl border border-border/70 bg-surface/80 px-4 py-3 font-sans text-sm text-text placeholder:text-warm-gray/70 outline-none transition-colors focus:border-primary/50 focus:ring-1 focus:ring-primary/20"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="message"
            className="text-[10px] font-medium uppercase tracking-[0.28em] text-warm-gray"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={6}
            placeholder="Tell us how we can assist you..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="resize-none rounded-xl border border-border/70 bg-surface/80 px-4 py-3 font-sans text-sm text-text placeholder:text-warm-gray/70 outline-none transition-colors focus:border-primary/50 focus:ring-1 focus:ring-primary/20"
          />
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className="group mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-8 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.22em] text-background transition-all hover:opacity-90 hover:shadow-[0_0_28px_rgba(237,152,41,0.35)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send Message
              <Send className="size-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>

        {status === "success" && (
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-sm text-primary"
          >
            Your message has been sent successfully. We&apos;ll be in touch soon.
          </motion.p>
        )}

        {status === "error" && (
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-sm text-deep-orange"
          >
            Something went wrong. Please try again or contact us directly.
          </motion.p>
        )}
      </form>
    </motion.div>
  );
}
