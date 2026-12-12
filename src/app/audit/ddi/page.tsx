import Link from "next/link";
import { ArrowLeft, ArrowDown, ArrowUpRight } from "lucide-react";

const VERIFY_CODE = `import json

with open("splits/ddi_split_seed42.json") as f:
    splits = json.load(f)

overlap = set(splits["train"]) & set(splits["test"])
print(f"Overlap: {len(overlap)}")  # must be 0`;

export default function DDIAuditPage() {
  return (
    <div className="mx-auto max-w-[680px] px-5 md:px-8 py-16 md:py-24">
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[13px] transition-opacity hover:opacity-70 text-muted"
        >
          <ArrowLeft size={14} /> Home
        </Link>
        <span className="text-muted">·</span>
        <a
          href="https://github.com/FairMedAI/fairderm-audit"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[13px] transition-opacity hover:opacity-70 text-muted"
        >
          GitHub <ArrowUpRight size={12} />
        </a>
      </div>

      {/* ── 1. Header ────────────────────────────────────── */}
      <h1 className="text-[28px] md:text-[36px] font-semibold tracking-tight mb-3">
        DDI Audit Report
      </h1>
      <p className="text-[15px] leading-[1.8] text-muted mb-5">
        Diverse Dermatology Images — Daneshjou et al. 2022 (Stanford)
      </p>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="text-[11px] font-mono tracking-wider uppercase px-2 py-0.5 rounded text-green-600 dark:text-green-400 bg-green-600/10">
          Verified
        </span>
        <span className="text-[11px] font-mono tracking-wider uppercase px-2 py-0.5 rounded text-green-600 dark:text-green-400 bg-green-600/10">
          656 images
        </span>
        <span className="text-[11px] font-mono tracking-wider uppercase px-2 py-0.5 rounded text-green-600 dark:text-green-400 bg-green-600/10">
          0 leakage
        </span>
        <span className="text-[11px] font-mono tracking-wider uppercase px-2 py-0.5 rounded text-amber-600 dark:text-amber-400 bg-amber-600/10">
          Under Peer Review · IBMED-S-26-01479 · Dec 11, 2026
        </span>
      </div>

      <div className="flex flex-wrap gap-3 text-[13px] mb-8">
        <a
          href="https://doi.org/10.1126/sciadv.abq6147"
          target="_blank"
          rel="noopener noreferrer"
          className="link-accent inline-flex items-center gap-1"
        >
          DDI Paper <ArrowUpRight size={12} />
        </a>
        <span className="text-muted">·</span>
        <a
          href="https://stanfordaimi.stanford.edu/ddi-diverse-dermatology-images/"
          target="_blank"
          rel="noopener noreferrer"
          className="link-accent inline-flex items-center gap-1"
        >
          DDI Dataset <ArrowUpRight size={12} />
        </a>
      </div>

      <hr className="my-8 border-theme" />

      {/* ── 2. Summary Grid ──────────────────────────────── */}
      <section className="mb-12">
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-4 text-muted">
          Summary
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="border border-theme rounded-lg p-4 text-center">
            <p className="text-[28px] font-semibold">656</p>
            <p className="text-[11px] font-mono text-muted uppercase">Total images</p>
          </div>
          <div className="border border-theme rounded-lg p-4 text-center">
            <p className="text-[28px] font-semibold">0</p>
            <p className="text-[11px] font-mono text-muted uppercase">Duplicates (SHA256)</p>
          </div>
          <div className="border border-theme rounded-lg p-4 text-center">
            <p className="text-[28px] font-semibold">0</p>
            <p className="text-[11px] font-mono text-muted uppercase">Leakage</p>
          </div>
          <div className="border border-theme rounded-lg p-4 text-center">
            <p className="text-[28px] font-semibold">60/20/20</p>
            <p className="text-[11px] font-mono text-muted uppercase">Split · seed 42</p>
          </div>
        </div>
      </section>

      {/* ── 3. Split Table ───────────────────────────────── */}
      <section className="mb-12">
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-4 text-muted">
          Split
        </h2>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-[11px] font-mono tracking-wider uppercase px-2 py-0.5 rounded text-green-600 dark:text-green-400 bg-green-600/10">
            Verified — Zero Leakage
          </span>
        </div>

        <table
          className="w-full text-[13px] font-mono mb-4"
          style={{ borderCollapse: "collapse" }}
        >
          <thead>
            <tr className="border-theme" style={{ borderBottom: "1px solid" }}>
              <th className="text-left py-2 font-normal text-muted">Split</th>
              <th className="text-left py-2 font-normal text-muted">Count</th>
              <th className="text-left py-2 font-normal text-muted">%</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-theme" style={{ borderBottom: "1px solid" }}>
              <td className="py-2">Train</td>
              <td className="py-2">393</td>
              <td className="py-2">59.9%</td>
            </tr>
            <tr className="border-theme" style={{ borderBottom: "1px solid" }}>
              <td className="py-2">Val</td>
              <td className="py-2">131</td>
              <td className="py-2">20.0%</td>
            </tr>
            <tr className="border-theme" style={{ borderBottom: "1px solid" }}>
              <td className="py-2">Test</td>
              <td className="py-2">132</td>
              <td className="py-2">20.1%</td>
            </tr>
            <tr className="border-theme" style={{ borderBottom: "1px solid" }}>
              <td className="py-2 font-medium">Total</td>
              <td className="py-2 font-medium">656</td>
              <td className="py-2 font-medium">100%</td>
            </tr>
          </tbody>
        </table>

        <p className="text-[14px] text-muted">
          Stratified by skin_tone × malignant, seed 42, 60/20/20 → 393/131/132. Train dark melanoma: 29 — the
          source pool for the 290 synthetic dark-skin melanoma images (train-only).
        </p>
      </section>

      {/* ── 4. Representation ────────────────────────────── */}
      <section className="mb-12">
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-4 text-muted">
          Representation
        </h2>

        <div className="border border-theme rounded-lg p-4 mb-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-[24px] font-semibold">~60%</p>
              <p className="text-[12px] font-mono text-muted">Whole DDI · Dark (V–VI)</p>
            </div>
            <div>
              <p className="text-[24px] font-semibold">~25%</p>
              <p className="text-[12px] font-mono text-muted">Whole DDI · Medium (III–IV)</p>
            </div>
            <div>
              <p className="text-[24px] font-semibold">~15%</p>
              <p className="text-[12px] font-mono text-muted">Whole DDI · Light (I–II)</p>
            </div>
          </div>
        </div>

        <p className="text-[14px] text-muted">
          DDI is intentionally enriched for dark skin tones — the inverse of
          typical dermatology datasets. Test set (n=132): 42 Light / 48 Medium /
          42 Dark, 10 melanomas per reported subgroup.
        </p>
      </section>

      {/* ── 5. Fairness Gap ──────────────────────────────── */}
      <section className="mb-12">
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-4 text-muted">
          Fairness Gap
        </h2>

        <h3 className="text-[14px] font-semibold mb-3">Primary Result (5 seeds, 42–46)</h3>
        <p className="text-[13px] text-muted mb-4">
          <strong>Negative-result methodology audit (not an AI improvement).</strong> Simple photometric
          augmentation from 29 dark melanomas (290 images) does NOT close the skin-tone gap.
        </p>

        <table className="w-full text-[13px] font-mono mb-4" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr className="border-theme" style={{ borderBottom: "1px solid" }}>
              <th className="text-left py-2 font-normal text-muted">Result</th>
              <th className="text-left py-2 font-normal text-muted">Dark AUROC</th>
              <th className="text-left py-2 font-normal text-muted">Delta</th>
              <th className="text-left py-2 font-normal text-muted">Gap (L−D)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-theme" style={{ borderBottom: "1px solid" }}>
              <td className="py-2">Primary baseline (5 seeds)</td>
              <td className="py-2">0.575 ± 0.145</td>
              <td className="py-2">--</td>
              <td className="py-2 font-medium">unchanged</td>
            </tr>
            <tr className="border-theme" style={{ borderBottom: "1px solid" }}>
              <td className="py-2">Primary + augmentation (5 seeds)</td>
              <td className="py-2">0.604 ± 0.152</td>
              <td className="py-2">+0.028 [-0.001, 0.058] NS</td>
              <td className="py-2 font-medium">unchanged</td>
            </tr>
            <tr className="border-theme" style={{ borderBottom: "1px solid" }}>
              <td className="py-2">Seed-42 reference (one draw)</td>
              <td className="py-2">0.547 → 0.481</td>
              <td className="py-2 text-muted">-0.066 (p=0.962)</td>
              <td className="py-2 text-muted">not headline</td>
            </tr>
          </tbody>
        </table>
        <p className="text-[13px] text-muted mb-4">
          Seed-42 is one draw from a high-variance distribution (Dark test n=10 melanomas, SD ~0.15), not the headline.
        </p>

        <h3 className="text-[14px] font-semibold mb-3">Composition / weighting arms (2x2)</h3>
        <table className="w-full text-[13px] font-mono mb-4" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr className="border-theme" style={{ borderBottom: "1px solid" }}>
              <th className="text-left py-2 font-normal text-muted">Arm</th>
              <th className="text-left py-2 font-normal text-muted">pos_weight</th>
              <th className="text-left py-2 font-normal text-muted">Dark AUROC</th>
              <th className="text-left py-2 font-normal text-muted">Gap (L−D)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-theme" style={{ borderBottom: "1px solid" }}><td className="py-2">Static</td><td className="py-2">2.8529</td><td className="py-2">0.484</td><td className="py-2">-0.222</td></tr>
            <tr className="border-theme" style={{ borderBottom: "1px solid" }}><td className="py-2">Recomputed</td><td className="py-2">0.7423</td><td className="py-2">0.478</td><td className="py-2">-0.222</td></tr>
            <tr className="border-theme" style={{ borderBottom: "1px solid" }}><td className="py-2">Symmetric (+101 dark benigns)</td><td className="py-2">1.0</td><td className="py-2">0.550</td><td className="py-2">-0.141</td></tr>
          </tbody>
        </table>
        <p className="text-[13px] text-muted">
          Composition/weighting confound, not an augmentation effect.
        </p>
      </section>

      {/* ── 5b. Synthetic Pipeline ───────────────────────── */}
      <section className="mb-12">
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-4 text-muted">
          Synthetic Pipeline
        </h2>

        <div className="flex items-center gap-3 mb-4">
          <span className="text-[11px] font-mono tracking-wider uppercase px-2 py-0.5 rounded text-green-600 dark:text-green-400 bg-green-600/10">
            Leakage-proof — SHA256 verified
          </span>
        </div>

        <p className="text-[14px] leading-[1.8] text-muted mb-4">
          All 290 synthetic dark-skin melanoma images were generated exclusively
          from the 29 training-split dark melanomas (train-only, never val/test).
          Per-image SHA256 and perceptual provenance confirm zero overlap with the 132 test
          images. Median similarity 0.9985 (near-duplicates); no GAN/diffusion, no FID, no clinician review.
        </p>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="border border-theme rounded-lg p-4">
            <p className="text-[24px] font-semibold">290</p>
            <p className="text-[11px] font-mono text-muted uppercase">Synthetic dark melanoma</p>
          </div>
          <div className="border border-theme rounded-lg p-4">
            <p className="text-[24px] font-semibold">29</p>
            <p className="text-[11px] font-mono text-muted uppercase">Train-split source images</p>
          </div>
          <div className="border border-theme rounded-lg p-4">
            <p className="text-[24px] font-semibold text-green-600 dark:text-green-400">0</p>
            <p className="text-[11px] font-mono text-muted uppercase">Test overlap (SHA256)</p>
          </div>
        </div>

        <p className="text-[14px] text-muted mt-4">
          Takeaway: simple photometric augmentation cannot meaningfully close the
          skin-tone gap (negative result). The next step is richer generative models,
          evaluated under the same leakage-audited, multi-seed protocol.
        </p>
      </section>

      {/* ── 6. Files ─────────────────────────────────────── */}
      <section className="mb-12">
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-4 text-muted">
          Files
        </h2>
        <div className="space-y-3 text-[14px]">
          <a
            href="/archive/ddi_split_seed42.json"
            download
            className="link-accent inline-flex items-center gap-1"
          >
            ddi_split_seed42.json <ArrowDown size={13} />
          </a>
          <p className="text-[12px] text-muted -mt-1 ml-5">
            SHA-256 hashes included. All filenames per partition.
          </p>

          <a
            href="/archive/dermatology-sample.zip"
            download
            className="link-accent inline-flex items-center gap-1"
          >
            dermatology-sample.zip <ArrowDown size={13} />
          </a>
          <p className="text-[12px] text-muted -mt-1 ml-5">
            10 real DDI images for demo and tool testing.
          </p>

          <div className="pt-2 flex flex-wrap gap-3 text-[13px]">
            <Link href="/methods" className="link-accent inline-flex items-center gap-1">
              Protocol → /methods
            </Link>
            <span className="text-muted">·</span>
            <Link href="/tools/scanner" className="link-accent inline-flex items-center gap-1">
              Verify → /tools/scanner
            </Link>
          </div>
        </div>
      </section>

      {/* ── 7. How to Verify ─────────────────────────────── */}
      <section className="mb-12">
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-4 text-muted">
          How to Verify
        </h2>
        <pre
          className="text-[11px] font-mono leading-relaxed whitespace-pre-wrap p-4 rounded-lg mb-4 text-muted overflow-x-auto"
          style={{ backgroundColor: "color-mix(in srgb, var(--fg) 3%, transparent)" }}
        >
          {VERIFY_CODE}
        </pre>
        <p className="text-[14px] text-muted">
          Expected output: <code className="font-mono text-[13px]">Overlap: 0</code>.
          Any non-zero result indicates leakage.
        </p>
      </section>

      {/* ── 8. Caveat ───────────────────────────────────── */}
      <section className="mb-12">
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-4 text-muted">
          Caveat
        </h2>
        <div
          className="border rounded-lg p-5 text-[14px] leading-[1.8] text-muted"
          style={{ borderColor: "rgba(245, 158, 11, 0.5)" }}
        >
          <span className="block font-medium mb-1" style={{ color: "#f59e0b" }}>
            Caveat
          </span>
          DDI-only (n=656), no external validation. Dark test subgroup has only 10 melanomas
          (per-seed SD ~0.15); multi-seed evaluation is primary. Results are directional and
          dominated by variability. Negative result — no improvement claim.
        </div>
      </section>

      {/* ── 9. Limitations ──────────────────────────────── */}
      <section className="mb-12">
        <h2 className="text-[12px] font-mono tracking-widest uppercase mb-4 text-muted">
          Limitations
        </h2>
        <p className="text-[15px] leading-[1.8]">
          Not clinical. Checks file hashes only. Small subgroup sizes (10 melanomas
          per reported Dark subgroup) and high seed-to-seed variability mean results are
          directional, not definitive.
        </p>
      </section>

      <hr className="my-10 border-theme" />

      {/* ── 10. Footer ───────────────────────────────────── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-[12px] font-mono text-muted">
        <span>Audited with FairMed Scanner v1 · 656 images · Dec 11, 2026 · IBMED-S-26-01479 (under peer review) · DOI 10.5281/zenodo.21543769</span>
      </div>

      <div className="mt-6">
        <p className="text-[13px] leading-[1.8] text-muted">
          Daneshjou, R., Vodrahalli, K., Novoa, R. A., Jenkins, M., Liang, W.,
          Rotemberg, V., Ko, J., &amp; Chiou, A. S. (2022). Disparities in
          dermatology AI performance on a diverse, curated clinical image set.{" "}
          <em>Science Advances</em>, <em>8</em>(32), eabq6147.{" "}
          <a
            href="https://doi.org/10.1126/sciadv.abq6147"
            target="_blank"
            rel="noopener noreferrer"
            className="link-accent"
          >
            https://doi.org/10.1126/sciadv.abq6147
          </a>
        </p>
      </div>
    </div>
  );
}
