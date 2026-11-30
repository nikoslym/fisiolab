import { Star } from "lucide-react";
import type { ReviewSummary as ReviewSummaryContent } from "@/content/types";
import { ReviewSlider } from "@/components/blocks/ReviewSlider";
import { Button } from "@/components/ui/button";

export function ReviewSummary({
  heading,
  content,
  reviewCount,
  previousLabel,
  nextLabel,
}: {
  heading: string;
  content: ReviewSummaryContent;
  reviewCount?: number;
  previousLabel?: string;
  nextLabel?: string;
}) {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">{heading}</h2>
      </div>

      {typeof reviewCount === "number" && (
        <div className="bg-brand-mesh mt-10 overflow-hidden rounded-2xl px-6 py-8 text-center text-white sm:px-10">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-8">
            <p className="text-5xl font-bold tracking-tight sm:text-6xl">
              {reviewCount}+
            </p>
            <div className="text-left">
              <div className="flex items-center gap-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="text-brand-aqua size-5 fill-current"
                  />
                ))}
              </div>
              <p className="mt-2 text-sm tracking-wide text-white/80 uppercase">
                Google Reviews
              </p>
            </div>
          </div>
        </div>
      )}

      <ReviewSlider
        reviews={content.reviews}
        previousLabel={previousLabel}
        nextLabel={nextLabel}
      />

      {content.externalLink?.href && (
        <div className="mt-10 text-center">
          <Button asChild size="lg">
            <a
              href={content.externalLink.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {content.externalLink.label}
            </a>
          </Button>
        </div>
      )}
    </div>
  );
}
