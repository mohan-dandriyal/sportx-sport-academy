"use client";

import { gsap } from "gsap";
import { ArrowUpRight, Menu, X } from "lucide-react";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import type { headerDataType } from "@/types/template.type";

import Brand from "./Brand";
import Container from "./Container";

const navLink =
  "relative whitespace-nowrap [font-family:Georgia,serif] text-[#454545] transition-colors duration-300 ease-out hover:text-[#245475] aria-[current=location]:text-[#245475]";

const action =
  "group relative isolate overflow-hidden items-center justify-center whitespace-nowrap rounded-sm border border-[#111] bg-[#080808] px-[clamp(0.65rem,1.9vw,1.75rem)] [font-family:Arial,sans-serif] font-semibold leading-normal text-white transition-colors duration-300 hover:border-[#245475] aria-[current=location]:border-[#245475] aria-[current=location]:bg-[#245475]";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Header({
  data,
}: {
  data: headerDataType;
}) {
  const { logo, logoAlt, logoLink, labels, navLinks, contactButton } = data;

  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const [activeUrl, setActiveUrl] = useState(
    navLinks[0]?.url ?? ""
  );

  const reduceMotion = useReducedMotion();

  const activeTransition = reduceMotion
    ? { duration: 0 }
    : {
        type: "spring" as const,
        stiffness: 350,
        damping: 32,
        mass: 0.8,
      };

  /* =====================================
     GSAP Header Entrance Animation
  ===================================== */

  useLayoutEffect(() => {
    if (!header.current) return;

    const media = gsap.matchMedia(header.current);

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.from("[data-header-reveal]", {
          autoAlpha: 0,
          y: -12,
          duration: 0.65,
          stagger: 0.075,
          ease: "power3.out",
          clearProps: "opacity,visibility,transform",
        });
      }
    );

    return () => media.revert();
  }, []);

  /* =====================================
     Sticky Header & Active Scroll Spy
  ===================================== */

  useEffect(() => {
    const headerElement = header.current;

    if (!headerElement) return;

    const root = document.documentElement;

    let headerHeight = 0;
    let frame: number | null = null;

    const sectionUrls = [
      ...new Set(
        [...navLinks.map(({ url }) => url), contactButton.url]
          .filter(
            (url) =>
              url.startsWith("#") && url.length > 1
          )
      ),
    ];

    const update = () => {
      frame = null;

      const scrollY = window.scrollY;

      setIsScrolled(scrollY > 20);

      const sections = sectionUrls
        .flatMap((url) => {
          const element = document.getElementById(
            url.slice(1)
          );

          return element
            ? [
                {
                  url,
                  top: element.getBoundingClientRect().top,
                },
              ]
            : [];
        })
        .sort((a, b) => a.top - b.top);

      if (!sections.length) return;

      // Active section detection position
      const readingLine = headerHeight + 30;

      let active = sections[0].url;

      for (const section of sections) {
        if (section.top <= readingLine) {
          active = section.url;
        } else {
          break;
        }
      }

      // Activate the last section at page bottom
      const atBottom =
        scrollY > 0 &&
        scrollY + window.innerHeight >=
          root.scrollHeight - 5;

      if (atBottom) {
        active = sections[sections.length - 1].url;
      }

      setActiveUrl((previous) =>
        previous === active ? previous : active
      );
    };

    const scheduleUpdate = () => {
      if (frame === null) {
        frame = window.requestAnimationFrame(update);
      }
    };

    const resize = () => {
      headerHeight =
        headerElement.getBoundingClientRect().height;

      root.style.setProperty(
        "--site-header-offset",
        `${headerHeight + 12}px`
      );

      scheduleUpdate();
    };

    const observer = new ResizeObserver(resize);

    observer.observe(headerElement);

    window.addEventListener("scroll", scheduleUpdate, {
      passive: true,
    });

    window.addEventListener("resize", resize);
    window.addEventListener("hashchange", scheduleUpdate);
    window.addEventListener("load", scheduleUpdate);

    resize();

    return () => {
      observer.disconnect();

      if (frame !== null) {
        window.cancelAnimationFrame(frame);
      }

      root.style.removeProperty("--site-header-offset");

      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", resize);
      window.removeEventListener("hashchange", scheduleUpdate);
      window.removeEventListener("load", scheduleUpdate);
    };
  }, [navLinks, contactButton.url]);

  /* =====================================
     Close Mobile Menu On Outside Click
  ===================================== */

  useEffect(() => {
    if (!menuOpen) return;

    const handleOutsideClick = (event: PointerEvent) => {
      if (
        header.current &&
        !header.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
    };
  }, [menuOpen]);

  /* =====================================
     Close Mobile Menu On Desktop Resize
  ===================================== */

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1024px)"
    );

    const handleResize = () => {
      if (media.matches) {
        setMenuOpen(false);
      }
    };

    handleResize();

    media.addEventListener("change", handleResize);

    return () => {
      media.removeEventListener("change", handleResize);
    };
  }, []);

  return (
    <header
      ref={header}
      className={`sticky top-0 z-50 w-full bg-white text-[#161616] transition-shadow duration-300
        [&_:focus-visible]:outline-2
        [&_:focus-visible]:outline-offset-4
        [&_:focus-visible]:outline-[#245475]
        ${
          isScrolled
            ? "shadow-[0_5px_25px_#00000012]"
            : "shadow-none"
        }
      `}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <Container className="flex min-h-[70px] items-center justify-between gap-4 sm:gap-6 lg:min-h-[clamp(4.5rem,7.6vw,6rem)] lg:gap-[clamp(1rem,3vw,3rem)]">

        {/* Brand Logo */}

        <div
          className="me-auto min-w-0"
          data-header-reveal
        >
          <Brand
            src={logo}
            alt={logoAlt}
            linkTo={logoLink}
          />
        </div>

        {/* =====================================
            Desktop Navigation
        ===================================== */}

        <LayoutGroup id="desktop-header-navigation">
          <nav
            className="hidden items-center gap-[clamp(0.65rem,2.5vw,3rem)] whitespace-nowrap lg:flex"
            aria-label={labels.desktopNavigation}
          >
            {navLinks.map(({ id, url, label }) => {
              const isActive = activeUrl === url;

              return (
                <a
                  key={id}
                  href={url}
                  data-header-reveal
                  aria-current={
                    isActive ? "location" : undefined
                  }
                  className={`${navLink} group py-3 text-[clamp(0.6875rem,1.45vw,1rem)] leading-normal`}
                >
                  {/* Navigation Label */}

                  <span className="relative z-10">
                    {label}
                  </span>

                  {/* Inactive Menu Hover Underline */}

                  {!isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-1 h-[2px] origin-center scale-x-0 rounded-full bg-[#245475]/40 transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                    />
                  )}

                  {/* Smooth Sliding Active Underline */}

                  {isActive && (
                    <motion.span
                      layoutId="desktop-active-indicator"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-1 h-[2px] rounded-full bg-[#245475]"
                      transition={activeTransition}
                    />
                  )}
                </a>
              );
            })}
          </nav>
        </LayoutGroup>

        <div
          data-header-reveal
          className="shrink-0"
        >
          {/* =====================================
              Desktop Contact Button
          ===================================== */}

          <motion.a
            href={contactButton.url}
            aria-current={
              activeUrl === contactButton.url
                ? "location"
                : undefined
            }
            className={`${action} hidden min-h-[clamp(2.75rem,4.5vw,3.5rem)] gap-2 text-[clamp(0.6875rem,1.35vw,0.9375rem)] lg:inline-flex`}
            whileHover={
              reduceMotion ? undefined : { y: -2 }
            }
            whileTap={
              reduceMotion ? undefined : { scale: 0.97 }
            }
          >
            {/* Animated Hover Background */}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 origin-left scale-x-0 bg-[#245475] transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 group-aria-[current=location]:scale-x-100 motion-reduce:transition-none"
            />

            <span>{contactButton.text}</span>

            <ArrowUpRight
              size={17}
              aria-hidden="true"
              className="shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            />
          </motion.a>

          {/* =====================================
              Mobile Menu Toggle
          ===================================== */}

          <motion.button
            ref={menuButton}
            type="button"
            aria-label={menuOpen ? labels.closeMenu : labels.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
            whileTap={
              reduceMotion ? undefined : { scale: 0.94 }
            }
            className={`grid size-11 shrink-0 cursor-pointer place-items-center rounded-sm border text-white transition-colors duration-300 lg:hidden
              ${
                menuOpen
                  ? "border-[#245475] bg-[#245475]"
                  : "border-[#111] bg-[#080808] hover:border-[#245475] hover:bg-[#245475]"
              }
            `}
          >
            <AnimatePresence
              mode="wait"
              initial={false}
            >
              <motion.span
                key={menuOpen ? "close" : "menu"}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        rotate: -45,
                        scale: 0.8,
                      }
                }
                animate={{
                  opacity: 1,
                  rotate: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  rotate: reduceMotion ? 0 : 45,
                  scale: reduceMotion ? 1 : 0.8,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.18,
                }}
              >
                {menuOpen ? (
                  <X size={22} aria-hidden="true" />
                ) : (
                  <Menu size={22} aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </Container>

      {/* =====================================
          Mobile Navigation
      ===================================== */}

      <div
        id="mobile-navigation"
        className="absolute inset-x-0 top-full lg:hidden"
        inert={!menuOpen}
      >
        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.nav
              aria-label={labels.mobileNavigation}
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      height: 0,
                    }
              }
              animate={{
                opacity: 1,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                height: 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.35,
                ease: EASE,
              }}
              className="overflow-hidden border-t border-[#ededed] bg-white shadow-[0_12px_25px_#00000015]"
            >
              <div className="max-h-[calc(100dvh-var(--site-header-offset,82px))] overflow-y-auto overscroll-contain px-4 py-4 sm:px-6">

                {/* Mobile Navigation Links */}

                <LayoutGroup id="mobile-header-navigation">
                  {navLinks.map(
                    ({ id, url, label }, index) => {
                      const isActive = activeUrl === url;

                      return (
                        <motion.a
                          key={id}
                          href={url}
                          aria-current={
                            isActive
                              ? "location"
                              : undefined
                          }
                          onClick={() =>
                            setMenuOpen(false)
                          }
                          initial={
                            reduceMotion
                              ? false
                              : {
                                  opacity: 0,
                                  x: -15,
                                }
                          }
                          animate={{
                            opacity: 1,
                            x: 0,
                          }}
                          transition={{
                            duration: reduceMotion
                              ? 0
                              : 0.35,
                            delay: reduceMotion
                              ? 0
                              : index * 0.045,
                            ease: EASE,
                          }}
                          className={`${navLink} group isolate mb-1 flex min-h-12 items-center justify-between overflow-hidden rounded-md px-4 py-3.5 text-base leading-normal hover:bg-[#245475]/5`}
                        >
                          {/* Animated Active Background */}

                          {isActive && (
                            <motion.span
                              layoutId="mobile-active-background"
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 -z-10 rounded-md bg-[#245475]/10"
                              transition={activeTransition}
                            />
                          )}

                          {/* Animated Active Left Border */}

                          {isActive && (
                            <motion.span
                              layoutId="mobile-active-border"
                              aria-hidden="true"
                              className="pointer-events-none absolute bottom-2 left-0 top-2 w-[3px] rounded-full bg-[#245475]"
                              transition={activeTransition}
                            />
                          )}

                          {/* Navigation Label */}

                          <span
                            className={`relative z-10 transition-colors duration-300 ${
                              isActive
                                ? "font-semibold text-[#245475]"
                                : ""
                            }`}
                          >
                            {label}
                          </span>

                          {/* Active Menu Indicator */}

                          <motion.span
                            aria-hidden="true"
                            initial={false}
                            animate={{
                              opacity: isActive ? 1 : 0,
                              scale: isActive ? 1 : 0.5,
                            }}
                            transition={{
                              duration: reduceMotion
                                ? 0
                                : 0.25,
                            }}
                            className="size-2 shrink-0 rounded-full bg-[#245475]"
                          />
                        </motion.a>
                      );
                    }
                  )}
                </LayoutGroup>

                {/* =====================================
                    Mobile Contact Button
                ===================================== */}

                <motion.a
                  href={contactButton.url}
                  aria-current={
                    activeUrl === contactButton.url
                      ? "location"
                      : undefined
                  }
                  onClick={() => setMenuOpen(false)}
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                          y: 10,
                        }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.35,
                    delay: reduceMotion ? 0 : 0.2,
                    ease: EASE,
                  }}
                  whileTap={
                    reduceMotion
                      ? undefined
                      : { scale: 0.98 }
                  }
                  className={`${action} mt-5 flex min-h-12 w-full gap-2 px-5 py-3.5 text-sm`}
                >
                  {/* Animated Contact Background */}

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 origin-left scale-x-0 bg-[#245475] transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 group-active:scale-x-100 group-aria-[current=location]:scale-x-100 motion-reduce:transition-none"
                  />

                  <span>{contactButton.text}</span>

                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                  />
                </motion.a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
