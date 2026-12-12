"use client";

import Link from "next/link";
import { WP1_DETAIL, WP1_BADGE, WP1_FINDINGS, SITE, BIBTEX, METRICS_JSON } from "@/lib/data";
import { CopyButton } from "@/components/CopyButton";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function WP1DetailPage() {
  return (
    <div className="mx-auto max-w-[680px] px-5 md:px-8 py-16 md:py-24">
      <Link
        href="/papers"
        className="inline-flex items-center gap-2 text-[13px] mb-8 transition-opacity hover:opacity-70 text-muted"
      >
        <ArrowLeft size={14} /> All papers
      </Link>

      <div className="inline-flex items-center gap-2 mb-3 flex-wrap">
        <span className="text-[11px] font-mono tracking-wider uppercase px-2 py-0.5 rounded text-amber-600 dark:text-amber-400 bg-amber-600/10">
          Under Peer Review
        </span>
        <span className="text-[11px] font-mono tracking-wider uppercase px-2 py-0.5 rounded text-green-600 dark:text-green-400 bg-green-600/10">
          {WP1_BADGE.label}
        </span>
      </div>
      <p className="text-[12px] text-muted mb-4">
        {WP1_BADGE.note}
      </p>

      <p className="text-[13px] leading-[1.7] mb-4" style={{ color: "var(--fg)" }}>
        <strong>Negative-result methodology audit (not an AI improvement).</strong> Simple photometric
        augmentation from 29 dark melanomas (290 images) does NOT close the skin-tone gap.
      </p>

      <div className="flex flex-wrap items-center gap-3 mb-4 text-[12px] font-mono text-muted">
        <span>WP1</span>
        <span>·</span>
        <span className="text-amber-700 dark:text-amber-400 font-medium">Under peer review</span>
      </div>
      <p className="text-[12px] font-mono text-muted mb-2">
        Intelligence-Based Medicine, Elsevier (IBMED-S-26-01479) — submitted Dec 11, 2026
      </p>
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <p className="text-[12px] font-mono text-muted">
          Previously desk-rejected by Computers in Biology and Medicine (CMPB-D-26-08933, Nov 2026)
        </p>
        <a
          href="https://doi.org/10.5281/zenodo.21543769"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center"
          aria-label="DOI 10.5281/zenodo.21543769"
        >
          <img
            src="https://img.shields.io/badge/DOI-10.5281%2Fzenodo.21543769-blue"
            alt="DOI: 10.5281/zenodo.21543769"
            className="h-[20px] w-auto"
          />
        </a>
      </div>

      <h1 className="text-[24px] md:text-[30px] font-semibold leading-snug mb-8">
        FairDerm: Evaluating the Limits of Photometric Augmentation for Skin-Tone Fairness in Melanoma Detection
      </h1>

      {/* Status / Result */}
      <section className="mb-10">
        <div
          className="border rounded-lg p-5"
          style={{ borderColor: "rgba(245, 158, 11, 0.5)" }}
        >
          <div className="flex items-center gap-3 mb-3 flex-wrap">
            <span className="text-[11px] font-mono tracking-wider uppercase px-2 py-0.5 rounded text-amber-600 dark:text-amber-400 bg-amber-600/10">
              Status · Under Peer Review
            </span>
            <span className="text-[12px] font-mono text-muted">IBMED-S-26-01479 · Dec 11, 2026</span>
          </div>
          <p className="text-[14px] leading-[1.8] mb-3">
            <strong>Negative-result methodology audit (not an AI improvement).</strong> Simple
            photometric augmentation from 29 dark melanomas (290 images) does NOT close the
            skin-tone gap.
          </p>
          <p className="text-[13px] leading-[1.8] mb-3 text-muted">
            Previously CMPB-D-26-08933, desk reject (Nov 2026). Leakage-audited: 290 synthetic
            images were generated exclusively from the 29 training-split dark melanomas; per-image
            SHA256 and perceptual provenance confirm zero overlap with the 132 test images.
          </p>
          <p className="text-[13px] leading-[1.8] mb-0 text-muted">
            DDI-only (n=656), no external validation. Results are dominated by seed-to-seed and
            training-seed variability.
          </p>
        </div>
      </section>

      {/* Results */}
      <section className="mb-10">
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-4 text-muted">
          Results (multi-seed primary)
        </h2>
        <div className="border border-theme rounded-lg p-5 mb-4">
          <p className="text-[11px] font-mono tracking-widest uppercase mb-3 text-muted">Primary — 5 seeds (42–46)</p>
          <div className="grid grid-cols-2 gap-6 mb-4">
            <div className="text-center">
              <p className="text-[24px] font-semibold">0.575 ± 0.145</p>
              <p className="text-[12px] font-mono text-muted">Dark AUROC (baseline)</p>
            </div>
            <div className="text-center">
              <p className="text-[24px] font-semibold">0.604 ± 0.152</p>
              <p className="text-[12px] font-mono text-muted">Dark AUROC (+ augmentation)</p>
            </div>
          </div>
          <div className="text-center border-t border-theme pt-4">
            <p className="text-[14px] text-muted mb-1">Paired Dark AUROC delta (primary)</p>
            <p className="text-[22px] font-semibold">+0.028 <span className="text-[14px] font-normal text-muted">[-0.001, 0.058] NS</span></p>
            <p className="text-[12px] font-mono text-muted mt-1">Light–Dark gap unchanged. No clear effect.</p>
          </div>
        </div>

        <div className="border border-theme rounded-lg p-4 mb-4">
          <p className="text-[11px] font-mono tracking-widest uppercase mb-2 text-muted">Seed-42 reference (one draw — not headline)</p>
          <p className="text-[14px] leading-[1.8]">
            Dark AUROC 0.547 → 0.481, delta −0.066, p=0.962. One draw from a high-variance
            distribution (Dark test n=10 melanomas, SD ~0.15); do not present as the headline result.
          </p>
        </div>

        <h3 className="text-[13px] font-semibold mb-3">Composition / weighting arms (2x2, seed-42)</h3>
        <table className="w-full text-[13px] font-mono mb-2" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr className="border-theme" style={{ borderBottom: "1px solid" }}>
              <th className="text-left py-2 font-normal text-muted">Arm</th>
              <th className="text-left py-2 font-normal text-muted">pos_weight</th>
              <th className="text-left py-2 font-normal text-muted">Dark AUROC</th>
              <th className="text-left py-2 font-normal text-muted">Gap (L−D)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-theme" style={{ borderBottom: "1px solid" }}>
              <td className="py-2">Static</td>
              <td className="py-2">2.8529</td>
              <td className="py-2">0.484</td>
              <td className="py-2">-0.222</td>
            </tr>
            <tr className="border-theme" style={{ borderBottom: "1px solid" }}>
              <td className="py-2">Recomputed</td>
              <td className="py-2">0.7423</td>
              <td className="py-2">0.478</td>
              <td className="py-2">-0.222</td>
            </tr>
            <tr className="border-theme" style={{ borderBottom: "1px solid" }}>
              <td className="py-2">Symmetric (+101 dark benigns)</td>
              <td className="py-2">1.0</td>
              <td className="py-2">0.550</td>
              <td className="py-2">-0.141</td>
            </tr>
          </tbody>
        </table>
        <p className="text-[12px] text-muted leading-[1.7]">
          Shows a composition/weighting confound (29→290 with static weight shifts ratio 102/291→392/291, ~3.8x overweighting; balanced 0.7423), not an augmentation effect.
        </p>
      </section>

      {/* Key Findings */}
      <section className="mb-10">
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-4 text-muted">
          Key Findings
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {WP1_FINDINGS.map((f, i) => (
            <div key={i} className="border border-theme rounded-lg p-4">
              <span className="text-[12px] font-mono tracking-widest uppercase block mb-2 text-muted">
                0{i + 1}
              </span>
              <h3 className="text-[14px] font-semibold mb-1">{f.title}</h3>
              <p className="text-[13px] leading-relaxed text-muted">{f.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Caveat */}
      <section className="mb-10">
        <div
          className="border rounded-lg p-5 text-[14px] leading-[1.8] text-muted"
          style={{ borderColor: "rgba(245, 158, 11, 0.5)" }}
        >
          <span className="block font-medium mb-1" style={{ color: "#f59e0b" }}>
            Caveat
          </span>
          DDI-only (n=656), no external validation. Dark test subgroup has only 10 melanomas
          (per-seed SD ~0.15), so single-split comparisons are fragile; multi-seed results are primary.
          Results are directional and dominated by variability. Negative result — no improvement claim.
        </div>
      </section>

      {/* Abstract */}
      <section className="mb-10">
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-3 text-muted">
          Abstract
        </h2>
        <p className="text-[15px] leading-[1.8]">
          {WP1_DETAIL.abstract}
        </p>
      </section>

      {/* Methods */}
      <section className="mb-10">
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-4 text-muted">
          Methods
        </h2>
        <div className="space-y-0">
          {WP1_DETAIL.methods.map((row, i) => (
            <div
              key={i}
              className="py-3 border-t border-theme"
            >
              <span className="text-[12px] font-mono tracking-widest uppercase block mb-1 text-muted">
                {row.aspect}
              </span>
              <span className="text-[14px] leading-relaxed">{row.detail}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Tables Summary */}
      <section className="mb-10">
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-4 text-muted">
          Tables 1-9 Summary
        </h2>
        <div className="space-y-0">
          {WP1_DETAIL.tables.map((table, i) => (
            <div
              key={i}
              className="py-3 border-t border-theme"
            >
              <span className="text-[12px] font-mono mr-2 text-muted">
                {table.id}
              </span>
              <span className="text-[13px] font-medium">{table.title}</span>
              <span className="text-[13px] ml-2 text-muted">{table.summary}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Limitations */}
      <section id="limitations" className="mb-10">
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-4 text-muted">
          Limitations
        </h2>
        <ol className="space-y-3">
          {WP1_DETAIL.limitations.map((lim, i) => (
            <li key={i} className="flex flex-col gap-1 border border-theme rounded-lg p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono mt-0.5 shrink-0 text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`text-[11px] font-mono tracking-wider uppercase px-2 py-0.5 rounded ${
                    lim.severity === "High"
                      ? "text-red-600 dark:text-red-400 bg-red-600/10"
                      : "text-amber-600 dark:text-amber-400 bg-amber-600/10"
                  }`}
                >
                  {lim.severity}
                </span>
                <span className="text-[14px] font-semibold">{lim.title}</span>
              </div>
              <span className="text-[13px] leading-relaxed text-muted ml-6">
                {lim.detail}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <hr className="my-10 border-theme" />

      {/* Citation */}
      <section className="mb-8">
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-3 text-muted">
          Citation
        </h2>
        <pre className="text-[11px] font-mono leading-relaxed whitespace-pre-wrap p-4 rounded-lg mb-3 text-muted" style={{ backgroundColor: "color-mix(in srgb, var(--fg) 3%, transparent)" }}>
          {BIBTEX}
        </pre>
        <div className="flex gap-4 text-[13px]">
          <CopyButton text={BIBTEX} label="Copy BibTeX" />
          <CopyButton text={SITE.doi} label="Copy DOI" />
        </div>
      </section>

      {/* Metrics */}
      <section className="mb-8">
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-3 text-muted">
          metrics (primary + seed-42 reference)
        </h2>
        <pre className="text-[11px] font-mono leading-relaxed whitespace-pre-wrap p-4 rounded-lg mb-3 text-muted" style={{ backgroundColor: "color-mix(in srgb, var(--fg) 3%, transparent)" }}>
          {JSON.stringify(METRICS_JSON, null, 2)}
        </pre>
        <CopyButton text={JSON.stringify(METRICS_JSON, null, 2)} label="Copy" />
      </section>

      {/* Downloads */}
      <section>
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-3 text-muted">
          Downloads
        </h2>
        <div className="space-y-3 text-[14px]">
          <a
            href="/FairDerm.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-theme font-medium link-accent hover:underline"
          >
            Paper (29 pp, IBMED-S-26-01479) <ArrowUpRight size={13} />
          </a>
          <br />
          <a
            href="https://doi.org/10.5281/zenodo.21543769"
            target="_blank"
            rel="noopener noreferrer"
            className="link-accent inline-flex items-center gap-1 hover:underline"
          >
            DOI (concept, always latest): 10.5281/zenodo.21543769 <ArrowUpRight size={13} />
          </a>
          <br />
          <a href="https://github.com/FairMedAI/fairderm-audit" target="_blank" rel="noopener noreferrer" className="link-accent inline-flex items-center gap-1 hover:underline">
            Code + splits + hashes (GitHub) <ArrowUpRight size={13} />
          </a>
        </div>
      </section>
    </div>
  );
}
