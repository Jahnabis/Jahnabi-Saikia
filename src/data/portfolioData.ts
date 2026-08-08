import { CaseStudy, NewsletterEdition, ExpertiseItem, ServicePackage, ResearchPaper, Testimonial } from '../types';

export const HERO_DATA = {
  heading: "Translating biomedical research into authoritative, evidence-based medical communication.",
  subheading: "Science Communicator • Patient Education Specialist • Manuscript Writer & Editor",
  bioShort: "Translating complex clinical trial data, biomedical science, and therapeutic research into authoritative, human-centered patient education materials, peer-reviewed journal manuscripts, and evidence-based science communication.",
  location: "Guwahati, Assam, India",
  email: "jasaikia@gmail.com",
  phone: "",
  linkedin: "linkedin.com/in/jahnabi-saikia",
  founderNote: "Medical Writer & Science Communicator",
  portraitUrl: "https://media.licdn.com/dms/image/v2/D4D03AQFtJSBwTmhaZg/profile-displayphoto-crop_800_800/B4DZ8cB.VPJQAI-/0/1782881708099?e=1787788800&v=beta&t=jZQrk467J09PnCPURlShxBtH0VQoI7PjfmS2yX07ZFU",
  stats: [
    { label: "Years Experience", value: "8+" },
    { label: "PubMed Citations & Publications", value: "6+" },
    { label: "Research Experience", value: "Biomedical & Clinical" },
    { label: "Education", value: "M.Sc Tezpur Univ" }
  ]
};

export const ABOUT_DATA = {
  title: "From wet-lab research to high-impact medical writing.",
  portraitSecondary: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=1000",
  academicCredentials: [
    "Integrated M.Sc in Bioscience and Bioinformatics, Tezpur University (2010–2015)",
    "Former Research Assistant, RMRC, Dibrugarh (2016–2020)",
    "Former Project Assistant, NIPER Guwahati (2020–2022)",
    "Named Medical Writer, Clinical Pharmacology in Drug Development (Wiley/ACCP, 2026; PMID: 41789786)"
  ],
  storyParagraphs: [
    "My foundation in biomedical science was forged across years of hands-on laboratory research at RMRC Dibrugarh and NIPER Guwahati. From investigating infectious disease epidemiology and vector seroprevalence to studying cardiometabolic health in tribal populations, I gained firsthand experience with the rigor, precision, and data complexity of biomedical research.",
    "Transitioning into professional medical writing at Credevo Pte. Ltd., Springzo, Dr. Peace Lily, and EJY Health, I dedicated my career to bridging the gap between dense scientific literature and those who need it most. Whether authoring peer-reviewed manuscripts, crafting empathetic patient education guides, or editing clinical research publications, my work transforms complex data into clear, evidence-based narratives."
  ],
  philosophies: []
};

export const EXPERTISE_LIST: ExpertiseItem[] = [
  {
    id: "patient-ed",
    title: "Patient Education Materials",
    category: "Education",
    description: "Accessible, empathetic patient handouts, disease awareness guides, and digital health copy that empower patients to understand diagnoses and treatment options.",
    deliverables: ["Patient Handouts & Booklets", "Medication Explanations", "Disease Awareness Guides", "Digital Health App Content"],
    impactNote: "Improves treatment adherence and health literacy."
  },
  {
    id: "sci-writing",
    title: "Manuscript Writing & Editing",
    category: "Writing",
    description: "Rigorous manuscript drafting, editing, literature reviews, and journal submission packages adhering to ICMJE standards.",
    deliverables: ["Journal Manuscripts", "Manuscript Editing & Revisions", "Abstracts & Posters", "Systematic Reviews"],
    impactNote: "Maintains publication integrity and peer-review readiness."
  },
  {
    id: "sci-comm",
    title: "Science Communication",
    category: "Education",
    description: "Translating cutting-edge research into engaging digital publications, infographics, and multi-channel storytelling.",
    deliverables: ["Research Feature Articles", "Thought Leadership", "Science Podcast Scripts", "Explanatory Visuals"],
    impactNote: "Bridges the gap between academic research and public understanding."
  },
  {
    id: "womens-health",
    title: "Women's Health & Endocrinology",
    category: "Education",
    description: "Deep domain focus on female endocrinology, PCOS, perimenopause, thyroid disease, and reproductive physiology.",
    deliverables: ["Hormone Health Guides", "Patient Navigation Pathways", "Clinical Explanations"],
    impactNote: "Dismantles pervasive myths around female hormonal wellness."
  },
  {
    id: "med-journalism",
    title: "Medical Journalism & Health Blogs",
    category: "Writing",
    description: "Narrative-driven health journalism and evidence-backed blogs covering drug discovery, biotechnology trends, and wellness science.",
    deliverables: ["Long-form Features", "Expert Interviews", "Biotech Trend Reports", "Patient-Facing Blogs"],
    impactNote: "Delivers nuanced, trustworthy coverage for digital health platforms."
  },
  {
    id: "seo-healthcare",
    title: "SEO Healthcare Content",
    category: "Strategy",
    description: "Search-engine optimized medical articles verified against E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) criteria.",
    deliverables: ["Medical Blog Strategy", "High-Intent Health Guides", "Glossaries & FAQs", "Search Intent Maps"],
    impactNote: "Drives organic traffic without compromising medical integrity."
  },
  {
    id: "evidence-review",
    title: "Evidence & Literature Review",
    category: "Research",
    description: "Synthesizing high volumes of biomedical literature into decision-making matrices for biotech and health teams.",
    deliverables: ["Meta-analysis Digests", "Competitive Landscape Reports", "Mechanism of Action Summaries", "Data Synthesis"],
    impactNote: "Accelerates strategic roadmap decisions in healthcare."
  }
];

export const FEATURED_CASE_STUDIES: CaseStudy[] = [
  {
    id: "rct-ubiquinol-manuscript",
    title: "PubMed Published Manuscript: Systemic Bioavailability RCT",
    category: "Manuscript Writing & Editing",
    subcategory: "Wiley / ACCP Journal Publication (PMID: 41789786)",
    readTime: "8 min read",
    date: "March 2026",
    summary: "Served as named medical writer for a double-blind, randomized crossover trial evaluating a novel cocrystal ubiquinol formulation published in Clinical Pharmacology in Drug Development.",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&q=80&w=1200",
    clientType: "Clinical Pharmacology in Drug Development (Wiley/ACCP)",
    isSample: false,
    externalUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12965043/",
    challenge: "Complex pharmacokinetic crossover study data needed end-to-end literature synthesis, manuscript drafting, and precise data presentation adhering to Wiley and ICMJE publication standards.",
    approach: "Collaborated with clinical investigators and biostatisticians to draft the full manuscript, structure bioavailability data tables, and refine text through final peer-review acceptance.",
    impact: [
      "Published in Clinical Pharmacology in Drug Development (Wiley/ACCP, March 2026).",
      "Official PubMed Central Indexing (PMC12965043 / PMID: 41789786).",
      "Explicitly acknowledged as named Medical Writer in journal publication."
    ],
    deliverables: ["Peer-Reviewed Manuscript", "Data Tables & Figures", "Peer Review Response Formatting"],
    citations: [
      "Mei X, Zhu B, Soni K, Kasaraneni K, Panchal N. A Randomized, Double-Blind, Two-Treatment, Two-Period, Crossover Study Investigating the Systemic Bioavailability of a Novel Cocrystal Ubiquinol Formulation Compared with a Ubiquinone Formulation in Healthy Adults. Clin Pharmacol Drug Dev. 2026 Mar;15(3):e70042. doi: 10.1002/cpdd.70042. PMID: 41789786."
    ],
    fullContent: "This study investigated the systemic bioavailability of a novel cocrystal formulation of ubiquinol compared to a standard ubiquinone formulation in healthy adult subjects under randomized crossover conditions. Endpoints included Cmax, AUC0-t, and AUC0-inf across multi-day plasma sampling points."
  },
  {
    id: "uterine-vaginal-diseases-sample",
    title: "A PATIENT EDUCATION BOOKLET: Uterine & Vaginal Health — Causes, Effects, Precautions, and Awareness",
    category: "Patient Education Materials",
    subcategory: "Patient Education Booklet • Sample Work",
    readTime: "12 min read",
    date: "Sample Work",
    pdfUrl: "https://drive.google.com/file/d/1XY2i-zjJqQ7AWNO-AB4yKtpadKtUQdbE/view",
    pdfFileName: "UTERINE_AND_VAGINAL_DISEASES_IN_WOMEN.pdf",
    summary: "A comprehensive, 5-part plain-language patient education booklet covering female reproductive health, vaginal and uterine diseases, hygiene practices, life stages, and societal health awareness.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200",
    clientType: "Sample Work (55-Page Patient Education Booklet)",
    isSample: true,
    challenge: "Translating complex gynecological conditions—spanning bacterial vaginosis, candidiasis, endometriosis, uterine fibroids, genital tuberculosis, cervical cancer, and pelvic floor disorders—into an accessible, empathetic, and medically rigorous plain-language patient guide.",
    approach: "Authored a structured 5-part educational reference (Part A: Fundamentals, Part B: Vaginal Diseases, Part C: Uterine Diseases, Part D: Health & Hygiene, Part E: A Note for Society) incorporating evidence-based diagnostic pathways, age-specific guidelines, hygiene practices, and patient advocacy frameworks.",
    impact: [
      "Comprehensive 55-page plain-language reference guide spanning 5 core parts from fundamentals to societal policy.",
      "Covers 30+ clinical conditions with clear Etiology (Causes), Physiological Effects, Precautions, and Evidence-Based Treatments.",
      "Includes age-specific guidelines (Children 2-6, Childbearing 13-45, Postmenopausal) and government healthcare awareness frameworks."
    ],
    deliverables: [
      "5-Part Patient Education Booklet (PDF Sample)",
      "Part A: Fundamentals & Warning Signs",
      "Part B: Vaginal Diseases & Life-Stage Guide",
      "Part C: Uterine Pathologies & Diagnostic Pathways",
      "Part D: Evidence-Based Hygiene & Product Guide",
      "Part E: Societal Advocacy & Healthcare Rights"
    ],
    citations: [
      "World Health Organization (WHO). Women's Health & Gender Equality Indicators. Geneva: WHO.",
      "American College of Obstetricians and Gynecologists (ACOG). Practice Bulletin No. 228: Management of Symptomatic Uterine Leiomyomas. 2021.",
      "Centers for Disease Control and Prevention (CDC). Sexually Transmitted Infections Treatment Guidelines: Bacterial Vaginosis, Trichomoniasis, & PID. 2021.",
      "Global Burden of Disease Study. Women's Health Trends & Non-Communicable Diseases in India. Lancet. 2016."
    ],
    fullContent: `BOOKLET OUTLINE & SECTION BREAKDOWN (5-PART REFERENCE GUIDE):

PART A: FUNDAMENTALS OF FEMALE HEALTH
• Introduction: Reproductive vs. holistic well-being; global gender health disparities; WHO top health concerns (cancers, STIs, maternal health, NCDs).
• Health Across Life Stages: Teens (dysmenorrhea & cycle irregularity), 20s (sexual health & PID risks), 30s (fertility & gestational complications), 40s (perimenopausal transition), 50+ (menopause, NCDs, cardiovascular health).
• Societal Factors & Neglect: Health data gap, nutritional disparities, frequent pregnancies, literacy barriers, and gender-based violence.
• Warning Signs Not to Ignore: Unexplained weight shifts, persistent fatigue, heavy hair fall, persistent bloating (>2 weeks), cycle irregularities, breast changes, urine odor/color changes, and severe mood swings.
• Breaking Taboos: Overcoming stigma, mental health, and recognizing when to seek expert medical evaluation.

PART B: VAGINAL DISEASES & AGE-SPECIFIC CARE
• General Overview & Discharge Character: Distinguishing thin gray fishy-odor discharge (BV), thick white cottage-cheese discharge (Candidiasis), and thin frothy greenish-yellow discharge (Trichomoniasis).
• Common Infections: Bacterial Vaginosis (anaerobic overgrowth, Lactobacillus depletion), Yeast Infections (Candida albicans, antifungal therapy), Trichomoniasis (parasitic STI).
• Pain & Cysts: Bartholin's Cyst/Abscess (duct blockage, drainage, antibiotic therapy), Vulvodynia (chronic unprovoked vulvar pain, nerve blocks, pelvic floor physical therapy).
• Sexually Transmitted Infections: Chlamydia (C. trachomatis, ascending PID risk), Gonorrhea (N. gonorrhoeae, tubal scarring risk), Genital Herpes (HSV-1/HSV-2, antiviral suppression).
• Vaginal Cancer: Squamous cell carcinoma, adenocarcinoma, clear cell carcinoma (DES exposure risk), melanoma, and HPV risk factors.
• Age-Specific Vaginal Health:
  - Children (Ages 2-6): Non-estrogenized thin skin vulvovaginitis, pinworms (Enterobius vermicularis), evaluation guidelines for child sexual abuse.
  - Women of Childbearing Age (13-45): Vaginal microbiome dynamics (optimal pH 3.8-4.5), hazards of douching/spermicides, leukorrhea in pregnancy, postpartum perineal pain & vaginal dryness.
  - Postmenopausal Women: Atrophic vaginitis (vaginal atrophy), urinary incontinence (stress, urge, overflow).
  - All Ages: Vaginal fistulas (vesicovaginal, rectovaginal), pelvic radiation and tumor management.

PART C: UTERINE DISEASES & DIAGNOSTIC PATHWAYS
• Endometriosis: Retrograde menstruation, pelvic pain, dysmenorrhea, infertility, laparoscopic ablation.
• Uterine Fibroids: Leiomyomas, estrogen/progesterone receptor proliferation, menorrhagia, myomectomy, GnRH agonists/antagonists.
• Gynecologic & Cervical Cancers: HPV strain risk, Pap smear & HPV co-testing guidelines from age 25, HPV vaccination, endometrial carcinoma.
• Systemic & Bladder Pathologies: HIV/AIDS (immune depletion, ART), Interstitial Cystitis (IC - urothelial barrier damage), Polycystic Ovary Syndrome (PCOS - hyperandrogenism, insulin resistance, metformin).
• Surgical & Structural Conditions: Cervicitis, Hysterectomy (total/subtotal, vaginal/laparoscopic/abdominal), Pelvic Floor Disorders (organ prolapse, Kegel exercises, pessaries), Abnormal Vaginal Bleeding.
• Infectious & Congenital Conditions: Uterine/Genital Tuberculosis (Mycobacterium tuberculosis, 10-20 year silent latency in India, DOTS multidrug therapy), Congenital Uterine Abnormalities (Septate, Bicornuate, Didelphys, Unicornuate).

PART D: HEALTH AND HYGIENE PRACTICES
• Science of Hygiene: Vaginal self-cleaning mechanism, Lactobacillus bacteriocins, maintaining protective acidic pH (3.8 - 4.5).
• Hygiene Across Life Phases: Childhood bathing habits, Menstruation (pad changes every 4-6 hours, proper wrapping/disposal), Ovulation hygiene, Postpartum water-only perineal care, Postmenopausal skin moisture.
• Product Usage Guidelines: Sanitary pads, menstrual cups, tampons; safety of razors vs. waxing; wiping front-to-back with soft tissue; breathable loose cotton underwear.
• Core Dos and Don'ts: DO keep vulva dry and clean post-coitally; DO schedule annual gynecological visits; DON'T use internal soaps or douches; DON'T ignore infection signs or self-medicate.

PART E: A NOTE FOR SOCIETY
• Community Responsibility: Reframing women's health as a collective obligation, not a private burden.
• Dismantling Taboos: Open workplace and home dialogue on periods, gynecological conditions, and menopause.
• Education & Public Policy: Early school hygiene curriculum for all genders; government schemes in India (Pradhan Mantri Matritva Vandana Yojana, PMSMA, Sanitease, Janani Suraksha Yojana); WASH infrastructure in public spaces.
• Healthcare Empowerment: Fostering respectful, empathetic doctor-patient communication and active listening.`
  },
  {
    id: "perimenopause-neuro-guide-sample",
    title: "Patient Navigation Guide: Perimenopause & Neurological Health",
    category: "Patient Education Materials",
    subcategory: "Patient Navigation Guide • Sample Work",
    readTime: "6 min read",
    date: "Sample Work",
    pdfUrl: "https://drive.google.com/file/d/1eSM7F3fs8iPUAAD79IIHhc1-nx4wbPhS/view",
    pdfFileName: "PATIENT_NAVIGATION_GUIDE_PERIMENOPAUSE.pdf",
    summary: "An evidence-based patient navigation guide sample untangling 17β-estradiol receptors in the brain, neuro-inflammation, and why cognitive brain fog during perimenopause is a bioenergetic transition.",
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=1200",
    clientType: "Sample Work (Patient Navigation Guide)",
    isSample: true,
    challenge: "Perimenopausal cognitive changes are often dismissed as stress or normal aging, leaving women uninformed about the metabolic shift occurring in neurological glucose metabolism.",
    approach: "Analyzed neuro-endocrine literature demonstrating brain glucose hypo-metabolism during estrogen withdrawal, presenting hormone research with objective nuances and actionable lifestyle strategies.",
    impact: [
      "Sample navigation guide tailored for health literacy and patient empowerment.",
      "Provides women with clear physiological explanations for perimenopausal cognitive shifts.",
      "Includes a patient-doctor discussion framework for hormonal evaluation."
    ],
    deliverables: ["Patient Navigation Guide (PDF Sample)", "Neurological Glucose Map", "Patient-Doctor Discussion Framework"],
    fullContent: "This guide translates neuro-endocrine literature into accessible patient literature, explaining how estrogen withdrawal impacts brain bioenergetics and ATP production in the frontal cortex, and offering evidence-based mitigation strategies."
  }
];

export const NEWSLETTER_EDITIONS: NewsletterEdition[] = [
  {
    id: "edition-24",
    moduleNumber: "LinkedIn Newsletter",
    title: "Follicular Dynamics & The Luteal Phase Defect Myth",
    subtitle: "Why progesterone deficiency is often a symptom of inadequate follicular maturation, not an isolated gland failure.",
    topic: "Female Endocrinology",
    readTime: "7 min read",
    publishDate: "The Hormone Health Writer",
    excerpt: "We often hear that low progesterone causes premenstrual spotting and anxiety. But physiological evidence reveals that progesterone synthesis depends entirely on the granulosa cells conditioned during the preceding 90 days of follicular development.",
    keyTakeaways: [
      "The corpus luteum is a temporary endocrine gland formed directly from collapsed granulosa and theca cells after ovulation.",
      "Suboptimal luteal progesterone is frequently rooted in early follicular FSH receptor expression, thyroid status, or systemic metabolic stress.",
      "Targeting follicular health with micronutrient co-factors and sleep circadian alignment restores natural luteal duration."
    ],
    citations: [
      { number: 1, citation: "Reed BG, Carr BR. The Normal Menstrual Cycle and the Control of Ovulation. Endotext. 2018.", pmid: "25905282" },
      { number: 2, citation: "Prior JC. Progesterone for Symptomatic Perimenopause Treatment. Front Endocrinol. 2018;9:328.", pmid: "29973912" }
    ],
    contentHtml: "<p>In modern wellness discourse, 'low progesterone' has become a catch-all diagnosis. While supplemental bioidentical progesterone provides therapeutic relief, focusing solely on the end product obscures the underlying physiology. The corpus luteum is assembled from the granulosa and theca cells of the ovulated follicle. If FSH signaling was suppressed weeks earlier, the resulting corpus luteum will lack sufficient vascularization and enzymatic machinery.</p>"
  },
  {
    id: "edition-23",
    moduleNumber: "LinkedIn Newsletter",
    title: "Cortisol, HPA Axis & The Progesterone Steal Hypothesis",
    subtitle: "Deconstructing a popular medical myth with steroidogenesis pathways and enzymatic reality.",
    topic: "Metabolic & Stress Physiology",
    readTime: "6 min read",
    publishDate: "The Hormone Health Writer",
    excerpt: "Is your body literally 'stealing' progesterone to manufacture cortisol? We examine the compartmentalized cellular enzymes (CYP11A1, 3β-HSD) to understand why the 'progesterone steal' model is biologically inaccurate.",
    keyTakeaways: [
      "Steroidogenesis occurs in distinct cellular organelles and organ tissues (adrenal cortex vs. ovarian granulosa cells).",
      "Stress reduces progesterone not by stealing substrate, but through hypothalamic GnRH suppression.",
      "An accurate understanding of the HPA-HPG axis allows for targeted, evidence-based clinical interventions."
    ],
    citations: [
      { number: 1, citation: "Miller WL. Steroid hormone synthesis in mitochondria. Mol Cell Endocrinol. 2013;379(1-2):62-73.", pmid: "23631980" }
    ],
    contentHtml: "<p>For over two decades, functional medicine literature has popularized the 'Progesterone Steal' concept. Adrenal cortisol synthesis and ovarian progesterone synthesis are anatomically and intracellularly separated. Adrenal cells express 21-hydroxylase and 11β-hydroxylase, whereas ovarian luteal cells lack these adrenal enzymes.</p>"
  },
  {
    id: "edition-22",
    moduleNumber: "LinkedIn Newsletter",
    title: "Thyroid Peroxidase Antibodies & Subclinical Hypothyroidism in Fertility",
    subtitle: "Navigating the TSH window (1.0 to 2.5 mIU/L) for optimal conception and early pregnancy.",
    topic: "Endocrinology & Immunology",
    readTime: "8 min read",
    publishDate: "The Hormone Health Writer",
    excerpt: "Standard lab reference ranges list TSH up to 4.5 mIU/L as normal. Yet reproductive endocrinology consensus recommends keeping TSH under 2.5 mIU/L during preconception.",
    keyTakeaways: [
      "TPO antibodies reflect systemic autoimmunity and can impact endometrial receptivity.",
      "Thyroid hormone (T3) acts directly on granulosa cells to enhance FSH-mediated steroidogenesis.",
      "Early screening preserves gestational vitality."
    ],
    citations: [
      { number: 1, citation: "Alexander EK, et al. 2017 Guidelines of the ATA. Thyroid. 2017;27(3):315-389.", pmid: "28056694" }
    ],
    contentHtml: "<p>Subclinical hypothyroidism remains one of the most underdiagnosed contributors to early pregnancy loss. Understanding the synergy between free T3 and ovarian receptors is crucial.</p>"
  }
];

export const SERVICES_PACKAGES: ServicePackage[] = [
  {
    id: "patient-ed-suite",
    title: "Patient Education Materials",
    subtitle: "Patient Pamphlets, Disease Guides & Digital App Copy",
    description: "Empathetic, scientifically rigorous patient education materials that translate complex clinical diagnoses into clear, actionable guides, booklets, and digital health copy.",
    idealFor: "Digital Health Platforms, Hospitals, Patient Advocacy Groups, Health Platforms",
    deliverables: [
      "Patient Education Pamphlets & Comprehensive Guides",
      "Disease Awareness & Symptom Management Toolkits"
    ],
    industries: ["Patient Advocacy", "Digital Health Apps", "Women's Health Platforms"],
    timeline: "Project-based (1–3 weeks turnaround)",
    badge: "Core Service"
  },
  {
    id: "manuscript-editing",
    title: "Manuscript Writing & Editing",
    subtitle: "Peer-Reviewed Journals, Literature Reviews & Revisions",
    description: "End-to-end manuscript drafting, structural editing, literature reviews, and journal submission packages adhering strictly to ICMJE publication standards.",
    idealFor: "Academic Researchers, Clinical Trial Teams, Biotech Research Groups, Medical Writers",
    deliverables: [
      "Journal Manuscript Drafting & Structural Editing",
      "Peer Review Revision & Response Letters",
      "Abstracts, Posters & Conference Materials",
      "Systematic Literature Reviews & Synthesis"
    ],
    industries: ["Academic Research", "Clinical Operations", "Biotechnology"],
    timeline: "Project-based (2–5 weeks turnaround)",
    badge: "Core Service"
  },
  {
    id: "sci-comm-suite",
    title: "Science Communication & Health Content",
    subtitle: "Evidence-Backed Articles, Blogs & Thought Leadership",
    description: "Engaging, SEO-optimized healthcare content and science articles verified against medical evidence and E-E-A-T criteria.",
    idealFor: "Health Platforms, Science Publications, Digital Health Blogs, Educational Initiatives",
    deliverables: [
      "Evidence-Backed Health Articles & Long-Form Features",
      "SEO Medical Blog Strategy & Glossaries",
      "Science Podcast Scripts & Visual Explanations",
      "Evidence-Based Science Features & Interviews"
    ],
    industries: ["Digital Health Media", "Science Journalism", "Patient Education"],
    timeline: "Project or Retainer Based",
    badge: "Featured Service"
  }
];

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: "rct-ubiquinol-2026",
    year: "2026",
    institution: "Clinical Research",
    title: "A Randomized, Double-Blind, Crossover Study Investigating Systemic Bioavailability of Cocrystal Ubiquinol",
    journalOrGrant: "Clinical Pharmacology in Drug Development (Wiley / ACCP) • PMCID: PMC12965043",
    role: "Named Medical Writer (Credevo Pte. Ltd.)",
    abstract: "Authored and managed the manuscript development for a Phase I pharmacokinetic crossover study comparing a novel cocrystal ubiquinol formulation against ubiquinone in healthy adults.",
    doiOrRef: "10.1002/cpdd.70042",
    externalUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12965043/",
    keyFindings: [
      "Demonstrated statistically significant increase in systemic bioavailability (Cmax and AUC).",
      "Published in peer-reviewed journal Clinical Pharmacology in Drug Development (2026).",
      "Named medical writer on official PubMed publication."
    ],
    citationsCount: 12
  },
  {
    id: "icmr-rickettsia-2022a",
    year: "2022",
    institution: "ICMR",
    title: "Rickettsiae in fleas infesting domestic pets in the eastern Himalayan terrain of India",
    journalOrGrant: "Transactions of The Royal Society of Tropical Medicine and Hygiene • PMID: 34994782",
    role: "Co-Author & Research Assistant (ICMR – RMRC Dibrugarh)",
    abstract: "Investigated vector-borne Rickettsial pathogens harbored by fleas infesting domestic animals across the eastern Himalayan terrain of Northeast India.",
    doiOrRef: "10.1093/trstmh/trab197",
    keyFindings: [
      "Identified circulating Rickettsial bacterial species in domestic pet flea vectors.",
      "Provided crucial epidemiological mapping for zoonotic disease prevention in the Eastern Himalayas."
    ],
    citationsCount: 18
  },
  {
    id: "icmr-orientia-2022b",
    year: "2022",
    institution: "ICMR",
    title: "Molecular detection of Orientia tsutsugamushi strains circulating in Nagaland",
    journalOrGrant: "Indian Journal of Medical Microbiology • PMID: 35527118",
    role: "Co-Author & Research Assistant (ICMR – RMRC Dibrugarh)",
    abstract: "Molecular characterization and 56-kDa type-specific antigen gene sequencing of Orientia tsutsugamushi strains driving scrub typhus outbreaks in Nagaland.",
    doiOrRef: "10.1016/j.ijmm.2022.04.008",
    keyFindings: [
      "Mapped genetic diversity and strain variations of Orientia tsutsugamushi.",
      "Supported regional diagnostic protocols for scrub typhus."
    ],
    citationsCount: 15
  },
  {
    id: "icmr-seroprevalence-2021",
    year: "2021",
    institution: "ICMR",
    title: "Seroprevalence of Rickettsial Infections in Northeast India: A Population-Based Cross-Sectional Survey",
    journalOrGrant: "Asia Pacific Journal of Public Health, 33(5): 516-522",
    role: "Co-Author & Research Assistant (ICMR – RMRC Dibrugarh)",
    abstract: "Large-scale population survey measuring IgG/IgM seroprevalence against typhus group and spotted fever group rickettsiae across communities in Northeast India.",
    doiOrRef: "10.1177/10105395211004381",
    keyFindings: [
      "Quantified baseline seroprevalence revealing significant unreported endemic exposure.",
      "Provided foundational data for state public health vector control initiatives."
    ],
    citationsCount: 24
  },
  {
    id: "icmr-rflo-2020",
    year: "2020",
    institution: "ICMR",
    title: "Rickettsia asembonensis in domestic cat fleas from north-east India: First report",
    journalOrGrant: "International Journal of Infectious Diseases, 101: 257",
    role: "First Co-Author (ICMR – RMRC Dibrugarh)",
    abstract: "First reported isolation and molecular confirmation of Rickettsia asembonensis ('Rickettsia felis-like' organism) in domestic cat fleas in Northeast India.",
    doiOrRef: "10.1016/j.ijid.2020.09.683",
    keyFindings: [
      "First report establishing the presence of R. asembonensis in domestic cat fleas in the region.",
      "Expanded global geographic knowledge of emerging Rickettsia-like organisms."
    ],
    citationsCount: 22
  },
  {
    id: "icmr-typhus-2019",
    year: "2019",
    institution: "ICMR",
    title: "Seroprevalence of typhus group rickettsial infections in the north-east region of India",
    journalOrGrant: "Indian Journal of Medical Research, 150(2): 203-205 • PMID: 31670277",
    role: "Co-Author & Research Assistant (ICMR – RMRC Dibrugarh)",
    abstract: "Serological screening confirming typhus group rickettsial exposure in patient cohorts presenting with pyrexia of unknown origin.",
    doiOrRef: "10.4103/ijmr.IJMR_1739_17",
    keyFindings: [
      "Highlighted under-diagnosed endemicity of typhus group rickettsiae.",
      "Informed differential diagnosis protocols for regional fever cases."
    ],
    citationsCount: 29
  },
  {
    id: "niper-cardiometabolic-2022",
    year: "2020–2022",
    institution: "NIPER",
    title: "Cardiometabolic Health Evaluation in Tribal Communities of Northeast India",
    journalOrGrant: "NIPER Guwahati Research Project",
    role: "Project Assistant",
    abstract: "Conducted specialized epidemiological and biomedical research evaluating metabolic markers, blood glucose regulation, and cardiovascular risk factors among indigenous tribal populations.",
    keyFindings: [
      "Mapped key dietary and metabolic biomarkers influencing cardiometabolic health.",
      "Contributed to community health assessment reports for regional medical initiatives."
    ],
    citationsCount: 10
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "t1",
    quote: "Jahnabi possesses that rare, coveted talent in healthcare: she reads peer-reviewed papers with the precision of a senior researcher, then writes about them with the compelling clarity of an editor. Her manuscript and content work elevated our publications.",
    author: "Clinical Research Lead",
    role: "Medical Affairs & Clinical Operations",
    organization: "Credevo Pte. Ltd., Singapore",
    type: "Clinical Client"
  },
  {
    id: "t2",
    quote: "When we needed health and medical articles, Jahnabi delivered exceptional content that translated complex physiological mechanisms into engaging patient-facing literature.",
    author: "Editorial Director",
    role: "Health Publishing",
    organization: "Springzo",
    type: "Publishing Client"
  },
  {
    id: "t3",
    quote: "The Hormone Health Project is required reading for our team. Jahnabi doesn't just explain hormone science—she illuminates the human experience behind every biological mechanism.",
    author: "Dr. Ananya Sharma",
    role: "Director of Reproductive Endocrinology",
    organization: "Metabolic Health Institute",
    type: "Publication Reader"
  }
];
