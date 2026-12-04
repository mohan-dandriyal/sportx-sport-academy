
"use client";

import { useState } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  ArrowUpRight,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  EffectFade,
  Keyboard,
  Navigation,
  A11y,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

import Container from "@/components/common/Container";
import SwiperNavigation, { swiperNavigation } from "@/components/common/SwiperNavigation";
import { HeroData, SiteData, SwiperAccessibility } from "@/types/template.type";

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.2,
    },
  },
};

const contentVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: EASE,
    },
  },
};

export default function HeroSection() {
  const { slides, settings, navigation } = HeroData;

  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-label={SiteData.title}
      className="relative overflow-hidden"
    >
      <Container>
        <div className="relative overflow-hidden rounded-[24px] lg:rounded-[36px]">

          <Swiper
            navigation={swiperNavigation}
            a11y={{ ...SwiperAccessibility, ...navigation }}
            modules={[
              Navigation,
              Autoplay,
              EffectFade,
              Keyboard,
              A11y,
            ]}
            slidesPerView={1}
            loop={slides.length > 1}
            effect="fade"
            fadeEffect={{
              crossFade: true,
            }}
            speed={reduceMotion ? 0 : settings.speed}
            autoplay={
              settings.autoplay && !reduceMotion
                ? {
                    delay: settings.interval,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
                : false
            }
            keyboard={{ enabled: true, onlyInViewport: true }}
            onSlideChange={(swiper) =>
              setActiveIndex(swiper.realIndex)
            }
            className="w-full"
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={slide.id}>
                {({ isActive }) => (
                  <div className="relative flex min-h-[520px] items-center overflow-hidden bg-linear-to-br from-[#061426] to-[#245475] md:min-h-[580px] lg:min-h-[620px]">

                    {/* Background Image */}
                    {slide.image && <motion.div
                      initial={false}
                      animate={{
                        scale:
                          isActive && !reduceMotion
                            ? 1.06
                            : 1,
                      }}
                      transition={{
                        duration: reduceMotion
                          ? 0
                          : settings.interval / 1000,
                        ease: "linear",
                      }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={slide.image}
                        alt={slide.alt}
                        fill
                        preload={index === 0}
                        sizes="(min-width: 1518px) 1366px, 90vw"
                        className="object-cover object-[72%_center] lg:object-center"
                      />
                    </motion.div>}

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-linear-to-r from-[#061426]/90 via-[#061426]/65 to-[#061426]/25 md:via-[#061426]/35 md:to-transparent" />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                    {/* Hero Content */}
                    <motion.div
                      variants={containerVariants}
                      initial="hidden"
                      animate={
                        isActive || reduceMotion
                          ? "visible"
                          : "hidden"
                      }
                      className="relative z-10 w-full max-w-[750px] px-6 py-20 text-white md:px-12 lg:px-20"
                    >
                      {/* Subtitle */}
                      <motion.div
                        variants={contentVariants}
                        className="mb-5 flex items-center gap-3"
                      >
                        <span className="h-[2px] w-9 bg-primary" />

                        <span className="text-xs font-medium uppercase tracking-[0.2em] md:text-sm">
                          {slide.subtitle}
                        </span>
                      </motion.div>

                      {/* Heading */}
                      <motion.h1
                        variants={contentVariants}
                        className="text-[30px] font-bold leading-[1.05] tracking-tight md:text-[44px] lg:text-[82px]"
                      >
                        {slide.title}

                        <span className="mt-1 block italic text-primary">
                          {slide.highlight}
                        </span>
                      </motion.h1>

                      {/* Description */}
                      <motion.p
                        variants={contentVariants}
                        className="mt-6 max-w-[500px] text-sm leading-relaxed text-white/75 md:text-base"
                      >
                        {slide.description}
                      </motion.p>

                      {/* CTA Button */}
                      <motion.div
                        variants={contentVariants}
                        className="mt-8"
                      >
                        <a
                          href={slide.button.url}
                          className="group inline-flex items-center gap-5 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-dark"
                        >
                          {slide.button.label}

                          <ArrowUpRight
                            size={19}
                            className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                          />
                        </a>
                      </motion.div>
                    </motion.div>
                  </div>
                )}
              </SwiperSlide>
            ))}
            <SwiperNavigation labels={navigation} slot="container-end" overlay />
          </Swiper>

          {/* Slider Progress Indicators */}
          <div className="absolute bottom-8 left-6 z-20 flex items-center gap-2 md:left-12 lg:bottom-12 lg:left-20">
            {slides.map((slide, index) => (
              <motion.span
                key={slide.id}
                animate={{
                  width: activeIndex === index ? 36 : 10,
                  opacity: activeIndex === index ? 1 : 0.5,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                }}
                className={`h-[4px] rounded-full ${
                  activeIndex === index
                    ? "bg-primary"
                    : "bg-white"
                }`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
