"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { BRAND_INFO, PRODUCTS, type ProductCardItem } from "../../data/homepage";
import { addToBasket } from "../../lib/basket";
import { BotanicalCorner, EyebrowBlossom } from "./illustrations";

type ProductsSectionProps = {
  onAdded?: (product: ProductCardItem) => void;
};

export function ProductsSection({ onAdded }: ProductsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const updateCount = () => {
      const w = window.innerWidth;
      if (w < 640) setVisibleCount(1);
      else if (w < 1080) setVisibleCount(2);
      else setVisibleCount(4);
    };
    updateCount();
    window.addEventListener("resize", updateCount, { passive: true });
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  const total = PRODUCTS.length;
  const maxStart = Math.max(0, total - visibleCount);
  const startIndex = Math.min(activeIndex, maxStart);

  const step = useCallback(
    (dir: 1 | -1) => {
      setActiveIndex((prev) => {
        const next = prev + dir;
        if (next < 0) return total - 1;
        if (next >= total) return 0;
        return next;
      });
    },
    [total],
  );

  const handlePointerDown = (e: React.PointerEvent) => {
    swipeStart.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!swipeStart.current) return;
    const dx = e.clientX - swipeStart.current.x;
    const dy = e.clientY - swipeStart.current.y;
    swipeStart.current = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      step(dx < 0 ? 1 : -1);
    }
  };

  const handleAdd = (product: ProductCardItem) => {
    addToBasket(1);
    setJustAddedId(product.id);
    onAdded?.(product);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1500);
  };

  return (
    <section id="products" className="nh-section nh-products" aria-labelledby="products-heading">
      <BotanicalCorner side="left" />
      <BotanicalCorner side="right" />

      {/* Subtle floating petals & bee accents matching hero mood */}
      {/* eslint-disable @next/next/no-img-element */}
      <img
        src="https://smartduke.studio/demo/necta/img/bit-04.webp"
        alt=""
        aria-hidden="true"
        className="nh-float-petal nh-float-petal--a"
      />
      <img
        src="https://smartduke.studio/demo/necta/img/bit-02.webp"
        alt=""
        aria-hidden="true"
        className="nh-float-bee nh-float-bee--products"
      />
      {/* eslint-enable @next/next/no-img-element */}

      <div className="nh-container">
        <header className="nh-header" data-reveal>
          <div className="nh-eyebrow">
            <span className="nh-rule" aria-hidden="true" />
            <EyebrowBlossom className="nh-eyebrow-flower" />
            <span>Our Products</span>
            <EyebrowBlossom className="nh-eyebrow-flower" />
            <span className="nh-rule" aria-hidden="true" />
          </div>
          <h2 id="products-heading" className="nh-title">
            Explore Our Honey <span>Collection</span>
          </h2>
          <p className="nh-subtitle">
            A delightful range of pure, single-origin honeys for every taste and occasion.
          </p>
        </header>

        <div
          className="nh-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Honey collection"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          <button
            type="button"
            className="nh-arrow nh-arrow--prev"
            onClick={() => step(-1)}
            aria-label="Previous honey"
          >
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
              <path d="M12.5 4.5 L7 10 L12.5 15.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="nh-viewport">
            <div
              className="nh-track"
              style={{
                ["--cols" as string]: visibleCount,
                ["--offset" as string]: startIndex,
              }}
            >
              {PRODUCTS.map((product, index) => {
                const isActive = index === activeIndex;
                const added = justAddedId === product.id;
                return (
                  <article
                    key={product.id}
                    className={`nh-product-card${isActive ? " is-active" : ""}`}
                    style={{ ["--card-accent" as string]: product.accent }}
                    onClick={() => setActiveIndex(index)}
                  >
                    <div className="nh-product-media">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.image}
                        alt={product.name}
                        className={product.blendMultiply ? "is-multiply" : ""}
                        loading="lazy"
                      />
                    </div>
                    <div className="nh-product-body">
                      <h3>{product.name}</h3>
                      <p>{product.description}</p>
                      <div className="nh-product-meta">
                        <div className="nh-price-group">
                          <span className="nh-price">
                            {BRAND_INFO.currency}
                            {product.price}
                          </span>
                          <span className="nh-weight">{product.weight}</span>
                        </div>
                        <button
                          type="button"
                          className={`nh-cart-btn${added ? " is-added" : ""}`}
                          aria-label={`Add ${product.name} (${product.weight}) to basket`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveIndex(index);
                            handleAdd(product);
                          }}
                        >
                          {added ? (
                            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
                              <path d="M4.5 10.5 L8.2 14.2 L15.5 6.5" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          ) : (
                            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true">
                              <path
                                d="M3.5 5 H6.2 L8.3 14.5 H18.2 L20.2 8 H7.2"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <circle cx="9.6" cy="18.2" r="1.4" fill="currentColor" />
                              <circle cx="17.2" cy="18.2" r="1.4" fill="currentColor" />
                            </svg>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            className="nh-arrow nh-arrow--next"
            onClick={() => step(1)}
            aria-label="Next honey"
          >
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
              <path d="M7.5 4.5 L13 10 L7.5 15.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className="nh-dots" role="tablist" aria-label="Choose a honey">
          {PRODUCTS.map((product, index) => (
            <button
              key={product.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Show ${product.name}`}
              className={`nh-dot${index === activeIndex ? " is-active" : ""}`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
