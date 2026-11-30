"use client";

import React, { useState } from "react";
import { EyebrowBlossom, HoneycombCluster } from "./illustrations";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{ type: "error" | "preview"; message: string } | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }
    setStatus({
      type: "preview",
      message: `Frontend preview only — no newsletter service is connected yet, so "${trimmed}" was not saved.`,
    });
  };

  return (
    <section id="newsletter" className="nh-section nh-newsletter" aria-labelledby="newsletter-heading">
      <div className="nh-newsletter-bg" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://smartduke.studio/demo/necta/img/world-05.webp" alt="" className="nh-newsletter-meadow" />
        <div className="nh-newsletter-scrim" />
      </div>

      <div className="nh-container">
        <div className="nh-newsletter-card" data-reveal>
          <HoneycombCluster className="nh-nl-comb nh-nl-comb--left" />
          <HoneycombCluster className="nh-nl-comb nh-nl-comb--right" />

          <div className="nh-eyebrow">
            <span className="nh-rule" aria-hidden="true" />
            <EyebrowBlossom className="nh-eyebrow-flower" />
            <span>Newsletter</span>
            <EyebrowBlossom className="nh-eyebrow-flower" />
            <span className="nh-rule" aria-hidden="true" />
          </div>

          <h2 id="newsletter-heading" className="nh-title">
            Stay in the <span>Hive</span>
          </h2>
          <p className="nh-subtitle">
            Get honey tips, new harvests and special offers in your inbox.
          </p>

          <form className="nh-nl-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="newsletter-email" className="nh-sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              autoComplete="email"
              className="nh-nl-input"
            />
            <button type="submit" className="nh-pill-cta nh-nl-submit">
              Subscribe
            </button>
          </form>

          {status && (
            <p
              className={`nh-nl-status${status.type === "error" ? " is-error" : ""}`}
              role="status"
              aria-live="polite"
            >
              {status.message}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
