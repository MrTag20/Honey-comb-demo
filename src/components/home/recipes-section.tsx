"use client";

import React, { useState } from "react";
import { RECIPES, type RecipeItem } from "../../data/homepage";
import { EyebrowBlossom } from "./illustrations";

export function RecipesSection() {
  const [selected, setSelected] = useState<RecipeItem | null>(null);

  return (
    <section id="recipes" className="nh-section nh-recipes" aria-labelledby="recipes-heading">
      <div className="nh-container">
        <header className="nh-header" data-reveal>
          <div className="nh-eyebrow">
            <span className="nh-rule" aria-hidden="true" />
            <EyebrowBlossom className="nh-eyebrow-flower" />
            <span>Recipes</span>
            <EyebrowBlossom className="nh-eyebrow-flower" />
            <span className="nh-rule" aria-hidden="true" />
          </div>
          <h2 id="recipes-heading" className="nh-title">
            Honey in Everyday <span>Life</span>
          </h2>
          <p className="nh-subtitle">
            Simple ideas, delicious recipes and natural ways to enjoy honey.
          </p>
        </header>

        <div className="nh-recipe-grid">
          {RECIPES.map((recipe, idx) => (
            <article
              key={recipe.id}
              className="nh-recipe-card"
              data-reveal
              style={{ ["--step-delay" as string]: `${idx * 90}ms` }}
            >
              <div className="nh-recipe-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={recipe.image} alt={recipe.title} loading="lazy" />
              </div>
              <div className="nh-recipe-body">
                <div>
                  <h3>{recipe.title}</h3>
                  <p>{recipe.description}</p>
                </div>
                <button
                  type="button"
                  className="nh-recipe-arrow"
                  aria-label={`View serving tip for ${recipe.title}`}
                  onClick={() => setSelected(recipe)}
                >
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {selected && (
          <div
            className="nh-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="recipe-modal-title"
            onClick={() => setSelected(null)}
          >
            <div className="nh-modal" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="nh-modal-close"
                aria-label="Close recipe note"
                onClick={() => setSelected(null)}
              >
                ×
              </button>
              <span className="nh-modal-kicker">{selected.pairing}</span>
              <h3 id="recipe-modal-title">{selected.title}</h3>
              <p>{selected.tip}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
