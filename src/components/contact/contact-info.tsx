"use client";

import { motion, type Variants } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactDetailItem } from "./contact-detail-item";

const containerVariants: Variants = {
  initial: {},
  animate: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const headingVariants: Variants = {
  initial: { opacity: 0, y: 32 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function ContactInfo() {
  return (
    <motion.div
      variants={containerVariants}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-80px" }}
      className="flex flex-col gap-8"
    >
      <div>
        <motion.p
          variants={headingVariants}
          className="mb-4 text-[11px] font-medium uppercase tracking-[0.45em] text-warm-gray"
        >
          Get in Touch
        </motion.p>
        <motion.h1
          variants={headingVariants}
          className="font-heading text-[clamp(2.5rem,6vw,4rem)] font-semibold leading-[1.05] tracking-wide text-text"
        >
          Let&apos;s Mingle{" "}
          <span className="bg-brand-gradient bg-clip-text text-transparent">
            Together
          </span>
        </motion.h1>
        <motion.p
          variants={headingVariants}
          className="mt-5 max-w-md font-sans text-base leading-relaxed text-text-secondary"
        >
          Reach out to SunCity Mingles 22 Club for membership inquiries,
          partnerships, or general correspondence. We look forward to hearing
          from you.
        </motion.p>
      </div>

      <div className="flex flex-col gap-4">
        <ContactDetailItem
          icon={Mail}
          label="Email"
          value="Suncitymingles22@gmail.com"
          href="mailto:Suncitymingles22@gmail.com"
        />
        <ContactDetailItem
          icon={MapPin}
          label="Address"
          value={
            <>
              #38 Dubai Street
              <br />
              SunCity Estate, FCT Abuja
            </>
          }
        />
        <ContactDetailItem
          icon={Phone}
          label="Phone"
          value={
            <div className="flex flex-col gap-1">
              <a
                href="tel:+2348033059489"
                className="transition-colors hover:text-primary"
              >
                080-3305-9489
              </a>
              <a
                href="tel:+2347065550653"
                className="transition-colors hover:text-primary"
              >
                0706-555-0653
              </a>
            </div>
          }
        />
      </div>
    </motion.div>
  );
}
