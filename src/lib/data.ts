export const SITE = {
  title: "FairMed AI",
  tagline: "Research Lab · est. 2026",
  copyright: "FairMed AI (c) 2026",
  doi: "10.5281/zenodo.21543769",
  doiUrl: "https://doi.org/10.5281/zenodo.21543769",
  zenodoUrl: "https://doi.org/10.5281/zenodo.21543769",
  githubUrl: "https://github.com/FairMedAI/fairderm-audit",
  linkedinUrl: "https://www.linkedin.com/company/fairmedai",
  zenodoCommunityUrl: "https://zenodo.org/communities/fairmedai",
  personalGithubUrl: "https://github.com/ShanmukaGottimukkala",
  personalLinkedinUrl: "https://www.linkedin.com/in/shanmuka-gottimukkala/",
  licenseCode: "Apache-2.0",
  licensePaper: "CC-BY-4.0",
} as const;

export const NAV = [
  { id: "home", label: "Home", href: "/" },
  { id: "papers", label: "Papers", href: "/papers" },
  { id: "protocol", label: "Protocol", href: "/protocol" },
  { id: "methods", label: "Methods", href: "/methods" },
  { id: "audit", label: "Audits", href: "/audit" },
  { id: "tools", label: "Tools", href: "/tools" },
  { id: "archive", label: "Archive", href: "/archive" },
  { id: "community", label: "Community", href: "/community" },
  { id: "team", label: "Team", href: "/team" },
  { id: "about", label: "About", href: "/about" },
] as const;

export const BIBTEX = `@misc{fairmed2026fairderm,
  title        = {FairDerm: Evaluating the Limits of Photometric Augmentation for Skin-Tone Fairness in Melanoma Detection},
  author       = {Gottimukkala, Shanmuka and Gandhi, Vaibhav C.},
  year         = {2026},
  publisher    = {Zenodo},
  note         = {Under peer review, Intelligence-Based Medicine (Elsevier), IBMED-S-26-01479. Preprint},
  doi          = {10.5281/zenodo.21543769},
  url          = {https://doi.org/10.5281/zenodo.21543769},
  howpublished = {\\url{https://doi.org/10.5281/zenodo.21543769}}
}`;

export const METRICS_JSON = {
  study: "Negative-result methodology audit (not an AI improvement)",
  split: "60/20/20 stratified label x skin_tone",
  n_total: 656,
  n_train_val_test: [393, 131, 132],
  test_groups: "42 Light / 48 Medium / 42 Dark (10 melanomas per reported subgroup)",
  leakage_check: "Per-image SHA256 + perceptual provenance; zero overlap with 132 test images",
  synthetic: {
    n_malignant_only: 290,
    source: "29 training-split Dark melanomas (photometric transforms)",
    symmetric_arm_adds: "101 Dark benign images (391 generated images total in symmetric composition)",
    median_similarity: 0.9985,
  },
  primary_multi_seed: {
    seeds: [42, 43, 44, 45, 46],
    dark_auroc_baseline_mean_sd: [0.575, 0.145],
    dark_auroc_augmented_mean_sd: [0.604, 0.152],
    delta_dark_auroc: 0.028,
    delta_ci_95: [-0.001, 0.058],
    significant: false,
    light_dark_gap_change: "unchanged",
  },
  seed_42_reference_only: {
    note: "One draw from a high-variance distribution; not headline",
    dark_auroc_baseline: 0.547,
    dark_auroc_augmented: 0.481,
    delta_dark_auroc: -0.066,
    p: 0.962,
  },
  composition_arms_seed42: [
    { arm: "static", pos_weight: 2.8529, dark_auroc: 0.484, gap_light_minus_dark: -0.222 },
    { arm: "recomputed", pos_weight: 0.7423, dark_auroc: 0.478, gap_light_minus_dark: -0.222 },
    { arm: "symmetric (+101 dark benigns)", pos_weight: 1.0, dark_auroc: 0.55, gap_light_minus_dark: -0.141 },
  ],
  caveat:
    "DDI-only (n=656), no external validation. Dark test subgroup has 10 melanomas (SD ~0.15). Results are directional and dominated by variability.",
} as const;

export const HOME = {
  subtitle: "Leakage-aware, stratified evaluation of medical imaging AI. Starting with dermatology.",
  intro: "Medical imaging AI models degrade across subgroups. Many evaluations hide this by conflating algorithmic bias with dataset leakage. We audit openly: every image SHA256-hashed, every split published (60/20/20, seed 42), and every metric reported with subgroup breakdowns. Starting with dermatology (skin tone), expanding to radiology, ophthalmology, and pathology.",
  finding:
    "Negative-result methodology audit (not an AI improvement): simple photometric augmentation from 29 dark melanomas (290 images) does NOT close the skin-tone gap. DDI (n=656; 393/131/132; test 42 Light / 48 Medium / 42 Dark, 10 melanomas per reported subgroup) is low power (Dark SD ~0.15). EfficientNet-B0 was pretrained on HAM10000 (7,818 mel/nv) and fine-tuned on DDI. Primary (5 seeds, 42-46): Dark AUROC 0.575±0.145 -> 0.604±0.152, delta +0.028 [-0.001, 0.058] NS; Light-Dark gap unchanged. Seed-42 is one high-variance draw (Dark 0.547 -> 0.481, delta -0.066, p=0.962), not the headline. Composition confound (2x2 arms): static (pos_weight 2.8529) 0.484 gap -0.222; recomputed (0.7423) 0.478 gap -0.222; symmetric (+101 dark benigns, weight 1.0) 0.550 gap -0.141. 290 near-duplicates (median sim 0.9985), no FID/clinician review. No external validation (DDI only). Negative result.",
  paperLink: "/papers/fairderm-audit",
  paperTitle: "FairDerm: Evaluating the Limits of Photometric Augmentation for Skin-Tone Fairness in Melanoma Detection",
} as const;

export const ROADMAP = [
  { domain: "Dermatology", status: "live" as const, label: "First Audit \u2014 LIVE" },
  { domain: "Radiology", status: "next" as const, label: "Next" },
  { domain: "Ophthalmology", status: "planned" as const, label: "Planned" },
  { domain: "Pathology", status: "planned" as const, label: "Planned" },
] as const;

export const WP1_BADGE = {
  label: "First Audit: Dermatology",
  note: "Methodology generalizes to radiology, ophthalmology, pathology",
} as const;

export const PAPERS = {
  wp1: {
    status: "Under Peer Review",
    date: "Dec 11 2026",
    title: "FairDerm: Evaluating the Limits of Photometric Augmentation for Skin-Tone Fairness in Melanoma Detection",
    summary:
      "Negative-result methodology audit (not an AI improvement). On DDI (n=656; test n=132, 42 Light / 48 Medium / 42 Dark, 10 melanomas per reported subgroup), we test whether simple photometric augmentation from 29 training-split dark melanomas (290 images) closes the skin-tone gap. Primary (5 seeds, 42-46): Dark AUROC 0.575±0.145 -> 0.604±0.152, delta +0.028 [-0.001, 0.058] NS; Light-Dark gap unchanged. Seed-42 is one high-variance draw (delta -0.066, p=0.962), not the headline. A 2x2 composition/weighting arm analysis shows confounding, not an augmentation effect. No external validation.",
    results: [
      { method: "Primary 5-seed (42-46) baseline", light: "--", dark: "0.575 ± 0.145", gap: "unchanged", delta: "--" },
      { method: "Primary 5-seed (42-46) + augmentation", light: "--", dark: "0.604 ± 0.152", gap: "unchanged", delta: "+0.028 [-0.001, 0.058] NS" },
      { method: "Seed-42 reference (one draw)", light: "--", dark: "0.547 -> 0.481", gap: "high variance", delta: "-0.066 (p=0.962)" },
    ],
    detailLink: "/papers/fairderm-audit",
  },
  wp2: {
    status: "Coming Soon",
    date: "TBD",
    title: "FairDerm-Gen: Controlled Diffusion for Fitzpatrick-Conditioned Synthetic Dermatology",
    description:
      "Diffusion vs. photometric augmentation: why brightness/contrast fails on melanin, and how to condition on Fitzpatrick type + disease label without memorization. Fixing train-only leakage in the diffusion sampler. FID stratified; dermatologist review protocol in design.",
  },
} as const;

export const WP1_DETAIL = {
  abstract: `Background: Dermatological deep learning models show performance disparities across skin tones, with diagnostic accuracy often degrading for darker presentations. Small clinical datasets make single-split fairness comparisons fragile. Methods: We present a leakage-audited methodology evaluation of malignant-versus-benign classification on the Diverse Dermatology Images (DDI) dataset with Fitzpatrick annotations. EfficientNet-B0 is pretrained on HAM10000 mel/nv images and fine-tuned on DDI, introducing dermoscopy-to-clinical shift. The pre-registered factorial audit spans five seeds and 28 pre-registered runs plus 3 post-hoc training-seed probes (31 runs total), crossing generated composition with class weighting. Generated images derive from 29 training-split Dark melanomas; symmetric cells add Dark benign images, so composition and quantity together add 391 images. Per-image SHA256 and perceptual provenance were checked, and DDI use and derived-image sharing follow the agreement summarized in the Declarations. Results: The composition contrast on Dark AUROC was 0.002 (t interval [-0.032, 0.036]), decision no clear effect. Weighting was exploratory and epoch-imbalanced, driven by seed 46: 0.029 ([-0.062, 0.119]); excluding that seed gave n = 4, -0.004 ([-0.021, 0.014]). Four identical runs gave a same-seed floor of 0.0000 with byte-identical checkpoints. Differences sit within seed-to-seed and training-seed variability rather than demonstrating a fairness effect. Conclusions: This negative-result audit shows that fairness comparisons on a 656-image dataset with about 10 Dark melanomas per test split are dominated by variability. Pre-registered contrasts, per-image provenance, and saved-result verification provide a template for auditing similar interventions.`,
  methods: [
    { aspect: "Data", detail: "DDI (Diverse Dermatology Images, Daneshjou et al. 2022, Stanford). 656 biopsy-confirmed images, enriched for dark skin. Split 60/20/20 stratified by label x skin tone (393/131/132). Test n=132: 42 Light / 48 Medium / 42 Dark, 10 melanomas per reported subgroup." },
    { aspect: "Model", detail: "EfficientNet-B0 (ImageNet-pretrained), partial freezing (features.6, features.7, classifier). Pretrained on HAM10000 (7,818 mel/nv dermoscopic images), fine-tuned on DDI clinical photographs (dermoscopy-to-clinical domain shift)." },
    { aspect: "Leakage check", detail: "Per-image SHA256 and perceptual provenance. 290 synthetic images generated from 29 training-split Dark melanomas only; zero overlap with the 132 test images." },
    { aspect: "Split", detail: "Stratified 60/20/20 (393/131/132) by label x skin_tone, seed 42, saved for reproducibility." },
    { aspect: "Threshold", detail: "Youden J is re-derived per stage; per-stage sensitivity thresholds are not comparable. Per-group AUROC is the primary metric." },
    { aspect: "Synthetic", detail: "290 photometric transforms of 29 training-split Dark melanomas (train-only). Symmetric composition adds 101 Dark benign transforms (391 generated images total). No GAN/diffusion, no FID, no clinician review." },
  ],
  tables: [
    { id: "T1", title: "Dataset composition", summary: "DDI 656 images (393/131/132). Test: 42 Light / 48 Medium / 42 Dark, 10 melanomas per reported subgroup." },
    { id: "T2", title: "Primary 5-seed result", summary: "Dark AUROC 0.575±0.145 -> 0.604±0.152, delta +0.028 [-0.001, 0.058] NS; Light-Dark gap unchanged." },
    { id: "T3", title: "Seed-42 reference (one draw)", summary: "Dark 0.547 -> 0.481, delta -0.066, p=0.962. High-variance draw; not headline." },
    { id: "T4", title: "Composition/weighting arms (2x2)", summary: "Static (2.8529) 0.484 gap -0.222; Recomputed (0.7423) 0.478 gap -0.222; Symmetric (+101 dark benigns, 1.0) 0.550 gap -0.141." },
    { id: "T5", title: "Composition confound", summary: "29->290 + static pos_weight 2.8529 shifts ratio 102/291->392/291 (~3.8x overweighting; balanced 0.7423)." },
    { id: "T6", title: "Split", summary: "60/20/20 stratified by label x skin_tone, seed 42 -> 393/131/132." },
    { id: "T7", title: "Synthetic pipeline", summary: "290 photometric transforms from 29 training-split Dark melanomas; median similarity 0.9985; train-only." },
    { id: "T8", title: "Leakage audit", summary: "Per-image SHA256 + perceptual provenance; 0 cross-split/test overlap." },
    { id: "T9", title: "Variability / power", summary: "Dark test n=10 melanomas; per-seed SD ~0.15; seed-to-seed variability exceeds between-stage differences." },
    { id: "T10", title: "Scope", summary: "DDI only (n=656). No external validation. Negative-result methodology audit." },
  ],
  limitations: [
    {
      severity: "High",
      title: "Low statistical power",
      detail: "Dark test subgroup is small (n=42, 10 melanomas; per-seed SD ~0.15, CI width ~0.40), making single-seed AUROC fragile; multi-seed evaluation is required and is primary here.",
    },
    {
      severity: "High",
      title: "No external validation",
      detail: "DDI only (n=656). No Fitzpatrick17k, no HAM10000 test fold, no clinical multi-centre cohort. Generalizability is not demonstrated.",
    },
    {
      severity: "High",
      title: "Composition confound",
      detail: "Replicating 29->290 dark melanomas with static pos_weight 2.8529 shifts the train ratio 102/291->392/291 (~3.8x overweighting; balanced 0.7423). Arms: static 0.484 gap -0.222; recomputed (0.7423) 0.478 gap -0.222; symmetric (+101 dark benigns, weight 1.0) 0.550 gap -0.141. This reflects composition/weighting, not an augmentation effect.",
    },
    {
      severity: "High",
      title: "Limited synthetic diversity",
      detail: "290 images are photometric transforms of 29 lesions (median similarity 0.9985) — no GAN/diffusion, no FID, no clinician review.",
    },
    {
      severity: "Medium",
      title: "Multi-seed variability",
      detail: "Primary is the 5-seed (42-46) average: Dark AUROC 0.575±0.145 -> 0.604±0.152, delta +0.028 [-0.001, 0.058] NS; gap unchanged. Seed-42 is one draw from a high-variance distribution (0.547 -> 0.481, delta -0.066, p=0.962), not the headline.",
    },
    {
      severity: "Medium",
      title: "Threshold comparability",
      detail: "Youden J is re-derived per stage, so sensitivity thresholds differ and per-stage thresholds are not comparable; per-group AUROC is the primary metric. Negative result.",
    },
  ],
} as const;

export const WP1_FINDINGS = [
  { title: "Low-Power Test", detail: "Dark test subgroup has only 10 melanomas (n=42 images); per-seed SD ~0.15, CI width ~0.40. Single-split comparisons are fragile; multi-seed is primary." },
  { title: "No External Validation", detail: "DDI only (n=656). No Fitzpatrick17k, no HAM10000 test fold, no clinical multi-centre cohort." },
  { title: "Composition Confound", detail: "29->290 with static pos_weight 2.8529 shifts ratio 102/291->392/291 (~3.8x overweighting; balanced 0.7423). Arms: static 0.484 gap -0.222; recomputed 0.478 gap -0.222; symmetric (+101 dark benigns, w=1.0) 0.550 gap -0.141." },
  { title: "Limited Diversity", detail: "290 photometric near-duplicates of 29 lesions (median similarity 0.9985). No GAN/diffusion, no FID, no clinician review." },
  { title: "Multi-Seed Variability", detail: "Primary 5-seed (42-46): Dark AUROC 0.575±0.145 -> 0.604±0.152, delta +0.028 [-0.001, 0.058] NS; gap unchanged. Seed-42 is one high-variance draw, not the headline." },
  { title: "Threshold Note", detail: "Youden J is re-derived per stage (not comparable). Per-group AUROC is the primary metric. Negative result." },
] as const;

export const PROTOCOL = {
  heading: "The checklist that prevents the quiet scandal.",
  subheading:
    "Most dermatology papers leak test images into train via near-duplicates. We make leakage impossible to ignore.",
  items: [
    {
      id: "leakage",
      title: "Leakage check (SHA256)",
      status: "enforced",
      description:
        "Every image decoded -> SHA256 of raw pixels. Cross-split exact duplicates removed before any training. Manifest published with all 656 entries.",
      code: "python scripts/check_leakage.py --data_root ./data --out ./hashes/manifest_sha256.csv",
    },
    {
      id: "split",
      title: "Stratified split (60/20/20, seed 42)",
      status: "published",
      description:
        "Stratified by label x skin_tone on DDI, 60/20/20 -> 393/131/132. Fixed seed 42, deterministic. Splits published as CSV, not random on the fly.",
      code: "python fairderm.py split --seed 42 --stratify label,skin_tone --out splits/",
    },
    {
      id: "hyper",
      title: "Same hyperparams",
      status: "fixed",
      description:
        "All regimes share LR 1e-4, batch 32, AdamW wd 0.01, 20 epochs, early stop on val AUC. No hyperparam search per method -- only data changes.",
      code: "python fairderm.py train --method baseline --seed 42 --lr 1e-4 --batch 32",
    },
    {
      id: "youden",
      title: "Youden J threshold",
      status: "frozen",
      description:
        "Threshold selected via Youden J (TPR+TNR-1 max) on val, frozen, applied to test. Avoids test-set threshold peeking. Report per-group AUC + TPR@FPR 10%.",
      code: "threshold = youden_j(val_probs, val_labels) # frozen",
    },
    {
      id: "bootstrap",
      title: "Bootstrap 1000x (95% CI)",
      status: "reported",
      description:
        "Per-group AUROC with bias-corrected accelerated bootstrap (BCa) 1000x. Paired Dark AUROC delta (synthetic vs fine-tuned) via paired permutation: -0.0663, 95% CI [-0.1508, 0.0080], p=0.9620 NS. We report CIs and p-values, not cherry-picked means.",
      code: "python fairderm.py eval --bootstrap 1000 --ci bca --compare synthetic vs finetuned",
    },
    {
      id: "ablation",
      title: "Synthetic dark melanoma (train-only)",
      status: "swept",
      description:
        "290 dark-skin melanoma images generated exclusively from the 29 training-split dark melanomas. Train-only, never val/test. Byte-level SHA256 verification confirms zero overlap with the 132 test images.",
      code: "python fairderm.py synth --source train_dark_mel 29 --n 290 --train_only",
    },
  ],
  reproducibility: [
    { key: "One command", value: 'python fairderm.py --seed 42 --full' },
    { key: "Deterministic", value: "torch + numpy + python seeded, cudnn deterministic" },
    { key: "Splits CSV", value: "splits/seed42/{train,val,test}.csv published" },
    { key: "Hashes", value: "hashes/manifest_sha256.csv + pHash manifest" },
    { key: "Metrics", value: "metrics JSON with per-seed CIs and arm results" },
    { key: "Env", value: "python 3.10, torch 2.2, GPU; deterministic seed-42 only" },
  ],
  whyItMatters:
    "ISIC 2020 has ~2.1% near-duplicates across official splits (pHash). Without a SHA256 check, you can get inflated AUC and mistake it for fairness progress. We fixed the evaluation first; the negative result is the finding.",
} as const;

export const COMMUNITY = {
  heading: "Built in public.",
  description:
    "No grants, no lab, no IRB overhead. Open datasets, open code, and a refusal to hide the gap.",
  manifesto: [
    { title: "Publish the gap.", description: "Every dermatology model has a skin-tone gap. Reporting only overall AUC is scientific malpractice." },
    { title: "Leakage is not a footnote.", description: "If your test set contains near-duplicates of train, your paper is invalid. Hash it or retract it." },
    { title: "Photometric is not fairness.", description: "Brightness/contrast jitter does not fix melanin bias. You need controlled synthesis or real data." },
  ],
  contributeSteps: [
    "Fork fairderm-audit, run --seed 42, check hashes match",
    "Add new dataset (e.g., PAD-UFES-20) with Fitz labels",
    "Audit new architecture (ViT, ConvNeXt) with same protocol",
    "Propose synthetic method, keep train-only, report gap",
  ],
} as const;

export const TEAM = {
  heading: "Team",
  founder: {
    name: "Shanmuka Gottimukkala",
    role: "Founder & Lead Researcher",
    initials: "SG",
    photo: "/images/shanmuka.jpeg",
    bio: [
      "I'm Shanmuka Gottimukkala, a Junior at Milton High School and founder of FairMed AI, a student-led research platform advancing fairness and open science in medical imaging.",
      "I started coding in 3rd grade after I used inspect element to put my name on my school website and realized systems aren't fixed — they're editable. Since then I've built full-stack MERN apps, a restaurant order tracker with live status, a desktop-style OS interface with draggable windows, an emotion-aware IoT desk assistant with Raspberry Pi and environmental sensors, an ultrasonic laser measurement tool, and a CNN satellite pollution classifier that won 2nd Place in Fulton County Student Technology Competition 2026.",
      "My flagship work is FairMed AI, a research platform advancing fairness and open science in medical imaging. I worked with Stanford's 656-image Diverse Dermatology Images (DDI) dataset and built a reproducible 60/20/20 benchmark (393/131/132) with SHA-256 verification and zero leakage. In a pre-registered, multi-seed negative-result audit (EfficientNet-B0, HAM10000 pretrain), simple photometric augmentation from 29 training-split dark melanomas (290 images) did not close the skin-tone gap: primary 5-seed Dark AUROC 0.575±0.145 -> 0.604±0.152 (delta +0.028, NS), gap unchanged. The seed-42 draw (0.547 -> 0.481) is a high-variance case, not the headline. This is why I'm now exploring richer, bias-aware generative methods.",
      "I also publish for builders: I created and published an open-source NPM package OneLanggg with 360+ downloads, published 3D models like Doc Ock arms with inverse kinematics with 3.7k+ views and 1000+ downloads on Sketchfab, produced Blender VFX short films, and released a music album across Spotify and YouTube with 400+ streams.",
      "I founded Telugu AI/CS content on Telugu Wikipedia, writing Neural Networks, Deep Learning, and CNN articles from scratch for 100M+ speakers, now linked to 70+ global editions.",
      "I founded Welcome Programming to teach beginners CS with zero experience required, and serve as Secretary of Milton Coders, a nationally recognized Hack Club chapter of 30+ where I led workshops driving 50% growth.",
      "Awards: USACO Gold — with perfect 1000/1000 and Rank 1 in Bronze out of 2,374 and Silver out of 1,916, 2nd Place GaSTC Programming Competition 11-12 band, 2nd Place Novice / 5th Overall Lockheed Martin Code Quest solving 26 problems, Honorable Mention Scholastic Art & Writing for Digital Art.",
    ],
    linkedin: "https://www.linkedin.com/in/shanmuka-gottimukkala/",
  },
  advisors: [
    {
      name: "Vaibhav C. Gandhi",
      role: "Volunteer Research Advisor — AI Fairness & Medical Imaging",
      initials: "VG",
      photo: "/images/VB.jpg",
      bio: [
        "Vaibhav C. Gandhi is Assistant Professor in the Department of Computer Engineering at Madhuben and Bhanubhai Patel Institute of Technology, CVM University, Anand, Gujarat, with 12 years of teaching experience, and Research Scholar at Gujarat Technological University, Ahmedabad.",
        "His core expertise is medical AI imaging — he is first author of MelanomaNet: Deep Learning for Skin Cancer Diagnosis Through Inception V3, directly aligned with FairMed AI's dermatology focus, and co-author of HyperComplEx: Adaptive Multi-Space Knowledge Graph Embeddings as 4th author for structured medical knowledge representation. His portfolio includes a survey on ML and DL in Health Domain, signal optimization with machine learning, and a 2024 patent filing as Assistant Professor Department of Computer Engineering MBIT CVM University for AI-driven Muscle Activity Recognition in EMG Signals.",
        "At FairMed AI, he advises on leakage-proof benchmark design, skin-tone stratified evaluation, and moving beyond naive color augmentation — a volunteer role, 1 hr/month, listed only with written approval.",
      ],
      linkedin: "https://www.linkedin.com/in/dr-vaibhav-c-gandhi-29b40b51/",
    },
  ],
} as const;

export const ABOUT = {
  heading: "One researcher, one laptop, one gap to close.",
  profile: {
    name: "Shanmuka Gottimukkala",
    subtitle: "17 · Independent Researcher · Milton High School",
    bio: [
      "I started programming in 3rd grade after changing my school website with inspect element. What began as curiosity about editable systems became a focus on how computational systems fail real people.",
      "I built FairMed AI after watching a dermatology AI demo degrade on dark skin. The question wasn't just about bias — it was about evaluation. Most papers leak near-duplicates across splits and report only overall AUC. We don't.",
      "I'm a published first-author in NSRI Journal (Distinguished Article) and USACO Gold competitor. I publish open-source — OneLanggg NPM (360+ downloads) — and open-knowledge — founding author of 3 AI articles on Telugu Wikipedia for 100M+ speakers, 7+ years Python/JS, full-stack MERN, TensorFlow.",
      "FairMed AI runs on one principle: if you can't hash it, split it, and report the gap, it doesn't count. Code Apache-2.0, paper CC-BY-4.0, every image SHA256-hashed, seed 42.",
    ],
  },
  mission:
    "Make medical AI bias auditable by anyone. Not just publishable by elite labs. Every paper must ship with hashes, splits, and per-skin-tone metrics, or it doesn't count.",
  values: [
    { title: "Open", description: "Code Apache-2.0, Paper CC-BY-4.0, Data open" },
    { title: "Verifiable", description: "SHA256, seed 42, bootstrap CIs" },
    { title: "Honest", description: "Report gap, not hide it" },
  ],
  timeline: [
    { date: "Dec 11 2026", event: "Under peer review", detail: "Submitted to Intelligence-Based Medicine, Elsevier (IBMED-S-26-01479). Previously CMPB-D-26-08933 desk reject (Nov 2026). DOI 10.5281/zenodo.21543769." },
    { date: "September 22 2026", event: "WP1 posted", detail: "Preprint/audit update posted (September 22, 2026)" },
    { date: "July 18 2026", event: "Leakage check", detail: "SHA256 manifest finalized, zero cross-split duplicates, metrics stable" },
    { date: "July 10 2026", event: "Synthetic dark mel.", detail: "290 dark-skin melanomas generated from 29 train-split dark melanomas, train-only, zero overlap with test" },
    { date: "June 28 2026", event: "Photometric fails", detail: "Simple augmentation does not close the skin-tone gap; next step is richer generative models (GANs/diffusion)" },
    { date: "June 15 2026", event: "Gap found", detail: "Baseline skin-tone gap -0.1313; fine-tuning widens it to -0.2094, core finding" },
    { date: "May 2026", event: "Lab start", detail: "M1 Air, DDI, question: can we audit openly?" },
  ],
  license:
    "Code: Apache-2.0 · Paper: CC-BY-4.0 · Data: per-source (ISIC CC-BY-NC, Fitz CC-BY, DDI CC-BY)",
  contact: {
    github: "@FairMedAI",
    zenodo: "https://doi.org/10.5281/zenodo.21543769",
    issues: "open GitHub issue for audit collaboration",
  },
} as const;

export const TOOLS = {
  heading: "Tools",
  subtitle:
    "Open, leakage-aware audits for medical imaging. 100% local, no data leaves your browser.",
  items: [
    {
      id: "scanner",
      title: "Leakage Scanner",
      status: "live" as const,
      description:
        "SHA256-based duplicate + leakage detection for train/test splits. Seed 42 protocol.",
      tags: ["Dermatology", "Radiology", "Ophthalmology", "Pathology"],
      href: "/tools/scanner",
    },
    {
      id: "split-maker",
      title: "Split Maker",
      status: "live" as const,
      description:
        "Deterministic train/val/test split with SHA256 dedup. Mulberry32 PRNG, seed 42.",
      tags: ["Dermatology", "Radiology", "Ophthalmology", "Pathology"],
      href: "/tools/split-maker",
    },
    {
      id: "representation",
      title: "Representation Checker",
      status: "live" as const,
      description:
        "Upload metadata CSV to check subgroup representation and imbalance.",
      tags: ["Dermatology", "Radiology", "Ophthalmology", "Pathology"],
      href: "/tools/representation",
    },
    {
      id: "gap-calc",
      title: "Fairness Gap Calculator",
      status: "live" as const,
      description:
        "Calculate per-subgroup accuracy and fairness gaps from predictions CSV. Export LaTeX + JSON.",
      tags: ["Dermatology", "Radiology", "Ophthalmology", "Pathology"],
      href: "/tools/gap-calculator",
    },
  ],
} as const;

export const AUDITS = {
  heading: "Audits",
  subtitle:
    "Leakage-aware, stratified evaluation of medical imaging datasets. Every audit is hash-verified, seed-42 reproducible, and open-source.",
  items: [
    {
      id: "ddi",
      title: "DDI Audit",
      status: "live" as const,
      description:
        "Diverse Dermatology Images (Daneshjou et al. 2022, Stanford). 656 biopsy-confirmed images, 0 leakage verified via SHA256, 60/20/20 stratified split (393/131/132). Negative-result audit: primary 5-seed Dark AUROC 0.575±0.145 -> 0.604±0.152 (delta +0.028, NS), gap unchanged; 290 photometric transforms from 29 training-split dark melanomas do not close the gap.",
      tags: ["Dermatology", "656 images", "Zero leakage", "Seed 42"],
      href: "/audit/ddi",
    },
  ],
} as const;

export const ARCHIVE = {
  heading: "Archive",
  subtitle:
    "Functional test datasets for every tool. Download, drop into the tool, verify it works.",
  note: "Data sourced from DDI (Diverse Dermatology Images) under its data-use agreement. No patient data. Derived artifacts shared per agreement terms.",
  datasets: [
    {
      id: "dermatology-sample",
      title: "Dermatology Sample",
      description:
        "Small set of real DDI skin lesion images split into train/test folders with metadata CSV. Stratified by skin tone, zero leakage verified via SHA256.",
      useWith: ["Scanner", "Split Maker"],
      downloadHref: "/archive/dermatology-sample.zip",
      files: [
        { name: "train/", type: "folder", count: "5 images" },
        { name: "test/", type: "folder", count: "5 images" },
        { name: "metadata.csv", type: "csv", count: "10 rows" },
      ],
    },
    {
      id: "predictions-sample",
      title: "Predictions Sample",
      description:
        "200-row predictions CSV with intentionally uneven accuracy across skin tones to demonstrate the fairness gap (light 85%, dark 50%).",
      useWith: ["Gap Calculator"],
      downloadHref: "/archive/predictions-sample.csv",
      files: [
        { name: "predictions.csv", type: "csv", count: "200 rows" },
      ],
    },
    {
      id: "representation-sample",
      title: "Representation Sample",
      description:
        "200-row metadata CSV with intentionally imbalanced skin-tone subgroups (60% dark, 25% medium, 15% light) to demonstrate the representation checker.",
      useWith: ["Representation Checker"],
      downloadHref: "/archive/representation-sample.csv",
      files: [
        { name: "representation.csv", type: "csv", count: "200 rows" },
      ],
    },
  ],
} as const;
