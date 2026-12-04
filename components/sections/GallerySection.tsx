"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Swiper, SwiperSlide } from "swiper/react";

import {
  Autoplay,
  EffectCoverflow,
  Keyboard,
  Navigation,
  A11y,
} from "swiper/modules";

import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/effect-coverflow";

import Container from "@/components/common/Container";
import SwiperNavigation, { swiperNavigation } from "@/components/common/SwiperNavigation";
import SectionHeader from "@/components/common/SectionHeader";
import SectionSubtitle from "@/components/common/SectionSubtitle";
import { GalleryData, SwiperAccessibility } from "@/types/template.type";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function GallerySection() {
  const {
    subtitle,
    title1,
    title2,
    description,
    images,
    navigation,
    labels,
  } = GalleryData;

  const sectionRef = useRef<HTMLElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const popupImageRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  const isOpen = activeIndex !== null;

  const activeImage =
    activeIndex !== null ? images[activeIndex] : null;

  /* Reduced Motion Preference */

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update = () => setReduceMotion(media.matches);

    update();

    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  /* GSAP Scroll Animation */

  useGSAP(
    () => {
      if (reduceMotion) return;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      timeline
        .from(".gallery-heading > *", {
          opacity: 0,
          y: 40,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
        })
        .from(
          ".gallery-slider",
          {
            opacity: 0,
            y: 100,
            scale: 0.8,
            duration: 1.3,
            ease: "power3.out",
          },
          "-=0.4"
        );

    },
    {
      scope: sectionRef,
      dependencies: [reduceMotion],
      revertOnUpdate: true,
    }
  );

  /* Popup Navigation */

  const openPopup = (index: number) => {
    swiperRef.current?.autoplay?.stop();
    setActiveIndex(index);
  };

  const closePopup = () => {
    setActiveIndex(null);
  };

  const nextImage = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev + 1) % images.length
    );
  };

  const prevImage = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + images.length) % images.length
    );
  };

  /* Popup & Keyboard Controls */

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !isOpen) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    swiperRef.current?.keyboard?.disable();
    swiperRef.current?.autoplay?.stop();

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();

        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev + 1) % images.length
        );
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();

        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + images.length) % images.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleKeyDown);

      if (dialog.open) {
        dialog.close();
      }

      swiperRef.current?.keyboard?.enable();

      if (!reduceMotion) {
        swiperRef.current?.autoplay?.start();
      }
    };
  }, [isOpen, images.length, reduceMotion]);

  /* Popup Image Animation */

  useGSAP(
    () => {
      if (
        activeIndex === null ||
        !popupImageRef.current ||
        reduceMotion
      ) {
        return;
      }

      gsap.fromTo(
        popupImageRef.current,
        {
          opacity: 0,
          scale: 0.9,
          y: 20,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.5,
          ease: "power3.out",
        }
      );
    },
    {
      scope: dialogRef,
      dependencies: [activeIndex, reduceMotion],
      revertOnUpdate: true,
    }
  );

  return (
    <Container>
      <section
        ref={sectionRef}
        id="gallery"
        aria-labelledby="gallery-title"
        className="relative isolate overflow-hidden text-foreground "
      >
        {/* Section Header */}

        <div className="section-inset">
          <div className="gallery-heading mx-auto mb-4 max-w-[700px] text-center ">
            <SectionSubtitle>{subtitle}</SectionSubtitle>

            <SectionHeader id="gallery-title" title={title1} highlight={title2} highlightClassName="text-primary dark:text-sky-200" />

            <p className="mx-auto mt-4 max-w-[580px] text-sm leading-relaxed text-foreground/75 md:text-base">{description}</p>
          </div>
        </div>

        {/* 3D Coverflow Slider */}

        <div className="gallery-slider">
          <Swiper
            navigation={swiperNavigation}
            a11y={{ ...SwiperAccessibility, ...navigation }}
            modules={[
              Navigation,
              Autoplay,
              EffectCoverflow,
              Keyboard,
              A11y,
            ]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            effect="coverflow"
            centeredSlides
            grabCursor
            slidesPerView="auto"
            slidesPerGroup={1}
            loop={images.length >= 8}
            speed={reduceMotion ? 0 : 1000}
            initialSlide={0}
            watchSlidesProgress
            coverflowEffect={{
              rotate: 35,
              stretch: 25,
              depth: 180,
              modifier: 1.2,
              scale: 0.88,
              slideShadows: false,
            }}
            autoplay={
              !reduceMotion && images.length > 1
                ? {
                    delay: 3000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
                : false
            }
            keyboard={{
              enabled: true,
              onlyInViewport: true,
            }}
            breakpoints={{
              320: {
                coverflowEffect: {
                  rotate: 25,
                  stretch: 10,
                  depth: 100,
                  modifier: 1,
                  scale: 0.9,
                  slideShadows: false,
                },
              },
              768: {
                coverflowEffect: {
                  rotate: 35,
                  stretch: 20,
                  depth: 150,
                  modifier: 1.1,
                  scale: 0.88,
                  slideShadows: false,
                },
              },
              1024: {
                coverflowEffect: {
                  rotate: 42,
                  stretch: 35,
                  depth: 200,
                  modifier: 1.2,
                  scale: 0.85,
                  slideShadows: false,
                },
              },
            }}
            className="gallery-swiper w-full !overflow-visible !py-4"
          >
            {images.map((item, index) => (
              <SwiperSlide
                key={item.id}
                className="!w-[180px] sm:!w-[220px] lg:!w-[250px] xl:!w-[280px]"
              >
                <button
                  type="button"
                  onClick={() => openPopup(index)}
                  aria-label={labels.viewPhoto.replace("{description}", () => item.alt)}
                  className="gallery-image group relative block h-[210px] w-full cursor-zoom-in overflow-hidden rounded-[24px] border border-white/25 bg-dark shadow-xl sm:h-[245px] lg:h-[300px]"
                >
                  {/* Gallery Image */}

                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 639px) 180px, (max-width: 1023px) 220px, 280px"
                    className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-110"
                  />

                  {/* Image Overlay */}

                  <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Expand Icon */}

                  <div className="absolute inset-0 grid place-items-center">
                    <span className="grid size-12 scale-75 place-items-center rounded-full border border-white/40 bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
                      <Maximize2 size={20} />
                    </span>
                  </div>

                  {/* Image Details */}

                  <div className="absolute inset-x-0 bottom-0 p-5 text-left text-white">
                    <p className="line-clamp-2 text-sm font-semibold">
                      {item.alt}
                    </p>
                  </div>

                  {/* Active Accent Line */}

                  <div className="gallery-accent absolute inset-x-0 bottom-0 h-1 origin-center scale-x-0 bg-primary transition-transform duration-500" />
                </button>
              </SwiperSlide>
            ))}
            <SwiperNavigation labels={navigation} slot="container-end" />
          </Swiper>
        </div>

        {/* Full Screen Image Popup */}

        <dialog
          ref={dialogRef}
          aria-label={labels.dialog}
          onCancel={(event) => {
            event.preventDefault();
            closePopup();
          }}
          className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-[#020711]/95 p-0 text-white backdrop:bg-black/80"
        >
          {activeImage && (
            <div
              className="relative flex h-full w-full flex-col items-center justify-center px-5 py-16 md:px-20"
              onClick={(event) => {
                if (event.target === event.currentTarget) {
                  closePopup();
                }
              }}
            >
              {/* Close Button */}

              <button
                type="button"
                autoFocus
                onClick={closePopup}
                aria-label={labels.close}
                className="absolute right-5 top-5 z-30 grid size-12 place-items-center rounded-full border border-white/20 bg-white/10 transition-colors hover:bg-primary md:right-8 md:top-8"
              >
                <X size={24} />
              </button>

              {/* Previous Image */}

              <button
                type="button"
                onClick={prevImage}
                aria-label={labels.previousImage}
                className="absolute left-3 top-1/2 z-20 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-dark/70 backdrop-blur-md transition-colors hover:bg-primary md:left-8 md:size-14"
              >
                <ChevronLeft size={25} />
              </button>

              {/* Popup Image */}

              <div
                ref={popupImageRef}
                className="relative h-[65dvh] w-full max-w-[1100px] md:h-[75dvh]"
              >
                <Image
                  key={activeImage.id}
                  src={activeImage.image}
                  alt={activeImage.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              {/* Next Image */}

              <button
                type="button"
                onClick={nextImage}
                aria-label={labels.nextImage}
                className="absolute right-3 top-1/2 z-20 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-dark/70 backdrop-blur-md transition-colors hover:bg-primary md:right-8 md:size-14"
              >
                <ChevronRight size={25} />
              </button>

              {/* Image Caption */}

              <p
                aria-live="polite"
                className="mt-5 max-w-[700px] text-center text-sm text-white/80 md:text-base"
              >
                {activeImage.alt}
              </p>

              {/* Popup Pagination */}

              <div className="mt-4 flex flex-wrap items-center justify-center gap-1">
                {images.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={labels.viewImage.replace("{number}", String(index + 1))}
                    aria-current={
                      activeIndex === index ? "true" : undefined
                    }
                    className="grid h-7 place-items-center px-1"
                  >
                    <span
                      className={`h-2 rounded-full transition-all duration-300 ${
                        activeIndex === index
                          ? "w-7 bg-primary"
                          : "w-2 bg-white/30"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </dialog>
      </section>
    </Container>
  );
}
