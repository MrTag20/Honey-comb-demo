import React from "react";
import { HONEYS } from "../../config";
import { BRAND_INFO, FOOTER_NAV, PRODUCTS } from "../../data/homepage";

export function FooterSection() {
  return (
    <footer className="nh-footer">
      <div className="nh-footer-pattern" aria-hidden="true" />

      <div className="nh-container nh-footer-grid">
        <div className="nh-footer-brand">
          <a href="#" className="nh-footer-logo" aria-label={`${BRAND_INFO.name} home`}>
            <span className="nh-footer-hex" aria-hidden="true" />
            <span>{BRAND_INFO.name}</span>
          </a>
          <p className="nh-footer-tagline">{BRAND_INFO.tagline}.</p>
          <p className="nh-footer-origins">
            Single-origin harvests from {HONEYS.map((h) => h.origin).join(", ")}.
          </p>
        </div>

        <div className="nh-footer-col">
          <h3>Explore</h3>
          <ul>
            {FOOTER_NAV.map((item) => (
              <li key={item.label}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="nh-footer-col">
          <h3>Our Products</h3>
          <ul>
            {PRODUCTS.map((product) => (
              <li key={product.id}>
                <a href="#products">{product.name}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="nh-footer-col">
          <h3>Harvests &amp; Contact</h3>
          <p className="nh-footer-note">
            All jars offered in 250 g and 500 g sizes ({BRAND_INFO.currency}).
          </p>
          <p className="nh-footer-note">
            Direct store contact and social profile links have not been configured in project data yet.
          </p>
        </div>
      </div>

      <div className="nh-container nh-footer-bottom">
        <p>© 2026 {BRAND_INFO.name}. {BRAND_INFO.tagline}.</p>
        <p>Preserving wildflower valleys, one harvest at a time.</p>
      </div>
    </footer>
  );
}
