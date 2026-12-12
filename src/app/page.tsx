"use client";

import Link from "next/link";
import { HOME, ROADMAP, SITE } from "@/lib/data";
import { CopyButton } from "@/components/CopyButton";
import { ArrowUpRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[680px] px-5 md:px-8 py-16 md:py-24">
      <h1 className="text-[32px] md:text-[40px] font-semibold tracking-tight mb-3">
        FairMed AI
      </h1>
      <p className="text-[16px] md:text-[18px] leading-relaxed mb-8 text-muted">
        {HOME.subtitle}
      </p>

      <hr className="my-8 border-theme" />

      <p className="text-[15px] leading-[1.8] mb-6">
        {HOME.intro}
      </p>

      <p className="text-[15px] leading-[1.8] mb-8">
        {HOME.finding}
      </p>

      <div
        className="border rounded-lg p-5 mb-8"
        style={{ borderColor: "rgba(245, 158, 11, 0.5)" }}
      >
        <div className="flex items-center gap-3 mb-2">
          <span className="text-[11px] font-mono tracking-wider uppercase px-2 py-0.5 rounded text-amber-600 dark:text-amber-400 bg-amber-600/10">
            Under Peer Review
          </span>
          <span className="text-[12px] font-mono text-muted">IBMED-S-26-01479 · Dec 11, 2026</span>
        </div>
        <p className="text-[14px] leading-[1.8] mb-2">
          <strong>Negative-result methodology audit (not an AI improvement).</strong> Simple photometric
          augmentation from 29 dark melanomas (290 images) does NOT close the skin-tone gap.
        </p>
        <p className="text-[13px] leading-[1.8] text-muted mb-3">
          <span className="font-medium" style={{ color: "var(--fg)" }}>Under peer review at Intelligence-Based Medicine, Elsevier</span>{" "}
          (IBMED-S-26-01479) — Dec 11, 2026. Previously desk-rejected by Computers in Biology and Medicine
          (CMPB-D-26-08933, Nov 2026). Leakage-audited (SHA256/perceptual provenance; zero test overlap).
          DDI-only, no external validation.
        </p>
        <Link
          href="/papers/fairderm-audit"
          className="link-accent text-[14px] font-medium inline-flex items-center gap-1"
        >
          Full paper <span className="ml-0.5">→</span>
        </Link>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px]">
        <a href="/FairDerm.pdf" target="_blank" rel="noopener noreferrer" className="link-accent font-medium inline-flex items-center gap-1">
          Paper (29 pp) <ArrowUpRight size={13} />
        </a>
        <a
          href="https://doi.org/10.5281/zenodo.21543769"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2"
          aria-label="DOI 10.5281/zenodo.21543769"
        >
          <img
            src="https://img.shields.io/badge/DOI-10.5281%2Fzenodo.21543769-blue"
            alt="DOI: 10.5281/zenodo.21543769"
            className="h-[20px] w-auto"
          />
        </a>
        <a
          href="https://github.com/FairMedAI/fairderm-audit"
          target="_blank"
          rel="noopener noreferrer"
          className="link-accent inline-flex items-center gap-1"
        >
          GitHub <ArrowUpRight size={13} />
        </a>
        <span className="inline-flex items-center gap-2 text-[13px] font-mono text-muted">
          {SITE.doi}
          <CopyButton text={SITE.doi} label="copy" />
        </span>
      </div>

      <hr className="my-8 border-theme" />

      <section>
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-4 text-muted">
          Roadmap
        </h2>
        <div className="space-y-0">
          {ROADMAP.map((item, i) => (
            <div
              key={i}
              className="flex items-center justify-between py-3 border-t border-theme"
            >
              <span className="text-[15px]">{item.domain}</span>
              <span
                className={`text-[11px] font-mono tracking-wider uppercase px-2 py-0.5 rounded ${
                  item.status === "live"
                    ? "text-green-600 dark:text-green-400 bg-green-600/10"
                    : item.status === "next"
                      ? "text-amber-600 dark:text-amber-400 bg-amber-600/10"
                      : "text-muted bg-[color-mix(in_srgb,var(--fg)_6%,transparent)]"
                }`}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
