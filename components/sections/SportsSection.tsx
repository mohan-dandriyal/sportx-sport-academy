

"use client";

import Image from "next/image";

import {
  Activity,
  ArrowUpRight,
  Baseball,
  Basketball,
  Goal,
  TableTennis,
  Trophy,
  Volleyball,
  Waves,
  type LucideIcon,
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
import { ServicesData, SwiperAccessibility } from "@/types/template.type";

const EASE = [0.22, 1, 0.36, 1] as const;

const sportIcons: Record<string, LucideIcon> = {
  FaFutbol: Goal,
  FaBasketballBall: Basketball,
  FaRunning: Activity,
  FaTableTennis: TableTennis,
  FaBaseballBall: Baseball,
  FaSwimmer: Waves,
  FaVolleyballBall: Volleyball,
};

export default function SportsSection() {
  const {
    subtitle,
    title1,
    title2,
    description,
    services,
    navigation,
    button,
  } = ServicesData;

  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative overflow-hidden"
    >
      <Container className="rounded-4xl bg-[#f5f5f5] section-spacing section-inset">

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
          className="mx-auto mb-10 max-w-[650px] text-center lg:mb-14"
        >
          <SectionSubtitle>{subtitle}</SectionSubtitle>

          <SectionHeader id="services-title" title={title1} highlight={title2} className="text-dark" />

          <p className="mx-auto mt-4 max-w-[540px] text-sm leading-relaxed text-dark/65 md:text-base">{description}</p>
        </motion.div>

        {/* Sports Slider */}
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
            modules={[
              Navigation,
              Autoplay,
              A11y,
              Keyboard,
            ]}
            slidesPerView={1}
            slidesPerGroup={1}
            spaceBetween={16}
            loop={services.length >= 5}
            speed={reduceMotion ? 0 : 1000}
            grabCursor={true}
            watchOverflow={true}
            keyboard={{
              enabled: true,
              onlyInViewport: true,
            }}
            autoplay={
              !reduceMotion && services.length > 1
                ? {
                    delay: 3500,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
                : false
            }
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 16,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              1280: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
            }}
            className="sports-swiper w-full"
          >
            {services.map((service, index) => {
              const Icon =
                sportIcons[service.icon] ?? Trophy;

              const isEven = index % 2 === 0;

              return (
                <SwiperSlide
                  key={service.id}
                  className="!h-auto"
                >
                  <article
                    className={`flex h-full gap-4 ${
                      isEven
                        ? "flex-col"
                        : "flex-col sm:flex-col-reverse"
                    }`}
                  >
                    {/* Sports Image */}
                    <div className="group relative h-[260px] shrink-0 overflow-hidden rounded-[22px] lg:h-[290px]">

                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                        className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-110"
                      />

                      {/* Image Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-dark/50 via-transparent to-transparent" />

                    </div>

                    {/* Sports Content */}
                    <div className="group relative flex min-h-[240px] flex-1 flex-col overflow-hidden rounded-[22px] border border-dark/5 bg-white p-5 transition-colors duration-500 hover:bg-dark focus-within:bg-dark lg:p-6">

                      {/* Background Icon */}
                      <Icon
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-8 -right-8 text-[145px] text-dark/[0.035] transition-colors duration-500 group-hover:text-white/5 group-focus-within:text-white/5"
                      />

                      {/* Main Icon */}
                      <div className="relative mb-4 grid size-11 place-items-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white group-focus-within:bg-primary group-focus-within:text-white">

                        <Icon
                          size={22}
                          aria-hidden="true"
                        />

                      </div>

                      {/* Title */}
                      <h3 className="relative text-xl font-semibold leading-tight text-dark transition-colors duration-300 group-hover:text-white group-focus-within:text-white">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="relative mb-5 mt-3 text-sm leading-relaxed text-dark/65 transition-colors duration-300 group-hover:text-white/70 group-focus-within:text-white/70">
                        {service.description}
                      </p>

                      {/* Explore Button */}
                      <a
                        href={service.url}
                        aria-label={button.ariaLabel.replace("{title}", () => service.title)}
                        className="relative mt-auto inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary transition-colors duration-300 group-hover:text-white group-focus-within:text-white"
                      >
                        {button.label}

                        <ArrowUpRight
                          size={17}
                          className="transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                        />
                      </a>

                    </div>
                  </article>
                </SwiperSlide>
              );
            })}
            <SwiperNavigation labels={navigation} slot="container-end" />
          </Swiper>

        </motion.div>
      </Container>
    </section>
  );
}
