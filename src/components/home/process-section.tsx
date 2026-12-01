import React from "react";
import { PROCESS_STEPS, withBasePath } from "../../data/homepage";
import { ProcessHexIcon, StepArrow } from "./illustrations";

export function ProcessSection() {
  return (
    <section id="process" className="nh-section nh-process" aria-labelledby="process-heading">
      <div className="nh-process-sky" aria-hidden="true">
        {/* eslint-disable @next/next/no-img-element */}
        <img src="https://smartduke.studio/demo/necta/img/bit-05.webp" alt="" className="nh-pcloud nh-pcloud--1" />
        <img src="https://smartduke.studio/demo/necta/img/bit-06.webp" alt="" className="nh-pcloud nh-pcloud--2" />
        <img src={withBasePath("/img/meadow-hills.jpg")} alt="" className="nh-meadow-backdrop" />
        {/* eslint-enable @next/next/no-img-element */}
        <div className="nh-process-particles">
          <span style={{ ["--px-x" as string]: "14%", ["--px-y" as string]: "22%", ["--px-d" as string]: "0s" }} />
          <span style={{ ["--px-x" as string]: "33%", ["--px-y" as string]: "38%", ["--px-d" as string]: "1.4s" }} />
          <span style={{ ["--px-x" as string]: "56%", ["--px-y" as string]: "19%", ["--px-d" as string]: "2.6s" }} />
          <span style={{ ["--px-x" as string]: "74%", ["--px-y" as string]: "34%", ["--px-d" as string]: "0.8s" }} />
          <span style={{ ["--px-x" as string]: "88%", ["--px-y" as string]: "26%", ["--px-d" as string]: "2.1s" }} />
        </div>
      </div>

      <div className="nh-container nh-process-inner">
        <header className="nh-header" data-reveal>
          <div className="nh-eyebrow">
            <span className="nh-rule" aria-hidden="true" />
            <span>From Hive to Jar</span>
            <span className="nh-rule" aria-hidden="true" />
          </div>
          <h2 id="process-heading" className="nh-title">
            From Hive to Jar
          </h2>
          <p className="nh-subtitle">
            A simple, transparent process that keeps nature&apos;s goodness intact.
          </p>
        </header>

        <ol className="nh-steps">
          {PROCESS_STEPS.map((item, idx) => (
            <React.Fragment key={item.step}>
              <li
                className="nh-step"
                data-reveal
                style={{ ["--step-delay" as string]: `${idx * 120}ms` }}
              >
                <span className="nh-step-tag">{item.step}</span>
                <ProcessHexIcon icon={item.icon} />
                <h3>
                  {item.number}. {item.title}
                </h3>
                <p>{item.description}</p>
              </li>
              {idx < PROCESS_STEPS.length - 1 && (
                <li className="nh-step-connector" aria-hidden="true">
                  <StepArrow className="nh-step-arrow" />
                </li>
              )}
            </React.Fragment>
          ))}
        </ol>
      </div>
    </section>
  );
}
