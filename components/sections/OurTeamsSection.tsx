"use client";

import Image from "next/image";
import {
  ArrowUpRight,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  A11y,
  Keyboard,
  Navigation,
} from "swiper/modules";


import "swiper/css";

import Container from "@/components/common/Container";
import SwiperNavigation, { swiperNavigation } from "@/components/common/SwiperNavigation";
import SectionHeader from "@/components/common/SectionHeader";
import SectionSubtitle from "@/components/common/SectionSubtitle";
import { OurTeamData, SwiperAccessibility } from "@/types/template.type";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function OurTeamSection() {
  const {
    subtitle,
    title1,
    title2,
    description,
    members,
    navigation,
    button,
  } = OurTeamData;

  const reduceMotion = useReducedMotion();

  return (
    <section
      id="team"
      aria-labelledby="team-title"
      className="relative overflow-hidden bg-white section-spacing"
    >
      <Container>

        {/* Section Header */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            ease: EASE,
          }}
          className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-[650px]">
            <SectionSubtitle>{subtitle}</SectionSubtitle>

            <SectionHeader id="team-title" title={title1} highlight={title2} className="text-dark" />

            <p className="mt-4 max-w-[580px] text-sm leading-relaxed text-dark/65 md:text-base">{description}</p>
          </div>

        </motion.div>

        {/* Coaches Slider */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 40 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
            ease: EASE,
          }}
        >
          <Swiper
            navigation={swiperNavigation}
            a11y={{ ...SwiperAccessibility, ...navigation }}
            modules={[Navigation, Autoplay, A11y, Keyboard]}
            slidesPerView={1.1}
            slidesPerGroup={1}
            spaceBetween={12}
            loop={members.length >= 6}
            speed={reduceMotion ? 0 : 1000}
            grabCursor
            watchOverflow
            keyboard={{
              enabled: true,
              onlyInViewport: true,
            }}
            autoplay={
              !reduceMotion && members.length > 1
                ? {
                    delay: 4000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
                : false
            }
            breakpoints={{
              480: {
                slidesPerView: 2,
                spaceBetween: 16,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              1200: {
                slidesPerView: 4.15,
                spaceBetween: 24,
              },
            }}
            className="team-swiper w-full"
          >
            {members.map((member) => (
              <SwiperSlide
                key={member.id}
                className="!h-auto"
              >
                <article className="group h-full rounded-[22px] border border-zinc-300 bg-zinc-100 p-1 shadow-sm">
                  <div className="relative isolate aspect-[4/5] overflow-hidden rounded-[17px] bg-dark ring-1 ring-black/10">
                    <Image
                      src={member.image}
                      alt=""
                      fill
                      sizes="(max-width: 479px) 82vw, (max-width: 767px) 45vw, (max-width: 1199px) 30vw, (max-width: 1518px) 23vw, 342px"
                      className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105"
                    />
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/95 via-black/20 to-transparent" />
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[17px] ring-1 ring-white/35 ring-inset" />

                    <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
                      <a
                        href={button.url}
                        aria-label={button.ariaLabel.replace("{name}", () => member.name)}
                        className="grid size-11 shrink-0 place-items-center rounded-full border border-white/40 bg-black/55 text-white transition-colors hover:border-[#d4f98d] hover:bg-[#d4f98d] hover:text-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </a>
                      <span className="rounded-full bg-[#d4f98d] px-3 py-1.5 text-center text-xs font-semibold leading-tight text-[#17220c]">
                        {member.designation}
                      </span>
                    </div>

                    <h3 className="absolute inset-x-3 bottom-4 text-lg font-semibold leading-tight tracking-tight text-white sm:inset-x-4 lg:text-xl">
                      {member.name}
                    </h3>
                  </div>
                </article>
              </SwiperSlide>
            ))}
            <SwiperNavigation labels={navigation} slot="container-end" />
          </Swiper>
        </motion.div>

      </Container>
    </section>
  );
}
