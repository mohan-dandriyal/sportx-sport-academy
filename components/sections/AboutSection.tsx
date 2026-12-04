
"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import SectionSubtitle from "@/components/common/SectionSubtitle";
import { AboutData } from "@/types/template.type";

const EASE = [0.22, 1, 0.36, 1] as const;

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
    y: 30,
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

export default function AboutSection() {
  const {
    subtitle,
    title1,
    title2,
    description1,
    description2,
    imageMain,
    imageMainAlt,
    imageSmall,
    imageSmallAlt,
    button,
  } = AboutData;

  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-hidden bg-white section-spacing"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_1.5fr_1fr] lg:gap-12">

          {/* Left Image */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: -60 }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: reduceMotion ? 0 : 1,
              ease: EASE,
            }}
            className="group relative h-[320px] self-start overflow-hidden rounded-[28px] md:h-[340px] lg:h-[420px] lg:rounded-[36px]"
          >
            <Image
              src={imageMain}
              alt={imageMainAlt}
              fill
              sizes="(max-width: 767px) 100vw, 30vw"
              className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
            />
          </motion.div>

          {/* Center Content */}
          <motion.div
            variants={containerVariants}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col items-center px-2 py-6 text-center lg:px-4"
          >
            <motion.div variants={contentVariants}>
              <SectionSubtitle>{subtitle}</SectionSubtitle>
            </motion.div>

            <motion.div variants={contentVariants}>
              <SectionHeader id="about-title" title={title1} highlight={title2} className="text-dark" multiline />
            </motion.div>

            {/* Description */}
            <motion.p
              variants={contentVariants}
              className="mt-6 text-sm leading-[1.9] text-dark/70 lg:text-[15px]"
            >
              {description1}
            </motion.p>

            <motion.p
              variants={contentVariants}
              className="mt-3 text-sm leading-[1.9] text-dark/70 lg:text-[15px]"
            >
              {description2}
            </motion.p>

            {/* CTA Button */}
            <motion.div
              variants={contentVariants}
              className="mt-7"
            >
              <a
                href={button.url}
                className="group inline-flex items-center justify-center gap-4 rounded-md bg-dark px-7 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-primary"
              >
                {button.label}

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: 60 }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: reduceMotion ? 0 : 1,
              ease: EASE,
            }}
            className="group relative h-[320px] self-end overflow-hidden rounded-[28px] md:mt-24 md:h-[340px] lg:mt-32 lg:h-[420px] lg:rounded-[36px]"
          >
            <Image
              src={imageSmall}
              alt={imageSmallAlt}
              fill
              sizes="(max-width: 767px) 100vw, 30vw"
              className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
            />
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
