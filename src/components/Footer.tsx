"use client";

import { SITE } from "@/lib/data";
import Link from "next/link";

export function Footer() {

  return (
    <footer className="border-t transition-colors duration-200 border-theme">
      <div className="mx-auto max-w-[680px] px-5 md:px-8 py-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[12px] text-muted">
          <span>{SITE.copyright} · {SITE.licenseCode} · {SITE.licensePaper}</span>
          <div className="flex gap-4">
            <Link href="/papers" className="hover:opacity-70 transition-opacity">Papers</Link>
            <a href={SITE.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">GitHub</a>
            <a href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">LinkedIn</a>
            <Link href="/community" className="hover:opacity-70 transition-opacity">Community</Link>
          </div>
        </div>
        <p className="text-[11px] font-mono text-muted text-center mt-4 opacity-60">
          Under peer review at Intelligence-Based Medicine (Elsevier), IBMED-S-26-01479 · Dec 11, 2026 · Previously desk-rejected by Computers in Biology and Medicine (CMPB-D-26-08933, Nov 2026) · DOI{" "}
          <a href="https://doi.org/10.5281/zenodo.21543769" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
            10.5281/zenodo.21543769
          </a>
          {" "}· Apache-2.0 ·{" "}
          <a href="https://github.com/FairMedAI/fairderm-audit" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
            GitHub FairMedAI/fairderm-audit
          </a>
        </p>
      </div>
    </footer>
  );
}
