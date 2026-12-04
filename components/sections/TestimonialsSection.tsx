"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { useReducedMotion } from "framer-motion";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  A11y,
  Autoplay,
  Keyboard,
  Navigation,
} from "swiper/modules";

import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

import Container from "@/components/common/Container";
import SwiperNavigation, { swiperNavigation } from "@/components/common/SwiperNavigation";
import SectionHeader from "@/components/common/SectionHeader";
import SectionSubtitle from "@/components/common/SectionSubtitle";
import { SwiperAccessibility, TestimonialData } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function TestimonialsSection() {
  const { subtitle, title1, title2, description, testimonials, navigation, ratingLabel, maximumRating } = TestimonialData;

  const sectionRef = useRef<HTMLElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const reduceMotion = useReducedMotion();
  const count = testimonials.length;

  /* ===================================
     GSAP Scroll Animation
  =================================== */

  const { contextSafe } = useGSAP(
    () => {
      if (reduceMotion || !count) return;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      timeline
        .from(".testimonial-heading", {
          opacity: 0,
          y: 45,
          duration: 0.9,
          ease: "power3.out",
        })
        .from(
          ".testimonial-slider-wrapper",
          {
            opacity: 0,
            y: 60,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .from(
          ".testimonial-side-prev",
          {
            opacity: 0,
            x: -50,
            scale: 0.92,
            duration: 0.9,
            ease: "power3.out",
          },
          "-=0.7"
        )
        .from(
          ".testimonial-side-next",
          {
            opacity: 0,
            x: 50,
            scale: 0.92,
            duration: 0.9,
            ease: "power3.out",
          },
          "<"
        );
    },
    {
      scope: sectionRef,
      dependencies: [reduceMotion, count],
      revertOnUpdate: true,
    }
  );

  /* ===================================
     Swiper Slide Change Animation
  =================================== */

  const animateSlide = (swiper: SwiperType) => {
    if (reduceMotion) return;

    const activeSlide = swiper.slides[swiper.activeIndex];

    if (!activeSlide) return;

    const image = activeSlide.querySelector(
      ".testimonial-main-image"
    );

    const content = activeSlide.querySelectorAll(
      ".testimonial-content-item"
    );

    const sideImages = swiper.el.closest("#testimonials")?.querySelectorAll(
      ".testimonial-side-image"
    );

    gsap.killTweensOf(content);

    if (image) {
      gsap.killTweensOf(image);

      gsap.fromTo(
        image,
        {
          scale: 1.12,
        },
        {
          scale: 1,
          duration: 1,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }

    gsap.fromTo(
      content,
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "opacity,transform",
      }
    );

    if (sideImages?.length) {
      gsap.killTweensOf(sideImages);

      gsap.fromTo(
        sideImages,
        {
          opacity: 0.35,
          scale: 1.08,
        },
        {
          opacity: 0.6,
          scale: 1,
          duration: 0.7,
          ease: "power2.out",
          clearProps: "opacity,transform",
        }
      );
    }
  };

  if (count === 0) return null;

  const adjacentTestimonials = [
    {
      item: testimonials[(activeIndex + count - 1) % count],
    },
    {
      item: testimonials[(activeIndex + 1) % count],
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="relative"
    >
      <Container className="overflow-hidden text-foreground section-spacing section-inset [--testimonial-accent:var(--color-primary)] dark:[--testimonial-accent:#bae6fd]">

        {/* Section Heading */}

        <div className="testimonial-heading mx-auto mb-7 max-w-[700px] text-center lg:mb-10">
          <SectionSubtitle>{subtitle}</SectionSubtitle>
          <SectionHeader
            id="testimonials-title"
            title={title1}
            highlight={title2}
            highlightClassName="text-(--testimonial-accent)"
          />
          <p className="mx-auto mt-4 max-w-[580px] text-sm leading-relaxed text-foreground/75 md:text-base">
            {description}
          </p>
        </div>

        {/* Main Testimonial Layout */}

        <div
          className={
            count > 1
              ? "grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,5fr)_minmax(0,1fr)] xl:gap-8"
              : "grid"
          }
        >
          {/* Previous & Next Portrait Cards */}

          {count > 1 &&
            adjacentTestimonials.map(
              ({ item }, index) => (
                <div
                  key={index}
                  aria-hidden="true"
                  className={`relative hidden min-w-0 overflow-hidden rounded-[24px] bg-primary lg:block lg:row-start-1 ${
                    index === 0
                      ? "testimonial-side-prev lg:col-start-1"
                      : "testimonial-side-next lg:col-start-3"
                  }`}
                >
                  <Image
                    key={item.id}
                    src={item.avatar}
                    alt=""
                    fill
                    sizes="(min-width: 1520px) 190px, 13vw"
                    className="testimonial-side-image object-cover object-top opacity-60 mix-blend-luminosity transition-opacity duration-500"
                  />

                </div>
              )
            )}

          {/* Main Swiper Slider */}

          <div
            className={`testimonial-slider-wrapper min-w-0 ${
              count > 1
                ? "lg:col-start-2 lg:row-start-1"
                : ""
            }`}
          >
            <Swiper
              navigation={swiperNavigation}
              a11y={{ ...SwiperAccessibility, ...navigation }}
              modules={[
                Navigation,
                A11y,
                Autoplay,
                Keyboard,
              ]}
              onRealIndexChange={(swiper) => {
                setActiveIndex(swiper.realIndex);
              }}
              onSlideChangeTransitionStart={(swiper) => contextSafe(animateSlide)(swiper)}
              slidesPerView={1}
              slidesPerGroup={1}
              spaceBetween={24}
              loop={count > 1}
              speed={reduceMotion ? 0 : 900}
              grabCursor={count > 1}
              watchSlidesProgress
              preventInteractionOnTransition
              autoplay={
                count > 1 && !reduceMotion
                  ? {
                      delay: 4500,
                      disableOnInteraction: false,
                      pauseOnMouseEnter: true,
                      waitForTransition: true,
                    }
                  : false
              }
              keyboard={{
                enabled: true,
                onlyInViewport: true,
              }}
              className="sportx-testimonial-swiper w-full min-w-0"
            >
              {testimonials.map((item) => (
                <SwiperSlide
                  key={item.id}
                  className="!h-auto"
                >
                  {({ isActive }) => (
                    <figure
                      aria-hidden={!isActive}
                      className="grid h-full gap-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6"
                    >
                      {/* Athlete Image */}

                      <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-primary sm:aspect-auto sm:min-h-72 lg:min-h-80">
                        <Image
                          src={item.avatar}
                          alt={item.name}
                          fill
                          sizes="(min-width: 1520px) 370px, (min-width: 1024px) 27vw, (min-width: 640px) 36vw, 90vw"
                          className="testimonial-main-image object-cover object-top"
                        />
                      </div>

                      {/* Testimonial Content */}

                      <div className="flex min-w-0 flex-col justify-center border-(--testimonial-accent)/25 sm:border-l sm:pl-6">

                        {/* Quote Icon */}

                        <div className="testimonial-content-item">
                          <Quote
                            size={34}
                            fill="currentColor"
                            aria-hidden="true"
                            className="mb-3 rotate-180 text-(--testimonial-accent)"
                          />
                        </div>

                        {/* Review */}

                        <blockquote className="testimonial-content-item italic text-base leading-relaxed text-foreground/85 lg:text-[17px]">
                          {item.quote}
                        </blockquote>

                        <figcaption className="mt-4">

                          {/* Rating */}

                          <div
                            role="img"
                            aria-label={ratingLabel.replace("{rating}", String(item.rating)).replace("{maximum}", String(maximumRating))}
                            className="testimonial-content-item mb-2 flex gap-1 text-(--testimonial-accent)"
                          >
                            {Array.from(
                              { length: maximumRating },
                              (_, index) => (
                                <Star
                                  key={index}
                                  size={13}
                                  aria-hidden="true"
                                  className={
                                    index < item.rating
                                      ? "fill-current"
                                      : "opacity-30"
                                  }
                                />
                              )
                            )}
                          </div>

                          {/* Athlete Details */}

                          <div className="testimonial-content-item">
                            <p className="font-semibold">
                              {item.name}
                            </p>

                            <p className="mt-0.5 text-sm text-foreground/70">
                              {item.location}
                            </p>
                          </div>

                        </figcaption>
                      </div>
                    </figure>
                  )}
                </SwiperSlide>
              ))}
              <SwiperNavigation labels={navigation} slot="container-end" />
            </Swiper>
          </div>
        </div>

      </Container>
    </section>
  );
}
