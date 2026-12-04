"use client";

import Image from "next/image";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";

import Container from "@/components/common/Container";
import { FooterData } from "@/types/template.type";

const socialIcons: Record<string, IconType> = { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube };

const groupVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const columnVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200";
const linkClass =
  "inline-block rounded-sm py-1.5 text-sm leading-snug text-white/80 transition-colors hover:text-sky-200 " + focus;
const headingClass = "mb-3 text-sm font-bold uppercase tracking-[0.14em] text-sky-200 md:text-base";
const iconButton =
  "grid size-11 shrink-0 place-items-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-sky-200/60 hover:bg-primary " + focus;

export default function Footer() {
  const { logoImage, logoAlt, homeLink, labels, description, copyrightText, socialLinks, quickLinks, servicesLinks, contactInfo } = FooterData;
  const reduceMotion = useReducedMotion();
  const contactItems = [
    { id: "phone", icon: Phone, text: contactInfo.phone, href: `tel:${contactInfo.phone.replace(/\s/g, "")}` },
    { id: "email", icon: Mail, text: contactInfo.email, href: `mailto:${contactInfo.email}` },
    { id: "address", icon: MapPin, text: contactInfo.address },
  ];

  return (
    <footer className="mt-6 px-4 pb-4 text-white md:mt-10 md:pb-6">
      <Container className="section-inset overflow-hidden rounded-[24px] bg-dark bg-linear-to-br from-dark via-dark to-primary lg:rounded-[36px]">
        <motion.div
          variants={groupVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 gap-x-5 gap-y-8 py-8 sm:gap-10 md:py-11 lg:grid-cols-[1.5fr_0.8fr_1fr_1.2fr] lg:gap-8 xl:gap-12"
        >
          <motion.div variants={columnVariants} className="col-span-2 min-w-0 lg:col-span-1">
            <a href={homeLink.url} aria-label={homeLink.label} className={`inline-flex rounded-sm ${focus}`}>
              <Image
                src={logoImage}
                alt={logoAlt}
                width={230}
                height={60}
                className="h-auto w-44 object-contain sm:w-52"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">{description}</p>
            <ul aria-label={labels.socialMedia} className="mt-5 flex flex-wrap gap-2">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.icon];
                if (!Icon) return null;

                return (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={iconButton}
                    >
                      <Icon size={17} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {[
            { id: "footer-explore", title: labels.explore, links: quickLinks },
            { id: "footer-programs", title: labels.programs, links: servicesLinks },
          ].map(({ id, title, links }) => (
            <motion.nav key={id} variants={columnVariants} aria-labelledby={id}>
              <h2 id={id} className={headingClass}>{title}</h2>
              <ul>
                {links.map(({ id: linkId, url, label }) => (
                  <li key={linkId}><a href={url} className={linkClass}>{label}</a></li>
                ))}
              </ul>
            </motion.nav>
          ))}

          <motion.div variants={columnVariants} className="col-span-2 min-w-0 lg:col-span-1">
            <h2 className={headingClass}>{labels.contact}</h2>
            <address className="not-italic">
              <ul className="space-y-2">
                {contactItems.map(({ id, icon: Icon, text, href }) => (
                  <li key={id} className="flex items-start gap-2.5 text-sm text-white/75">
                    <Icon size={16} className="mt-1.5 shrink-0 text-sky-200" aria-hidden="true" />
                    {href ? (
                      <a href={href} className={`break-all ${linkClass}`}>{text}</a>
                    ) : (
                      <span className="py-1.5 leading-snug">{text}</span>
                    )}
                  </li>
                ))}
              </ul>
            </address>
           
          </motion.div>
        </motion.div>

        <div className="flex items-center justify-between gap-4 border-t border-sky-100/20 py-4">
          <p className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap text-xs leading-relaxed text-white/65">{copyrightText}</p>
          <button
            type="button"
            aria-label={labels.backToTop}
            className={`cursor-pointer ${iconButton}`}
            onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" })}
          >
            <ArrowUp size={19} aria-hidden="true" />
          </button>
        </div>
      </Container>
    </footer>
  );
}
