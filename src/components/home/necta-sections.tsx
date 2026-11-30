"use client";

import React, { useEffect, useState } from "react";
import type { ProductCardItem } from "../../data/homepage";
import { BRAND_INFO } from "../../data/homepage";
import { useBasket } from "../../lib/basket";
import { FooterSection } from "./footer-section";
import { NewsletterSection } from "./newsletter-section";
import { ProcessSection } from "./process-section";
import { ProductsSection } from "./products-section";
import { RecipesSection } from "./recipes-section";
import { ReviewsSection } from "./reviews-section";
import { StorySection } from "./story-section";
import "./sections.css";

export function NectaSections() {
  const basketCount = useBasket();
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!nodes.length) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      nodes.forEach((n) => n.setAttribute("data-reveal", "in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" },
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  const handleProductAdded = (product: ProductCardItem) => {
    setToast(`Added ${product.name} (${product.weight}) · ${BRAND_INFO.currency}${product.price}`);
  };

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  return (
    <div className="nh-flow">
      <ProductsSection onAdded={handleProductAdded} />
      <StorySection />
      <ProcessSection />
      <RecipesSection />
      <ReviewsSection />
      <NewsletterSection />
      <FooterSection />

      {toast && (
        <div className="nh-toast" role="status" aria-live="polite">
          <span>{toast}</span>
          <strong>Basket: {basketCount}</strong>
        </div>
      )}
    </div>
  );
}
