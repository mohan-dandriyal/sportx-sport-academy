
"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import "@fontsource/barlow/latin-400.css";
import "@fontsource/barlow/latin-600.css";
import "@fontsource/barlow/latin-800.css";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import SectionSubtitle from "@/components/common/SectionSubtitle";
import { ContactData } from "@/types/template.type";

const EASE = [0.22, 1, 0.36, 1] as const;

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  message: "",
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const contentVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: EASE,
    },
  },
};

const inputClass =
  "w-full rounded-md border border-dark/10 bg-white px-3 py-2.5 shadow-sm text-sm text-dark outline-none transition-all duration-300 placeholder:text-dark/45 focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/10";

export default function ContactSection() {
  const {
    subtitle,
    title1,
    title2,
    description,
    image,
    contactInfo,
    form,
  } = ContactData;

  const reduceMotion = useReducedMotion();

  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setIsSubmitting(true);
    setStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(form.messages.error);
      }

      setStatus(form.messages.success);
      setFormData(initialForm);
    } catch {
      setStatus(form.messages.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden [font-family:Barlow,Arial,sans-serif]"
    >
      <Container className="relative isolate overflow-hidden rounded-[24px] bg-linear-to-br from-dark to-primary section-spacing section-inset lg:rounded-[36px]">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1518px) 1366px, (max-width: 355px) 320px, 90vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-dark/95 via-dark/85 to-dark/60" />
        </div>

        <div className="grid items-center gap-6 md:grid-cols-[1fr_0.82fr] md:gap-12">

          {/* Left Side Content */}
          <motion.div
            variants={containerVariants}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="text-white md:py-12"
          >
            <motion.div variants={contentVariants}>
              <SectionSubtitle className="rounded-sm bg-sky-50 px-2 py-1">{subtitle}</SectionSubtitle>
              <SectionHeader id="contact-title" title={title1} highlight={title2} highlightClassName="text-sky-200" multiline />
            </motion.div>

            <motion.p variants={contentVariants} className="mt-6 max-w-sm text-sm leading-relaxed text-white/85 md:text-base">
              {description}
            </motion.p>

            <motion.address variants={contentVariants} className="mt-7 border-t border-white/25 pt-5 text-sm not-italic md:text-base">
              <dl className="grid gap-4">
                <div>
                  <dt className="font-semibold text-sky-200">{contactInfo.phoneTitle}</dt>
                  <dd>{contactInfo.phone}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-sky-200">{contactInfo.emailTitle}</dt>
                  <dd><a className="underline-offset-4 hover:underline" href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></dd>
                </div>
                <div>
                  <dt className="font-semibold text-sky-200">{contactInfo.addressTitle}</dt>
                  <dd>{contactInfo.address}</dd>
                </div>
              </dl>
            </motion.address>
          </motion.div>

          {/* Right Side Floating Form */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: 50 }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              ease: EASE,
            }}
            className="relative rounded-[24px] bg-white p-5 shadow-[0_-12px_18px_-8px_#06142666,0_20px_30px_-12px_#06142699] md:p-7"
          >
            <h3 className="mb-5 text-2xl font-extrabold tracking-tight text-dark md:text-3xl">{form.title}</h3>

            {/* Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-6"
            >
              {/* Full Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="sr-only"
                >
                  {form.fields.fullName}
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="fullName"
                  placeholder={form.fields.fullName}
                  autoComplete="name"
                  required
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      fullName: e.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </div>

              {/* Email Address */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="sr-only"
                >
                  {form.fields.email}
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder={form.fields.email}
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </div>

              {/* Phone Number */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="contact-phone"
                  className="sr-only"
                >
                  {form.fields.phone}
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder={form.fields.phone}
                  autoComplete="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      phone: e.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="contact-message"
                  className="sr-only"
                >
                  {form.fields.message}
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder={form.fields.messagePlaceholder}
                  rows={3}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-300 hover:bg-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting
                  ? form.messages.sending
                  : form.buttonText}
              </button>

              {status && (
                <p
                  role="status"
                  className="text-sm text-dark/75 sm:col-span-2"
                >
                  {status}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
