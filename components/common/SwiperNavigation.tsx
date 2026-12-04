import { ChevronLeft, ChevronRight } from "lucide-react";

export const swiperNavigation = {
  prevEl: ".swiper-previous",
  nextEl: ".swiper-next",
  addIcons: false,
  lockClass: "swiper-nav-locked",
};

export default function SwiperNavigation({
  labels,
  slot,
  overlay = false,
}: {
  labels: { prevSlideMessage: string; nextSlideMessage: string };
  slot: "container-end";
  overlay?: boolean;
}) {
  const button = "grid size-11 cursor-pointer place-items-center rounded-full border transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-default disabled:opacity-40 [&.swiper-nav-locked]:hidden";
  const theme = overlay
    ? "border-white/40 bg-dark/60 text-white backdrop-blur-sm"
    : "border-foreground/30 bg-background text-foreground";

  return (
    <div
      slot={slot}
      className={`flex gap-2 ${overlay ? "absolute right-4 bottom-4 z-20 sm:right-6 sm:bottom-6 lg:right-10 lg:bottom-10" : "mt-4 justify-center"}`}
    >
      <button type="button" aria-label={labels.prevSlideMessage} className={`swiper-previous ${button} ${theme}`}>
        <ChevronLeft size={20} aria-hidden="true" />
      </button>
      <button type="button" aria-label={labels.nextSlideMessage} className={`swiper-next ${button} ${theme}`}>
        <ChevronRight size={20} aria-hidden="true" />
      </button>
    </div>
  );
}
