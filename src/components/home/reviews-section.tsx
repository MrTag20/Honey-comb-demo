"use client";

import React, { useRef, useState } from "react";
import { REVIEWS, type ReviewItem } from "../../data/homepage";
import { EyebrowBlossom } from "./illustrations";

export function ReviewsSection() {
  const [active, setActive] = useState(0);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  const step = (dir: 1 | -1) => {
    setActive((prev) => (prev + dir + REVIEWS.length) % REVIEWS.length);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    swipeStart.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!swipeStart.current) return;
    const dx = e.clientX - swipeStart.current.x;
    const dy = e.clientY - swipeStart.current.y;
    swipeStart.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      step(dx < 0 ? 1 : -1);
    }
  };

  const renderCard = (review: ReviewItem, idx: number) => (
    <article
      key={review.id}
      className="nh-review-card"
      data-reveal
      style={{ ["--step-delay" as string]: `${idx * 90}ms` }}
    >
      <div className="nh-review-head">
        {review.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={review.avatar} alt="" className="nh-review-avatar" />
        ) : (
          <span className="nh-review-avatar nh-review-avatar--neutral" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
              <polygon
                points="12,2 21,7 21,17 12,22 3,17 3,7"
                fill="rgba(239,122,26,0.18)"
                stroke="#d97316"
                strokeWidth="1.5"
              />
              <circle cx="12" cy="10" r="2.8" fill="#8b4d1d" opacity="0.7" />
              <path d="M7.5 17 C8.6 14.5, 15.4 14.5, 16.5 17" stroke="#8b4d1d" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
            </svg>
          </span>
        )}
        <div className="nh-review-meta">
          {review.name ? <strong className="nh-review-name">{review.name}</strong> : null}
          <span className="nh-review-badge">{review.badge}</span>
          {typeof review.rating === "number" && (
            <span className="nh-review-stars" aria-label={`${review.rating} out of 5`}>
              {"★".repeat(review.rating)}
            </span>
          )}
        </div>
      </div>
      <p className="nh-review-text">{review.text}</p>
    </article>
  );

  return (
    <section id="reviews" className="nh-section nh-reviews" aria-labelledby="reviews-heading">
      <div className="nh-container">
        <header className="nh-header" data-reveal>
          <div className="nh-eyebrow">
            <span className="nh-rule" aria-hidden="true" />
            <EyebrowBlossom className="nh-eyebrow-flower" />
            <span>Community</span>
            <EyebrowBlossom className="nh-eyebrow-flower" />
            <span className="nh-rule" aria-hidden="true" />
          </div>
          <h2 id="reviews-heading" className="nh-title">
            What Our Customers <span>Say</span>
          </h2>
          <p className="nh-subtitle">
            Notes from our single-origin harvests. Verified buyer reviews will appear here once connected.
          </p>
        </header>

        {/* Desktop & tablet 3-column grid */}
        <div className="nh-reviews-grid">{REVIEWS.map((review, idx) => renderCard(review, idx))}</div>

        {/* Mobile gentle swipe carousel */}
        <div
          className="nh-reviews-mobile"
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer reviews"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          <div className="nh-reviews-track" style={{ ["--rev-idx" as string]: active }}>
            {REVIEWS.map((review, idx) => (
              <div key={review.id} className="nh-reviews-slide">
                {renderCard(review, idx)}
              </div>
            ))}
          </div>
          <div className="nh-dots" role="tablist" aria-label="Choose a review">
            {REVIEWS.map((review, idx) => (
              <button
                key={review.id}
                type="button"
                role="tab"
                aria-selected={idx === active}
                aria-label={`Show note ${idx + 1}`}
                className={`nh-dot${idx === active ? " is-active" : ""}`}
                onClick={() => setActive(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
