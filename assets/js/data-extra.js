/* =========================================================================
   SchoLink — Extra content (AEP-inspired editorial blocks)
   FAQ, testimonials, alumni destinations, placement tests, study areas
   ========================================================================= */
(function (global) {
  "use strict";

  /* ------------------------------------------------------------ WHY STUDY */
  var WHY_ITEMS = [
    {
      i: "graduation",
      t: "Funding that actually exists",
      d: "Every listing carries a verified funding type, eligibility band and an estimated net cost after the award — not a marketing figure.",
    },
    {
      i: "globe",
      t: "37 study destinations",
      d: "From tuition-free Germany to fully funded Japan, compare what each country really costs a student from a low- or middle-income household.",
    },
    {
      i: "target",
      t: "Matching, not browsing",
      d: "A hybrid scoring model ranks each scholarship by eligibility, academic fit, financial need and test readiness — so you start with what is winnable.",
    },
    {
      i: "languages",
      t: "Your language, your connection",
      d: "27 interface languages, a data-saver mode and offline support, built for students on slow or metered connections.",
    },
    {
      i: "route",
      t: "A plan, not a list",
      d: "Each match converts into a week-by-week roadmap with the exact gaps to close before the deadline.",
    },
    {
      i: "shield",
      t: "Private by design",
      d: "No account, no tracking, no commission. Your profile stays in your browser and can be exported or deleted at any time.",
    },
  ];

  /* ------------------------------------------------------------ STUDY AREAS */
  var STUDY_AREAS = [
    { id: "engineering", t: "Engineering", d: "Civil, mechanical, electrical, software and environmental engineering — accredited, technical and closely tied to industry demand." },
    { id: "business", t: "Business & Commerce", d: "Management, accounting, finance, marketing and entrepreneurship — the broadest and most popular field for international students." },
    { id: "cs", t: "Information Technology", d: "Software development, data science, cybersecurity, networks and artificial intelligence — the fastest-moving graduate field." },
    { id: "health", t: "Health & Nursing", d: "Nursing, allied health, public health and biomedical science — practical, placement-based and consistently in demand." },
    { id: "education", t: "Education", d: "Early childhood, primary, secondary and TESOL teaching qualifications, with supervised classroom placement throughout." },
    { id: "arts", t: "Arts & Humanities", d: "Design, media, literature, history and cultural studies — strong scholarship coverage across Europe and Asia." },
    { id: "environment", t: "Environment & Sustainability", d: "Climate science, renewable energy, conservation and environmental engineering — a fast-growing funded field." },
    { id: "social", t: "Social Sciences", d: "Psychology, sociology, development studies and economics — strong options for fully funded research degrees." },
  ];

  /* -------------------------------------------------------------------- FAQ */
  var FAQ_ITEMS = [
    { q: "Is SchoLink really free?", a: "Yes. There is no account, no paywall and no commission. SchoLink runs entirely in your browser — your profile data never leaves your device." },
    { q: "How does the scholarship matching work?", a: "A hybrid scoring model evaluates your academics, financial need, region, test readiness and field against every scholarship in the database. Each result gets a match score, eligibility status and one of four categories: High Match, Competitive, Reach, or Not Currently Eligible." },
    { q: "How accurate are the cost estimates?", a: "Costs are planning estimates built from public tuition ranges, national living-cost guidance and visa fees, using mid-points rather than best- or worst-case. Always confirm with the official university or scholarship provider before committing." },
    { q: "How far in advance should I start planning?", a: "Twelve to eighteen months before your intended intake. Major government scholarships such as Chevening and LPDP close almost a year ahead, and English test results take several attempts to reach the required band." },
    { q: "Do I need an English test, and which one?", a: "Most international programmes accept IELTS, TOEFL, PTE or Duolingo. SchoLink's Prep Center tracks all four, validates per-category minimums, and shows which scholarships accept each test." },
    { q: "Can SchoLink help me study in Indonesia?", a: "Yes. There is a dedicated Indonesia module covering SNBP, SNBT, UTBK, 18+ universities, LPDP and domestic scholarship routes, along with preparation resources for the national curriculum." },
    { q: "Does SchoLink apply on my behalf?", a: "No. SchoLink prepares you and links to the official application portal. You always apply directly to the scholarship provider or university." },
    { q: "Can I use it on a slow connection?", a: "Yes. There are no web fonts or hero images, the app works offline after first load, and Data Saver mode trims the interface further." },
    { q: "Is my data private?", a: "Completely. Your profile, matches, saved scholarships and applications live only in your browser's local storage. You can export or delete everything from Settings." },
    { q: "What languages are supported?", a: "27 languages including Bahasa Indonesia, English, Arabic, Chinese (Simplified and Traditional), Japanese, Korean, Spanish, French and German, with right-to-left support for Arabic, Hebrew and Urdu." },
    { q: "How many scholarships are tracked?", a: "169 curated scholarships from governments, foundations and universities across 37 destinations — fully funded, tuition-covered and partial awards." },
    { q: "Does SchoLink offer test preparation?", a: "Yes. The Prep Center covers IELTS, TOEFL, SAT, GRE, SNBT, personal statements, CVs and interviews, sourced from Khan Academy, IELTS Liz, Magoosh, Cambridge and other trusted providers." },
  ];

  /* ------------------------------------------------------------ TESTIMONIALS */
  var TESTIMONIALS = [
    { name: "Aisyah Putri", origin: "Jayapura, Papua", scholarship: "LPDP Magister", destination: "University of Edinburgh, UK", quote: "SchoLink surfaced scholarships I never knew existed. The cost calculator showed exactly what LPDP would cover — I am now at Edinburgh with full funding.", score: 89 },
    { name: "Budi Santoso", origin: "Kupang, NTT", scholarship: "Chevening", destination: "University of Oxford, UK", quote: "From a 3T region, studying abroad felt impossible. The matching engine found Chevening for me and the weekly plan kept the application on track.", score: 92 },
    { name: "Citra Maharani", origin: "Ambon, Maluku", scholarship: "Australia Awards", destination: "University of Melbourne, AU", quote: "The gap analysis was the turning point. It told me exactly how much my IELTS needed to move — 6.0 to 7.5 in three months.", score: 85 },
    { name: "Dimas Pratama", origin: "Pontianak, Kalimantan Barat", scholarship: "MEXT", destination: "Kyoto University, Japan", quote: "I had no idea Japan funded my field fully. SchoLink matched me with MEXT and the roadmap walked me through every step.", score: 87 },
    { name: "Eka Wulandari", origin: "Manado, Sulawesi Utara", scholarship: "DAAD", destination: "TU Munich, Germany", quote: "Seeing that German universities charge no tuition changed my maths entirely. With DAAD, my net cost was zero.", score: 91 },
    { name: "Gita Lestari", origin: "Mataram, NTB", scholarship: "SNBP", destination: "Universitas Indonesia", quote: "The Indonesia module showed me the SNBP route and exactly what to prepare. The SNBT materials were precisely what I needed.", score: 88 },
  ];

  /* -------------------------------------------------------- ALUMNI REGIONS */
  var ALUMNI_DESTINATIONS = [
    { region: "Indonesia", percent: 34, examples: "UI, ITB, UGM, UNAIR, UNPAD" },
    { region: "Europe", percent: 27, examples: "Oxford, Cambridge, ETH, TU Munich, Edinburgh" },
    { region: "Asia (excl. Indonesia)", percent: 16, examples: "Kyoto, NUS, Seoul National, HKU" },
    { region: "Australia & NZ", percent: 12, examples: "Melbourne, ANU, Sydney, Monash" },
    { region: "North America", percent: 8, examples: "Columbia, Yale, McGill, U of T" },
    { region: "Middle East", percent: 3, examples: "Khalifa, Qatar University" },
  ];

  /* ------------------------------------------------------- PLACEMENT TESTS */
  var PLACEMENT_TESTS = {
    ielts: {
      id: "ielts",
      title: "IELTS Placement Test",
      description: "Sample IELTS-style questions across reading, grammar and vocabulary. Get an estimated band and a targeted study plan.",
      duration: "15 minutes",
      questions: [
        { id: 1, section: "Reading", question: "Choose the correct word: The professor's lecture was so ____ that many students struggled to stay awake.", options: ["engaging", "tedious", "concise", "practical"], correct: 1, explanation: "'Tedious' means boring and drawn out — it fits students struggling to stay awake." },
        { id: 2, section: "Reading", question: "'Despite recent economic growth, income inequality in rural areas continues to widen, suggesting that GDP alone is an insufficient measure of national progress.' What is the main idea?", options: ["Economic growth has stopped", "Inequality is decreasing", "GDP does not reflect the full picture", "Rural areas grow faster than cities"], correct: 2, explanation: "The sentence argues GDP growth alone misses inequality — 'an insufficient measure'." },
        { id: 3, section: "Grammar", question: "Choose the grammatically correct sentence:", options: ["The data shows that students who studies abroad perform better.", "The data show that students who study abroad perform better.", "The data shows that students who study abroad performs better.", "The data show that students who studies abroad performs better."], correct: 1, explanation: "'Data' behaves as a plural here, and 'students who study' needs subject–verb agreement." },
        { id: 4, section: "Vocabulary", question: "The word 'ubiquitous' most closely means:", options: ["rare and unusual", "present everywhere", "extremely dangerous", "difficult to understand"], correct: 1, explanation: "'Ubiquitous' means appearing or found everywhere." },
        { id: 5, section: "Writing", question: "Which is the strongest thesis statement for an essay on renewable energy?", options: ["Renewable energy is interesting.", "While renewable energy faces implementation challenges, its economic and environmental benefits make it the most viable path for developing nations.", "I think renewable energy is good for the environment.", "There are many types of renewable energy."], correct: 1, explanation: "A strong thesis is specific, debatable and signals the essay's direction." },
        { id: 6, section: "Listening", question: "'The findings were, shall we say, unexpected.' What does 'shall we say' signal?", options: ["A question", "Polite euphemism for bad results", "The speaker forgot the words", "A quotation"], correct: 1, explanation: "'Shall we say' hedges negative or surprising information." },
        { id: 7, section: "Grammar", question: "Complete: 'If she ____ more time, she would have finished the paper.'", options: ["had", "has had", "had had", "would have"], correct: 2, explanation: "Third conditional needs past perfect 'had had' in the if-clause." },
        { id: 8, section: "Vocabulary", question: "Choose the best synonym for 'mitigate':", options: ["cause", "reduce", "increase", "ignore"], correct: 1, explanation: "'Mitigate' means to make less severe — to reduce." },
      ],
    },
    sat: {
      id: "sat",
      title: "SAT Placement Test",
      description: "Sample math and reading questions. Get a diagnostic estimate and a recommended study runway.",
      duration: "12 minutes",
      questions: [
        { id: 1, section: "Math", question: "If 3x + 7 = 22, what is x?", options: ["3", "5", "7", "15"], correct: 1, explanation: "3x = 15, so x = 5." },
        { id: 2, section: "Math", question: "A circle has radius 5. What is its area? (π = 3.14)", options: ["15.7", "31.4", "78.5", "157"], correct: 2, explanation: "Area = πr² = 3.14 × 25 = 78.5." },
        { id: 3, section: "Math", question: "A triangle has angles of 45° and 60°. What is the third angle?", options: ["45°", "60°", "75°", "90°"], correct: 2, explanation: "180 − 45 − 60 = 75°." },
        { id: 4, section: "Reading", question: "'The committee unanimously approved the proposal.' What does 'unanimously' mean?", options: ["with disagreement", "with everyone in agreement", "quickly", "reluctantly"], correct: 1, explanation: "Unanimous means full agreement from all members." },
        { id: 5, section: "Math", question: "What is the slope through (2, 3) and (6, 11)?", options: ["1", "2", "3", "4"], correct: 1, explanation: "(11 − 3) / (6 − 2) = 8 / 4 = 2." },
        { id: 6, section: "Writing", question: "Best transition: 'The experiment failed. ____, the data was still valuable.'", options: ["Therefore", "However", "Because", "Similarly"], correct: 1, explanation: "'However' marks the contrast between failure and value." },
      ],
    },
  };

  /* ------------------------------------------------------------ HOW IT WORKS */
  var STEPS = [
    { t: "Build your profile", d: "Four short steps covering academics, finances, language level and location. No account, no fee, nothing leaves your device." },
    { t: "See your matches", d: "Ranked by eligibility, funding type and the net cost you would actually pay — with a clear category for each result." },
    { t: "Close the gaps", d: "A week-by-week plan names the exact test score, document or essay to fix before the deadline." },
  ];

  /* ------------------------------------------------------------ CONTACT */
  var CONTACT = {
    whatsapp: "6281234567890",
    phone: "+62 812-3456-7890",
    email: "hello@scholink.app",
    hours: "Mon–Sat, 09:00–18:00 WIB",
    location: "Jakarta, Indonesia",
  };

  global.SCHO_EXTRA = {
    WHY_ITEMS: WHY_ITEMS,
    STUDY_AREAS: STUDY_AREAS,
    FAQ_ITEMS: FAQ_ITEMS,
    TESTIMONIALS: TESTIMONIALS,
    ALUMNI_DESTINATIONS: ALUMNI_DESTINATIONS,
    PLACEMENT_TESTS: PLACEMENT_TESTS,
    STEPS: STEPS,
    CONTACT: CONTACT,
  };
})(window);
