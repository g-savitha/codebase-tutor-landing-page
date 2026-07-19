"use client";

import { Collapsible, CollapsibleGroup } from "@astryxdesign/core/Collapsible";
import { marketplaceUrl, setupSteps } from "../../content/setup";

export function SetupGuide() {
  return (
    <section className="setup section-shell" id="setup" aria-labelledby="setup-title">
      <header className="section-heading setup-heading">
        <p className="eyebrow">Setup notebook · draft 01</p>
        <h2 id="setup-title">Ready when your stack is.</h2>
        <p>
          Follow the verified installation path below, then configure the provider and audio options that fit your setup.
        </p>
      </header>
      <article className="setup-panel">
        <header className="setup-panel-header">
          <span>ai-codesensei/setup</span>
          <span>6 checkpoints</span>
        </header>
        <CollapsibleGroup type="single" defaultValue="prerequisites" hasDividers>
          {setupSteps.map((step) => (
            <Collapsible
              key={step.id}
              value={step.id}
              trigger={
                <span className="setup-trigger">
                  <span className="step-number">{step.number}</span>
                  <span className="setup-trigger-copy">
                    <strong>{step.title}</strong>
                    <small>{step.summary}</small>
                  </span>
                  <span className={`status-token status-${step.status}`}>
                    {step.status === "verified" ? "verified" : "to add"}
                  </span>
                </span>
              }
            >
              <p className="setup-detail">
                {step.id === "install" ? (
                  <>
                    {step.detail}{" "}
                    <a className="marketplace-link" href={marketplaceUrl} target="_blank" rel="noreferrer">
                      Open the Marketplace listing ↗
                    </a>
                  </>
                ) : step.detail}
              </p>
            </Collapsible>
          ))}
        </CollapsibleGroup>
      </article>
    </section>
  );
}
