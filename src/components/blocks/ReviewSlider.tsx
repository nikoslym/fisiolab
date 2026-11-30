"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { ReviewQuote } from "@/content/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function shuffleReviews(items: ReviewQuote[]): ReviewQuote[] {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

export function ReviewSlider({
  reviews,
  previousLabel = "Previous reviews",
  nextLabel = "Next reviews",
}: {
  reviews: ReviewQuote[];
  previousLabel?: string;
  nextLabel?: string;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [ordered, setOrdered] = useState(reviews);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setOrdered(shuffleReviews(reviews));
  }, [reviews]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const update = () => {
      const max = scroller.scrollWidth - scroller.clientWidth;
      setCanScrollPrev(scroller.scrollLeft > 4);
      setCanScrollNext(scroller.scrollLeft < max - 4);
    };

    update();
    scroller.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      scroller.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ordered]);

  useEffect(() => {
    if (paused || ordered.length < 2) return;

    const id = window.setInterval(() => {
      const scroller = scrollerRef.current;
      if (!scroller) return;
      const card = scroller.querySelector<HTMLElement>("[data-review-card]");
      if (!card) return;
      const step = card.offsetWidth + 16;
      const max = scroller.scrollWidth - scroller.clientWidth;
      const nextLeft = scroller.scrollLeft + step;
      scroller.scrollTo({
        left: nextLeft >= max - 4 ? 0 : nextLeft,
        behavior: "smooth",
      });
    }, 6500);

    return () => window.clearInterval(id);
  }, [ordered, paused]);

  const scrollByCard = (direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const card = scroller.querySelector<HTMLElement>("[data-review-card]");
    if (!card) return;
    const step = card.offsetWidth + 16;
    scroller.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  if (ordered.length === 0) return null;

  return (
    <div
      className="mt-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="relative">
        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Google reviews"
        >
          {ordered.map((review, index) => (
            <article
              key={`${review.author}-${index}`}
              data-review-card
              className="relative w-[min(100%,22rem)] shrink-0 snap-start overflow-hidden rounded-2xl border bg-white p-6 shadow-sm sm:w-[calc(50%-0.5rem)]"
            >
              <div className="mb-3 flex items-center gap-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    className="text-brand-aqua size-4 fill-current"
                  />
                ))}
              </div>
              <span
                aria-hidden="true"
                className="text-brand-aqua/40 absolute top-8 right-4 font-serif text-5xl leading-none"
              >
                “
              </span>
              <blockquote className="relative z-10">
                <p className="text-brand-blue-deep text-base leading-7 font-medium">
                  {review.text}
                </p>
                <footer className="mt-4">
                  <cite className="text-brand-blue-deep/70 text-sm font-semibold not-italic">
                    {review.author}
                  </cite>
                </footer>
              </blockquote>
            </article>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={previousLabel}
            disabled={!canScrollPrev}
            onClick={() => scrollByCard(-1)}
            className={cn(!canScrollPrev && "opacity-40")}
          >
            <ChevronLeft />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={nextLabel}
            disabled={!canScrollNext}
            onClick={() => scrollByCard(1)}
            className={cn(!canScrollNext && "opacity-40")}
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
