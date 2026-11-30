"use client";

import React, { useState } from "react";
import { STORY_CONTENT } from "../../data/homepage";
import { BeehiveLineArt, HoneycombCluster } from "./illustrations";

export function StorySection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="story" className="nh-section nh-story" aria-labelledby="story-heading">
      <div className="nh-container nh-story-grid">
        <div className="nh-story-visual" data-reveal>
          <div className="nh-blob-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={STORY_CONTENT.beekeeperImage}
              alt="Beekeeper inspecting a golden honeycomb frame covered with honeybees"
              loading="lazy"
            />
          </div>
          <div className="nh-hex-inset">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={STORY_CONTENT.blossomImage}
              alt="Honeybee gathering nectar on a white flower blossom"
              loading="lazy"
            />
          </div>
        </div>

        <div className="nh-story-copy" data-reveal>
          <div className="nh-story-decor" aria-hidden="true">
            <svg className="nh-flight-path" viewBox="0 0 180 76" fill="none">
              <path
                d="M12 64 C52 72, 74 20, 126 24 C148 26, 160 40, 170 46"
                stroke="#da8c37"
                strokeWidth="1.8"
                strokeDasharray="5 5"
                strokeLinecap="round"
              />
            </svg>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={STORY_CONTENT.beeImage} alt="" className="nh-story-bee" />
            <HoneycombCluster className="nh-story-comb" />
          </div>

          <div className="nh-eyebrow nh-eyebrow--left">
            <span className="nh-rule" aria-hidden="true" />
            <span>{STORY_CONTENT.label}</span>
            <span className="nh-rule" aria-hidden="true" />
          </div>

          <h2 id="story-heading" className="nh-title nh-title--left">
            A Closer <span>Bond</span> with Nature
          </h2>
          <p className="nh-story-desc">{STORY_CONTENT.description}</p>

          {expanded && (
            <div className="nh-story-more">
              {STORY_CONTENT.extended.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          )}

          <button
            type="button"
            className="nh-pill-cta"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? "Show Less" : STORY_CONTENT.cta}
            <span aria-hidden="true">{expanded ? "↑" : "→"}</span>
          </button>

          <BeehiveLineArt className="nh-story-hives" />
        </div>
      </div>
    </section>
  );
}
