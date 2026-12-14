"use client";

import { useEffect, useRef, useState } from "react";
import reviewData from "./google-reviews.json";
import { googleReviewsUrl } from "./google-reviews";

const layouts = {
  desktop: {
    section: "bg-surface py-section-lg",
    content: "desktop-container gap-10",
    title: "text-headline-lg",
    header: "gap-6",
    heading: "gap-3",
    label: "text-label-md",
    rating: "text-headline-md",
    ratingRow: "gap-3",
    star: "text-title-lg",
    count: "text-body-md",
    button: "px-6 py-3 text-label-lg",
    cards: "auto-cols-[calc((100%_-_3rem)/3)] gap-6",
    card: "bg-surface-secondary p-6 gap-4",
    quote: "text-body-md",
    attribution: "border-t border-outline pt-3",
  },
  tablet: {
    section: "bg-surface px-6 py-12",
    content: "gap-6",
    title: "text-headline-md",
    header: "gap-4",
    heading: "gap-2",
    label: "text-label-sm",
    rating: "text-headline-sm",
    ratingRow: "gap-2.5",
    star: "text-title-md",
    count: "text-body-sm",
    button: "px-4 py-2 text-label-md",
    cards: "auto-cols-[calc((100%_-_2rem)/3)] gap-4",
    card: "bg-surface-secondary p-4 gap-3",
    quote: "text-body-sm",
    attribution: "border-t border-outline pt-2",
  },
  mobile: {
    section: "bg-surface-secondary border-y border-outline px-4 py-12",
    content: "gap-5",
    title: "text-headline-lg-mobile",
    header: "gap-4",
    heading: "gap-2",
    label: "text-label-sm",
    rating: "text-headline-sm",
    ratingRow: "gap-2",
    star: "text-title-md",
    count: "text-body-sm",
    button: "min-h-11 shrink-0 whitespace-nowrap px-1.5 text-label-sm tracking-normal",
    cards: "auto-cols-[100%] gap-4",
    card: "bg-surface p-5 gap-2",
    quote: "text-body-sm",
    attribution: "",
  },
};

const { overall_rating: averageRating, total_google_reviews_count: totalCount, reviews } = reviewData;
const rating = averageRating.toFixed(1);
const count = totalCount.toLocaleString("en-US");

export function ReviewsSection({ variant }: { variant: keyof typeof layouts }) {
  const layout = layouts[variant];
  const isMobile = variant === "mobile";
  const carousel = useRef<HTMLDivElement>(null);
  const [navigation, setNavigation] = useState({ previous: false, next: false });

  useEffect(() => {
    const rail = carousel.current;
    if (!rail) return;

    const update = () => {
      const previous = rail.scrollLeft > 1;
      const next = rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 1;
      setNavigation((current) => current.previous === previous && current.next === next ? current : { previous, next });
    };
    const observer = new ResizeObserver(update);
    observer.observe(rail);
    rail.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", update);
    };
  }, []);

  function moveReview(direction: -1 | 1) {
    const rail = carousel.current;
    const first = rail?.firstElementChild;
    const second = first?.nextElementSibling;
    if (!rail || !first || !second) return;

    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    rail.scrollBy({ left: step * direction });
  }

  const reviewsLink = (
    <a
      href={googleReviewsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={isMobile ? "View Google Reviews" : undefined}
      className={`inline-flex items-center rounded border border-primary bg-surface text-on-surface transition-colors duration-state-change hover:bg-surface-secondary ${isMobile ? "gap-1.5" : "gap-2 self-end"} ${layout.button}`}
    >
      <span>{isMobile ? "View Reviews" : "View Google Reviews"}</span>
      <span className="material-symbols-outlined text-title-md" aria-hidden="true">open_in_new</span>
    </a>
  );

  return (
    <section className={layout.section} aria-labelledby={`${variant}-reviews-title`}>
      <div className={`flex flex-col ${layout.content}`}>
        <div className={`flex flex-wrap items-end justify-between ${layout.header}`}>
          <div className={`flex flex-col ${isMobile ? "w-full" : ""} ${layout.heading}`}>
            <div className={isMobile ? "flex flex-wrap items-center justify-between gap-2" : undefined}>
              <span className={`inline-flex items-center rounded-sm bg-accent-tint py-1 uppercase text-on-accent-tint ${isMobile ? "px-2 tracking-normal" : "px-3 tracking-wider"} ${layout.label}`}>
                Customer Reviews
              </span>
              {isMobile && reviewsLink}
            </div>
            <h2 id={`${variant}-reviews-title`} className={`font-headline ${layout.title} uppercase tracking-tight text-on-surface`}>
              {isMobile ? `${rating} / 5.0 • ${count} Reviews` : "Driver & Fleet Feedback"}
            </h2>
            {!isMobile && (
              <div className={`flex flex-wrap items-center ${layout.ratingRow}`}>
                <span className={`font-headline tabular-nums text-on-surface ${layout.rating}`}>{rating} / 5.0</span>
                <span className="flex items-center text-on-surface" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className={`material-symbols-outlined icon-filled ${layout.star}`}>
                      {star <= averageRating ? "star" : star - averageRating < 1 ? "star_half" : "star_border"}
                    </span>
                  ))}
                </span>
                <span className={`tabular-nums text-on-surface-muted ${layout.count}`}>{count} Google Reviews</span>
              </div>
            )}
          </div>
          {!isMobile && reviewsLink}
        </div>
        {reviews.length > 0 && (
          <div className="flex min-w-0 flex-col gap-3">
            <div
              id={`${variant}-review-cards`}
              ref={carousel}
              role="region"
              aria-label="Google reviews carousel"
              tabIndex={0}
              className={`grid grid-flow-col items-stretch overflow-x-auto snap-x snap-mandatory scroll-smooth motion-reduce:scroll-auto [scrollbar-width:none] ${layout.cards}`}
            >
              {reviews.map((review) => (
                <article key={`${review.account_name}-${review.date}`} className={`flex min-w-0 snap-start flex-col rounded-md border border-outline ${layout.card}`}>
                  <blockquote className={`whitespace-pre-line break-words italic text-on-surface-muted ${layout.quote}`}>
                    {review.review}
                  </blockquote>
                  <div className={`mt-auto flex flex-wrap items-center justify-between gap-2 ${layout.attribution}`}>
                    <div className="min-w-0">
                      <p className="break-words text-label-md text-on-surface">{review.account_name}</p>
                      <p className="text-label-sm text-on-surface-muted">{review.date}</p>
                    </div>
                    <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" translate="no" className="whitespace-nowrap text-sm text-[#5e5e5e] hover:underline">
                      Google Maps
                    </a>
                  </div>
                </article>
              ))}
            </div>
            {(navigation.previous || navigation.next) && (
              <div className="flex justify-end gap-2">
                {([-1, 1] as const).map((direction) => (
                  <button
                    key={direction}
                    type="button"
                    aria-controls={`${variant}-review-cards`}
                    aria-label={direction < 0 ? "Previous Google review" : "Next Google review"}
                    disabled={direction < 0 ? !navigation.previous : !navigation.next}
                    onClick={() => moveReview(direction)}
                    className="inline-grid size-11 place-items-center rounded border border-outline bg-surface text-primary hover:bg-surface-secondary disabled:opacity-40"
                  >
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {direction < 0 ? "chevron_left" : "chevron_right"}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
