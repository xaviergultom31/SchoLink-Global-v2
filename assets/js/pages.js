/* =========================================================================
   SchoLink Global — Pages (English source strings wrapped in t())
   ========================================================================= */
(function (global) {
  "use strict";

  const D = global.SCHO;
  const E = global.SchoEngine;
  const U = global.UI;
  const I = global.I18n;
  const t = (s, v) => I.t(s, v);
  const { icon, esc, ring, bars, badge, progress, deadlineChip, initials } = U;

  const flag = (id) => E.origin(id).code;
  const dest = (id) => E.destination(id);
  const fundingLabel = (f) => f === "full" ? t("Fully funded") : f === "tuition" ? t("Tuition covered") : t("Partial funding");
  const fundingTone = (f) => f === "full" ? "green" : f === "tuition" ? "teal" : "amber";
  const yearsLabel = (n) => (Number(n) === 1 ? t("1 year") : t("{n} years", { n }));
  const gapsLabel = (n) => (Number(n) === 1 ? t("1 gap") : t("{n} gaps", { n }));

  function levelFor(state) {
    if (state.profile) return state.profile.level;
    return state.filters.level !== "Any" ? state.filters.level : "Master";
  }

  /* ------------------------------------------------------------------ header */
  function langOptions() {
    return I.LANGS.map((l) => '<option value="' + l.code + '"' + (I.state.lang === l.code ? " selected" : "") + ">" + l.native + "</option>").join("");
  }
  function curOptions() {
    return I.CURRENCIES.map((c) => '<option value="' + c.code + '"' + (I.state.currency === c.code ? " selected" : "") + ">" + c.code + "</option>").join("");
  }

  function header(state, active) {
    const links = [
      ["destinations", t("Destinations")],
      ["scholarships", t("Scholarships")],
      ["costs", t("Plan")],
      ["universities", t("Universities")],
      ["placement-test", t("Tests")],
      ["faq", t("FAQ")],
      ["impact", t("Why SchoLink")],
    ];
    const profile = state.profile;
    return `<header class="site-head" id="siteHead">
      <div class="site-head-inner">
        <a class="site-brand" href="#/">
          <span class="brand-mark">S</span>
          <span class="brand-text"><b>SchoLink</b><small>${t("Scholarships without borders")}</small></span>
        </a>
        <nav class="site-nav" aria-label="${t("Main menu")}">
          ${links.map((l) => `<a href="#/${l[0]}" class="${active === l[0] ? "active" : ""}">${l[1]}</a>`).join("")}
          ${profile ? `<a href="#/dashboard" class="${active === "dashboard" ? "active" : ""}">${t("Dashboard")}</a>` : ""}
        </nav>
        <div class="site-tools">
          <label class="tool-select" title="${t("Language")}">${icon("language", "i-sm")}<select data-action="lang" aria-label="${t("Language")}">${langOptions()}</select></label>
          <label class="tool-select tool-select--cur" title="${t("Currency")}">${icon("walletCard", "i-sm")}<select data-action="currency" aria-label="${t("Currency")}">${curOptions()}</select></label>
          <a class="btn btn--ghost btn--sm" href="${profile ? "#/settings" : "#/start"}">${profile ? t("My profile") : t("Log in")}</a>
          <a class="btn btn--primary btn--sm" href="${profile ? "#/matches" : "#/start"}">${profile ? t("My matches") : t("Sign up")}</a>
          <button class="icon-btn site-menu-btn" data-action="menu" aria-label="${t("Menu")}">${icon("menu", "i-sm")}</button>
        </div>
      </div>
      <div class="mobile-nav-panel" id="mobilePanel">
        ${links.map((l) => `<a href="#/${l[0]}">${l[1]}</a>`).join("")}
        ${profile ? `<a href="#/dashboard">${t("Dashboard")}</a><a href="#/settings">${t("Settings")}</a>` : `<a href="#/start">${t("Start free")}</a>`}
      </div>
    </header>`;
  }

  function footer() {
    const C = (global.SCHO_EXTRA && global.SCHO_EXTRA.CONTACT) || {};
    return `<footer class="site-foot">
      <div class="foot-grid">
        <div class="foot-brand">
          <a class="site-brand" href="#/"><span class="brand-mark">S</span><span class="brand-text"><b>SchoLink</b><small>${t("Scholarships without borders")}</small></span></a>
          <p>${t("A free, independent tool that helps students find scholarships, understand the real cost, and build a plan — wherever they live.")}</p>
        </div>
        <div>
          <h4>${t("Destinations")}</h4>
          <a href="#/destinations">${t("All destinations")}</a>
          <a href="#/scholarships">${t("Scholarships")}</a>
          <a href="#/universities">${t("Universities")}</a>
          <a href="#/costs">${t("Cost calculator")}</a>
        </div>
        <div>
          <h4>${t("Plan your studies")}</h4>
          <a href="#/start">${t("How it works")}</a>
          <a href="#/placement-test">${t("Placement tests")}</a>
          <a href="#/prep">${t("Preparation center")}</a>
          <a href="#/indonesia">${t("Indonesia routes")}</a>
        </div>
        <div>
          <h4>${t("About & contact")}</h4>
          <a href="#/impact">${t("Why SchoLink")}</a>
          <a href="#/faq">${t("FAQ")}</a>
          <a href="https://wa.me/${C.whatsapp || "6281234567890"}" target="_blank" rel="noopener">${t("WhatsApp us")}</a>
          <label class="tool-select tool-select--foot">${icon("language", "i-sm")}<select data-action="lang">${langOptions()}</select></label>
        </div>
      </div>
      <div class="foot-bottom">
        <span>© ${new Date().getFullYear()} SchoLink. ${t("Free for every student.")}</span>
        <span>${t("Costs and deadlines are indicative. Always confirm with the official provider.")}</span>
      </div>
    </footer>
    <a class="wa-fab" href="https://wa.me/${C.whatsapp || "6281234567890"}?text=${encodeURIComponent("Hello SchoLink, I have a question about scholarships")}" target="_blank" rel="noopener" aria-label="${t("Chat on WhatsApp")}">${icon("messageCircle", "i-md")}</a>`;
  }

  /* ---------------------------------------------------------------- components */
  function pageHero(kicker, title, sub, actions) {
    return `<section class="page-hero"><div class="page-hero-inner">
      <div><div class="eyebrow">${esc(kicker)}</div><h1>${title}</h1>${sub ? `<p class="lede">${sub}</p>` : ""}</div>
      ${actions ? `<div class="page-hero-actions">${actions}</div>` : ""}
    </div></section>`;
  }

  function destCard(d, compact) {
    const c = E.costEstimate(d.id, "Master", { lifestyle: "standard" });
    const count = D.SCHOLARSHIPS.filter((s) => s.dest === d.id).length;
    return `<article class="dest-card${compact ? " dest-card--compact" : ""}" data-action="open-destination" data-id="${d.id}" tabindex="0" role="button" aria-label="${esc(d.name)}">
      <div class="dest-top"><span class="dest-flag">${d.code}</span><span class="dest-arrow">${icon("arrowUp", "i-sm")}</span></div>
      <h3>${esc(d.name)}</h3>
      <div class="dest-cost"><span>${t("Total from")}</span><b>${U.money(c.total)}</b><em>${t("per year")}</em></div>
      <div class="dest-meta"><span>${icon("calendar", "i-sm")}${d.intakes[0]}</span><span>${icon("graduation", "i-sm")}${count} ${t("scholarships")}</span></div>
    </article>`;
  }

  function costRows(cost) {
    return [
      [t("Tuition (annual)"), cost.tuition],
      [t("Living costs (12 months)"), cost.living],
      [t("Health insurance"), cost.insurance],
      [t("Books & supplies"), cost.booksSupplies || 0],
      [t("Visa & residence permit"), (cost.visa || 0) + (cost.residencePermit || 0)],
      [t("Flights (return)"), cost.flights],
      [t("Application fees"), cost.application],
      [t("One-time setup (deposit, SIM, etc.)"), cost.oneTimeSetup || 0],
    ];
  }

  function costBreakdown(cost) {
    const rows = costRows(cost).map((r) => r[1] > 0 ? `<div class="cost-line"><span>${r[0]}</span><b>${U.money(r[1])}</b></div>` : "").join("");
    const oneTimeTotal = (cost.visa || 0) + (cost.residencePermit || 0) + (cost.flights || 0) + (cost.application || 0) + (cost.oneTimeSetup || 0);
    return `<div class="cost-lines">
      <div class="cost-line cost-line--section"><span>${t("Recurring (annual)")}</span></div>
      ${rows.split('<div class="cost-line"><span>' + t("Visa"))[0]}
      <div class="cost-line"><span>${t("Books & supplies")}</span><b>${U.money(cost.booksSupplies || 0)}</b></div>
      <div class="cost-line cost-line--subtotal"><span>${t("Annual subtotal")}</span><b>${U.money(cost.recurringAnnual || (cost.tuition + cost.living + cost.insurance + (cost.booksSupplies || 0)))}</b></div>
      <div class="cost-line cost-line--section"><span>${t("One-time costs")}</span></div>
      <div class="cost-line"><span>${t("Visa fee")}</span><b>${U.money(cost.visa || 0)}</b></div>
      <div class="cost-line"><span>${t("Residence permit")}</span><b>${U.money(cost.residencePermit || 0)}</b></div>
      <div class="cost-line"><span>${t("Flights (return)")}</span><b>${U.money(cost.flights || 0)}</b></div>
      <div class="cost-line"><span>${t("Application fees")}</span><b>${U.money(cost.application || 0)}</b></div>
      <div class="cost-line"><span>${t("Setup (deposit, SIM, etc.)")}</span><b>${U.money(cost.oneTimeSetup || 0)}</b></div>
      <div class="cost-line cost-line--subtotal"><span>${t("One-time subtotal")}</span><b>${U.money(oneTimeTotal)}</b></div>
      <div class="cost-line cost-line--total"><span>${t("Estimated first-year cost")}</span><b>${U.money(cost.total)}</b></div>
      ${cost.totalProgram ? `<div class="cost-line cost-line--program"><span>${t("Total programme (" + cost.duration + " years)")}</span><b>${U.money(cost.totalProgram)}</b></div>` : ""}
    </div>`;
  }

  function schCard(row, opts) {
    opts = opts || {};
    const s = row.scholarship || row;
    const c = row.cost || E.scholarshipCost(s, null, { level: s.level[0] });
    const sc = row.score;
    const cov = E.scholarshipCoverage(s);
    return `<article class="sch-card${opts.compact ? " sch-card--compact" : ""}" data-action="open-scholarship" data-id="${s.id}" tabindex="0" role="button">
      <div class="sch-main">
        <div class="sch-badges">
          ${badge(fundingLabel(s.funding), fundingTone(s.funding), cov.t >= 1 ? "checkCircle" : "wallet")}
          ${badge(s.level.join(" · "), "outline")}
          ${badge(dest(s.dest).code + " " + dest(s.dest).name, "grey")}
          ${row.category ? `<span class="match-category-badge ${row.category}">${row.categoryName || row.category}</span>` : ""}
        </div>
        <h3 class="sch-name">${esc(s.name)}</h3>
        <div class="sch-provider">${esc(s.provider)}</div>
        <div class="sch-meta">
          <span>${icon("calendar", "i-sm")}${t("Deadline")} ${I.date(s.deadline)}</span>
          <span>${icon("graduation", "i-sm")}${t("Min GPA")} ${s.minGpa.toFixed(1)}</span>
          ${s.ielts ? `<span>${icon("language", "i-sm")}${t("IELTS")} ${s.ielts}</span>` : ""}
        </div>
        ${row.reasons && row.reasons.length ? `<div class="sch-reason">${icon("sparkle", "i-sm")}<span>${esc(reasonText(row.reasons[0]))}</span></div>` : ""}
      </div>
      <div class="sch-side">
        ${sc ? ring(sc) : `<div class="sch-flag">${dest(s.dest).code}</div>`}
        <div class="sch-net"><span>${t("Net cost")}</span><b>${U.money(c.net)}</b><em>${t("per year")}</em></div>
        ${deadlineChip(E.daysUntil(s.deadline))}
      </div>
    </article>`;
  }

  function reasonText(r) {
    const v = r.vars || {};
    switch (r.code) {
      case "fullTuition": return t("Tuition is fully covered.");
      case "stipend": return t("Includes a monthly stipend of about {amount}.", { amount: U.money(v.amount) });
      case "incomeEligible": return t("Your family income is within the {cap} limit.", { cap: U.money(v.cap) });
      case "regionPriority": return t("Prioritised for students from {region}.", { region: v.region });
      case "firstGen": return t("First-generation students are prioritised.");
      case "equity": return t("Built for students from {origin} and similar regions.", { origin: v.origin });
      case "englishMet": return t("Your English score meets the requirement ({score}).", { score: v.score });
      case "englishRegistered": return t("You have registered for an English test — target IELTS {need}.", { need: v.need });
      case "englishPlanning": return t("You are planning to take an English test — target IELTS {need}.", { need: v.need });
      case "noEnglish": return t("No English test is required.");
      case "gpaMet": return t("Your grades are above the minimum by {margin}.", { margin: v.margin });
      case "lowBandwidth": return t("The application can be completed with low bandwidth.");
      case "peers": return t("{pct}% of similar students saved this.", { pct: v.pct });
      case "fieldMatch": return t("Matches your field: {field}.", { field: v.field });
      default: return t("A strong fit for your profile.");
    }
  }

  function gapText(g) {
    const v = g.vars || {};
    switch (g.code) {
      case "gpa": return { title: t("Grades"), body: t("You have {have}; the minimum is {need}. Raise it by {gap} points or target a program with a lower threshold.", v) };
      case "english": return { title: t("English test"), body: t("You have {have}; the requirement is {need}. Book a test and follow an 8-week sprint.", v) };
      case "englishPending": return { title: t("English test pending"), body: t("Your English test status is '{status}'. Target IELTS {need} and book your exam.", v) };
      case "englishNotTaken": return { title: t("English test not taken"), body: t("This scholarship requires IELTS {need}. You have not taken an English test yet.", v) };
      case "standardTest": return { title: t("Standardized test"), body: t("{test} — {need}. Check whether this test is required for your target universities.", v) };
      case "work": return { title: t("Work experience"), body: t("You have {have} years; the program asks for {need}.", v) };
      case "income": return { title: t("Income eligibility"), body: t("Your family income ({have}) is above this need-based cap ({cap}).", v) };
      case "documents": return { title: t("Physical documents"), body: t("This application needs legalised paper documents and in-person submission.") };
      case "funding": return { title: t("Funding gap"), body: t("About {amount} per year is not covered. Build a savings and sponsorship plan.", v) };
      case "interviewTravel": return { title: t("In-person interview"), body: t("Budget for travel to an embassy or interview centre.") };
      default: return { title: t("Preparation"), body: t("Check the official requirements before applying.") };
    }
  }

  function emptyState(iconName, title, body, action) {
    return `<div class="empty-state">${icon(iconName, "i-lg")}<h3>${esc(title)}</h3><p>${esc(body)}</p>${action || ""}</div>`;
  }

  /* -------------------------------------------------------------------- home */
  /* -------------------------------------------------------------------- home */
  function home(state) {
    const X = global.SCHO_EXTRA || {};
    const featured = ["chevening", "fulbright", "mext", "daad", "lpdp", "australia-awards"]
      .map((id) => E.byId(D.SCHOLARSHIPS, id)).filter(Boolean).slice(0, 6);
    const topDests = ["uk", "de", "jp", "au", "ca", "nl"].map(dest).filter(Boolean);
    const mini = state.costMini;
    const mc = E.costEstimate(mini.dest, mini.level, { lifestyle: mini.lifestyle });
    const chev = E.byId(D.SCHOLARSHIPS, "chevening");
    const chevDays = chev ? E.daysUntil(chev.deadline) : 0;

    return `<main>
      <!-- ============================ HERO ============================ -->
      <section class="hero">
        <div class="hero-inner">
          <div class="hero-kicker">${icon("globe", "i-sm")}${t("Scholarships without borders")}</div>
          <h1>${t("Find the right pathway to study")} <em>${t("abroad.")}</em></h1>
          <p class="lede">${t("We help you find funding you can actually win, see the real cost before you apply, and follow a plan that fits your life — in your own language.")}</p>

          <form class="hero-search" data-form="search">
            ${icon("search", "hs-icon")}
            <input type="search" id="heroSearch" placeholder="${t("Search {n} scholarships, universities or subjects", { n: D.SCHOLARSHIPS.length })}" data-action="filter-q" aria-label="${t("Search scholarships")}">
            <button type="button" class="hs-btn" data-action="search">${t("Browse")} ${icon("arrow", "i-sm")}</button>
          </form>

          <div class="hero-nav-chips">
            <a href="#/destinations">${icon("globe", "i-sm")}${t("Destinations")}</a>
            <a href="#/scholarships">${icon("award", "i-sm")}${t("Scholarships")}</a>
            <a href="#/universities">${icon("graduation", "i-sm")}${t("Universities")}</a>
            <a href="#/placement-test">${icon("checkCircle", "i-sm")}${t("Free tests")}</a>
          </div>
        </div>

        <div class="hero-stats">
          <div><b>${D.SCHOLARSHIPS.length}</b><span>${t("curated scholarships")}</span></div>
          <div><b>${D.DESTINATIONS.length}</b><span>${t("study destinations")}</span></div>
          <div><b>${D.UNIVERSITIES.length}</b><span>${t("universities")}</span></div>
          <div><b>${I.LANGS.length}</b><span>${t("languages")}</span></div>
        </div>
      </section>

      <!-- ============================ WHY ============================ -->
      <section class="section section--soft">
        <div class="wrap">
          <div class="section-head center">
            <div>
              <div class="eyebrow">${t("Why SchoLink")}</div>
              <h2>${t("Six reasons students choose us")} <em>${t("over a search engine.")}</em></h2>
              <p>${t("Not a directory. A decision tool built for students without a counsellor, a network, or a safety net.")}</p>
            </div>
          </div>
          <div class="grid grid-3">
            ${(X.WHY_ITEMS || []).map((w) => `<div class="lift">
              <span class="lift-icon">${icon(w.i, "i-md")}</span>
              <h3>${esc(w.t)}</h3>
              <p>${esc(w.d)}</p>
            </div>`).join("")}
          </div>
        </div>
      </section>

      <!-- ======================= DESTINATIONS ======================= -->
      <section class="section">
        <div class="wrap">
          <div class="section-head">
            <div>
              <div class="eyebrow">${t("Explore destinations")}</div>
              <h2>${t("Study somewhere that changes the maths.")}</h2>
              <p>${t("Each destination has a different cost profile, funding landscape and visa route. Start with the one that fits how you want to live.")}</p>
            </div>
            <a class="btn btn--ghost" href="#/destinations">${t("All destinations")}${icon("arrow", "i-sm")}</a>
          </div>
          <div class="dest-grid">${topDests.map((d) => destCard(d, true)).join("")}</div>
        </div>
      </section>

      <!-- ========================= FIELDS ========================== -->
      <section class="section section--sand">
        <div class="wrap">
          <div class="section-head">
            <div>
              <div class="eyebrow">${t("Popular study areas")}</div>
              <h2>${t("Browse by field, not by course.")}</h2>
              <p>${t("Funding is uneven across fields. See which areas attract the most scholarships — and where the competition is thinnest.")}</p>
            </div>
            <a class="btn btn--ghost" href="#/scholarships">${t("All scholarships")}${icon("arrow", "i-sm")}</a>
          </div>
          <div class="grid grid-4">
            ${(X.STUDY_AREAS || []).map((a) => {
              const count = D.SCHOLARSHIPS.filter((s) => s.fields.indexOf("*") >= 0 || s.fields.indexOf(a.id) >= 0).length;
              return `<a class="lift" href="#/scholarships" data-action="filter" data-field="field" data-value="${a.id}" style="text-decoration:none">
                <span class="lift-icon">${icon("bookOpen", "i-md")}</span>
                <h3>${esc(a.t)}</h3>
                <p>${esc(a.d)}</p>
                <span class="chip mt-2">${t("{n} scholarships", { n: count })}</span>
              </a>`;
            }).join("")}
          </div>
        </div>
      </section>

      <!-- ======================= SCHOLARSHIPS ======================= -->
      <section class="section">
        <div class="wrap">
          <div class="section-head">
            <div>
              <div class="eyebrow">${t("Featured scholarships")}</div>
              <h2>${t("Fully funded, open to international students.")}</h2>
              <p>${t("Every listing shows the estimated net cost after the award, so you can compare the real price rather than the sticker price.")}</p>
            </div>
            <a class="btn btn--ghost" href="#/scholarships">${t("View all scholarships")}${icon("arrow", "i-sm")}</a>
          </div>
          <div class="sch-grid">${featured.map((s) => schCard(s)).join("")}</div>
        </div>
      </section>

      <!-- ======================= COST CALCULATOR ==================== -->
      <section class="section section--soft">
        <div class="wrap">
          <div class="feature-split">
            <div>
              <div class="eyebrow">${t("Cost estimator")}</div>
              <h2 class="mt-1">${t("Know the real cost before you fall in love with a university.")}</h2>
              <p class="lede">${t("Tuition, rent, insurance, visa and flights — in a single number. Adjust lifestyle and see what you would need to save each month.")}</p>
              <div class="hero-actions" style="justify-content:flex-start;margin-top:24px">
                <a class="btn btn--primary" href="#/costs">${t("Open the calculator")}${icon("arrow", "i-sm")}</a>
                <a class="btn btn--ghost" href="#/destinations">${t("Compare destinations")}</a>
              </div>
            </div>
            <div class="card card--pad">
              <div class="grid grid-3" style="gap:12px">
                <label class="field" style="margin:0"><span>${t("Destination")}</span>
                  <select class="select" data-mini="dest">${D.DESTINATIONS.map((d) => `<option value="${d.id}"${mini.dest === d.id ? " selected" : ""}>${d.code} ${esc(d.name)}</option>`).join("")}</select>
                </label>
                <label class="field" style="margin:0"><span>${t("Level")}</span>
                  <select class="select" data-mini="level">${D.LEVELS.map((l) => `<option value="${l}"${mini.level === l ? " selected" : ""}>${l}</option>`).join("")}</select>
                </label>
                <label class="field" style="margin:0"><span>${t("Lifestyle")}</span>
                  <select class="select" data-mini="lifestyle">
                    <option value="budget"${mini.lifestyle === "budget" ? " selected" : ""}>${t("Budget")}</option>
                    <option value="standard"${mini.lifestyle === "standard" ? " selected" : ""}>${t("Standard")}</option>
                    <option value="comfort"${mini.lifestyle === "comfort" ? " selected" : ""}>${t("Comfort")}</option>
                  </select>
                </label>
              </div>
              <div style="margin-top:20px;padding:18px;border-radius:14px;background:var(--brand-tint)">
                <span class="tiny" style="font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--brand-mid)">${t("Estimated first-year total")}</span>
                <div style="font-size:32px;font-weight:800;letter-spacing:-.04em;color:var(--brand);line-height:1.1;margin-top:4px">${U.money(mc.total)}</div>
                <div class="kv" style="margin-top:14px">
                  <div><span>${t("Tuition")}</span><b>${U.money(mc.tuition)}</b></div>
                  <div><span>${t("Living")}</span><b>${U.money(mc.living)}</b></div>
                  <div><span>${t("Other costs")}</span><b>${U.money(mc.insurance + mc.oneTime)}</b></div>
                </div>
              </div>
              <div class="tiny mt-2">${t("Estimates in {currency}. Actual costs vary by city and university.", { currency: I.state.currency })}</div>
            </div>
          </div>
        </div>
      </section>

      <!-- ======================== HOW IT WORKS ====================== -->
      <section class="section">
        <div class="wrap">
          <div class="section-head center">
            <div>
              <div class="eyebrow">${t("How it works")}</div>
              <h2>${t("Three steps from profile to funded application.")}</h2>
              <p>${t("No account, no fee, and nothing leaves your device. You are always applying directly to the provider.")}</p>
            </div>
          </div>
          <div class="steps-grid">
            ${(X.STEPS || []).map((s, i) => `<div class="step-card">
              <span class="step-num">${i + 1}</span>
              <h3>${esc(s.t)}</h3>
              <p>${esc(s.d)}</p>
            </div>`).join("")}
          </div>
          <div class="cta-inline">
            <div><b>${t("Not sure where you stand?")}</b><span>${t("Take a free placement test to see your starting point.")}</span></div>
            <a class="btn btn--primary" href="#/placement-test">${t("Take a test")}${icon("arrow", "i-sm")}</a>
          </div>
        </div>
      </section>

      <!-- ========================= TOOLS =========================== -->
      <section class="section section--sand">
        <div class="wrap">
          <div class="section-head">
            <div>
              <div class="eyebrow">${t("Beyond scholarships")}</div>
              <h2>${t("Everything you need to actually get in.")}</h2>
            </div>
          </div>
          <div class="grid grid-3">
            <div class="lift"><span class="lift-icon">${icon("graduation", "i-md")}</span><h3>${t("University discovery")}</h3><p>${t("Check admission readiness for 80+ universities. Per-category test validation, pathway detection and action plans.")}</p><a class="btn btn--sm btn--soft mt-2" href="#/universities">${t("Explore")}</a></div>
            <div class="lift"><span class="lift-icon">${icon("book", "i-md")}</span><h3>${t("Preparation center")}</h3><p>${t("IELTS modules, SAT/GRE guides, personal statement masterclass, study plans and interview practice.")}</p><a class="btn btn--sm btn--soft mt-2" href="#/prep">${t("Prepare")}</a></div>
            <div class="lift"><span class="lift-icon">${icon("briefcase", "i-md")}</span><h3>${t("Application tracker")}</h3><p>${t("Track every application from research to acceptance. Set deadlines, update stages and watch progress.")}</p><a class="btn btn--sm btn--soft mt-2" href="#/tracker">${t("Track")}</a></div>
            <div class="lift"><span class="lift-icon">${icon("checkCircle", "i-md")}</span><h3>${t("Placement tests")}</h3><p>${t("Free diagnostic IELTS and SAT tests with an estimated score and a personalised study runway.")}</p><a class="btn btn--sm btn--soft mt-2" href="#/placement-test">${t("Start test")}</a></div>
            <div class="lift"><span class="lift-icon">${icon("globe", "i-md")}</span><h3>${t("Indonesia admissions")}</h3><p>${t("SNBP, SNBT, UTBK preparation, LPDP and domestic routes across 18+ Indonesian universities.")}</p><a class="btn btn--sm btn--soft mt-2" href="#/indonesia">${t("Open")}</a></div>
            <div class="lift"><span class="lift-icon">${icon("sparkle", "i-md")}</span><h3>${t("Consultation")}</h3><p>${t("Get instant guidance on applications, funding, tests, visas and Indonesian admissions.")}</p><a class="btn btn--sm btn--soft mt-2" href="#/consult">${t("Ask")}</a></div>
          </div>
        </div>
      </section>

      ${testimonialsSection()}

      <!-- =========================== FAQ ============================ -->
      ${faqSection()}

      <!-- ========================== CONTACT ========================= -->
      ${consultSection()}

      <section class="section section--tight">
        <div class="wrap">
          <div class="cta-band">
            <div>
              <h2>${t("Ready to plan your pathway?")}</h2>
              <p>${t("Build your profile, shortlist your matches, and leave with a clear next step and a deadline.")}</p>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              <a class="btn btn--accent btn--lg" href="#/start">${t("Start free")}${icon("arrow", "i-sm")}</a>
              <a class="btn btn--light btn--lg" href="https://wa.me/${(X.CONTACT || {}).whatsapp || "6281234567890"}" target="_blank" rel="noopener">${t("Talk to us")}</a>
            </div>
          </div>
        </div>
      </section>
    </main>`;
  }
  function stateLevel() {
    return "Master";
  }

  /* --------------------------------------------------------------- destinations */
  function destinations(state) {
    const regions = ["All"].concat(Array.from(new Set(D.DESTINATIONS.map((d) => d.region))));
    const list = state.destRegion === "All" ? D.DESTINATIONS : D.DESTINATIONS.filter((d) => d.region === state.destRegion);
    return `<main>
      ${pageHero(t("Destinations"), t("Where could you study?"),
        t("Compare tuition, living costs and work rights across {n} destinations — then see which scholarships make them affordable.", { n: D.DESTINATIONS.length }))}
      <section class="section section--tight">
        <div class="chips-row">${regions.map((r) => `<button class="chip${state.destRegion === r ? " active" : ""}" data-action="dest-region" data-value="${esc(r)}">${esc(r)}</button>`).join("")}</div>
        <div class="dest-grid dest-grid--all">${list.map((d) => destCard(d)).join("")}</div>
        <p class="tiny mt-3">${t("Costs are annual estimates for a standard lifestyle at a public university, in {currency}. They exclude scholarships.", { currency: I.state.currency })}</p>
      </section>
    </main>`;
  }

  /* --------------------------------------------------------------- scholarships */
  function scholarships(state) {
    const f = state.filters;
    let rows = D.SCHOLARSHIPS.map((s) => {
      const level = f.level === "Any" ? (s.level[0] || "Master") : f.level;
      const cost = E.scholarshipCost(s, state.profile, { level });
      return { scholarship: s, cost };
    });
    if (f.level !== "Any") rows = rows.filter((r) => r.scholarship.level.indexOf(f.level) >= 0);
    if (f.dest !== "Any") rows = rows.filter((r) => r.scholarship.dest === f.dest);
    if (f.field !== "Any") rows = rows.filter((r) => r.scholarship.fields.indexOf("*") >= 0 || r.scholarship.fields.indexOf(f.field) >= 0);
    if (f.funding !== "Any") rows = rows.filter((r) => r.scholarship.funding === f.funding);
    if (f.q) {
      const q = f.q.toLowerCase();
      rows = rows.filter((r) => (r.scholarship.name + " " + r.scholarship.provider).toLowerCase().indexOf(q) >= 0);
    }
    if (state.profile) {
      rows = rows.map((r) => {
        const m = E.matchScore(state.profile, r.scholarship);
        return Object.assign({}, r, { score: m.score, reasons: m.reasons, status: m.status });
      }).sort((a, b) => b.score - a.score);
    } else {
      rows.sort((a, b) => a.cost.net - b.cost.net);
    }

    return `<main>
      ${pageHero(t("Scholarships"), t("{n} scholarships, ranked for real life", { n: rows.length }),
        t("Filter by level, destination and funding. Every card shows the estimated cost after the award."))}
      <section class="section section--tight">
        <div class="filter-bar">
          <div class="filter-search">${icon("search", "i-sm")}<input value="${esc(f.q)}" placeholder="${t("Search scholarships or providers")}" data-action="filter-q"></div>
          <div class="filter-group"><span>${t("Level")}</span><div class="chips-row">${["Any"].concat(D.LEVELS).map((l) => `<button class="chip${f.level === l ? " active" : ""}" data-action="filter" data-field="level" data-value="${l}">${l === "Any" ? t("All") : l}</button>`).join("")}</div></div>
          <div class="filter-group"><span>${t("Funding")}</span><div class="chips-row">
            ${[["Any", t("All")], ["full", t("Fully funded")], ["partial", t("Partial")]].map((x) => `<button class="chip${f.funding === x[0] ? " active" : ""}" data-action="filter" data-field="funding" data-value="${x[0]}">${x[1]}</button>`).join("")}
          </div></div>
          <div class="filter-group"><span>${t("Destination")}</span><select data-filter="dest" class="select select--sm">
            <option value="Any">${t("Any destination")}</option>
            ${D.DESTINATIONS.map((d) => `<option value="${d.id}"${f.dest === d.id ? " selected" : ""}>${d.code} ${esc(d.name)}</option>`).join("")}
          </select></div>
        </div>
        <div class="results-line"><span>${t("{n} results", { n: rows.length })}</span><span class="tiny">${t("Costs shown for {level}", { level: f.level === "Any" ? t("each program's level") : f.level })}</span></div>
        <div class="sch-grid sch-grid--list">${rows.length ? rows.map((r) => schCard(r)).join("") : emptyState("search", t("No scholarships match those filters"), t("Try a different level or destination."), `<button class="btn btn--ghost" data-action="reset-filters">${t("Reset filters")}</button>`)}</div>
      </section>
    </main>`;
  }

  /* --------------------------------------------------------------------- costs */
  function costs(state) {
    const c = state.calc;
    const cost = E.costEstimate(c.dest, c.level, { lifestyle: c.lifestyle });
    const s = c.scholarship ? E.byId(D.SCHOLARSHIPS, c.scholarship) : null;
    const funding = s ? E.scholarshipCost(s, state.profile, { level: c.level, lifestyle: c.lifestyle }) : null;
    const net = funding ? funding.net : cost.total;
    const compare = D.DESTINATIONS.map((d) => ({ d, c: E.costEstimate(d.id, c.level, { lifestyle: c.lifestyle }) })).sort((a, b) => a.c.total - b.c.total);
    const max = compare[compare.length - 1].c.total;
    return `<main>
      ${pageHero(t("Cost calculator"), t("What will it actually cost?"),
        t("Choose a destination and level. Add a scholarship to see the funding gap and the monthly savings you would need."))}
      <section class="section section--tight">
        <div class="calc-layout">
          <div class="card card--pad calc-form">
            <div class="field"><label>${t("Destination")}</label><select data-calc="dest" class="select">${D.DESTINATIONS.map((d) => `<option value="${d.id}"${c.dest === d.id ? " selected" : ""}>${d.code} ${esc(d.name)}</option>`).join("")}</select></div>
            <div class="field"><label>${t("Level")}</label><div class="chips-row">${D.LEVELS.map((l) => `<button class="chip${c.level === l ? " active" : ""}" data-action="calc-level" data-value="${l}">${l}</button>`).join("")}</div></div>
            <div class="field"><label>${t("Lifestyle")}</label><div class="chips-row">
              ${[["budget", t("Budget")], ["standard", t("Standard")], ["comfort", t("Comfort")]].map((x) => `<button class="chip${c.lifestyle === x[0] ? " active" : ""}" data-action="calc-lifestyle" data-value="${x[0]}">${x[1]}</button>`).join("")}
            </div><div class="hint">${t("Budget trims rent and daily spending by about 22%. Comfort adds 32%.")}</div></div>
            <div class="field"><label>${t("Add a scholarship (optional)")}</label><select data-calc="scholarship" class="select">
              <option value="">${t("No scholarship — full price")}</option>
              ${D.SCHOLARSHIPS.map((x) => `<option value="${x.id}"${c.scholarship === x.id ? " selected" : ""}>${esc(x.name)} (${esc(dest(x.dest).name)})</option>`).join("")}
            </select></div>
            <div class="cost-note">${icon("info", "i-sm")}<span>${t("Estimates use the mid-point of public tuition ranges and a 12-month living budget.")}</span></div>
          </div>
          <div class="calc-output">
            <div class="calc-total"><span>${t("Estimated net cost")}</span><b>${U.money(net)}</b><em>${t("per year")} · ${yearsLabel(cost.duration)}</em></div>
            <div class="calc-sub"><span>${t("Total programme (" + cost.duration + " years)")}</span><b>${U.money(net * cost.duration)}</b></div>
            ${funding ? `<div class="funding-box">${icon("sparkle", "i-sm")}<div><b>${esc(s.name)}</b><span>${t("Covers")} ${U.money(funding.funding)} ${t("of the first year")}</span></div></div>` : ""}
            <div class="card card--pad">${costBreakdown(cost, funding)}
              ${funding ? `<div class="cost-summary"><span>${t("Funding")}</span><b>− ${U.money(funding.funding)}</b></div><div class="cost-summary cost-summary--net"><span>${t("Net cost")}</span><b>${U.money(funding.net)}</b></div>` : ""}
            </div>
            ${net > 0 ? `<div class="savings-card">
              <div>${t("To cover {amount} in 12 months", { amount: U.money(net) })}<b>${U.money(Math.ceil(net / 12))} / ${t("month")}</b></div>
              <div>${t("In 24 months")}<b>${U.money(Math.ceil(net / 24))} / ${t("month")}</b></div>
              <div>${t("In 36 months")}<b>${U.money(Math.ceil(net / 36))} / ${t("month")}</b></div>
            </div>` : `<div class="insight">${icon("checkCircle", "i-sm")}<span>${t("This award covers the core costs. You still need spending money and a buffer for arrival.")}</span></div>`}
            <div class="tiny">${t("Prices in {currency}, converted at indicative rates. Confirm tuition with each university.", { currency: I.state.currency })}</div>
          </div>
        </div>

        <div class="compare-card card card--pad">
          <div class="spread"><h3>${t("Same budget, different countries")}</h3><span class="tiny">${t("{level} · {lifestyle} lifestyle · per year", { level: c.level, lifestyle: c.lifestyle })}</span></div>
          <div class="compare-list">${compare.map((x) => `<button class="compare-row${x.d.id === c.dest ? " active" : ""}" data-action="calc-dest" data-value="${x.d.id}">
            <span class="cmp-flag">${x.d.code}</span><span class="cmp-name">${esc(x.d.name)}</span>
            <span class="cmp-bar"><i style="width:${Math.max(4, Math.round((x.c.total / max) * 100))}%"></i></span>
            <b>${U.money(x.c.total)}</b>${icon("chevronRight", "i-sm")}
          </button>`).join("")}</div>
        </div>
        <div class="cta-inline"><div><b>${t("Want the cost after a scholarship?")}</b><span>${t("Match your profile to fully funded programmes.")}</span></div><a class="btn btn--primary" href="#/start">${t("Find funding")}</a></div>
      </section>
    </main>`;
  }

  /* -------------------------------------------------------------------- impact */
  function impact(state) {
    const weights = [["Academic fit", 25], ["Financial need", 18], ["Equity & location", 18], ["Test readiness", 15], ["Field fit", 6], ["Peer signal", 15], ["Selectivity", 3]];
    return `<main>
      <section class="impact-hero">
        <div class="impact-hero-inner">
          <div class="eyebrow eyebrow--light">${t("Our approach")}</div>
          <h1>${t("A scholarship should not be a secret.")}</h1>
          <p>${t("SchoLink is an independent, free tool for students who are navigating international education without a counsellor, a network, or a safety net.")}</p>
          <div class="impact-stats">
            <div><b>${D.SCHOLARSHIPS.length}</b><span>${t("programmes checked by hand")}</span></div>
            <div><b>${D.DESTINATIONS.length}</b><span>${t("destinations compared")}</span></div>
            <div><b>${I.LANGS.length}</b><span>${t("languages supported")}</span></div>
            <div><b>0</b><span>${t("fees, ever")}</span></div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="split-even">
          <div><div class="eyebrow">${t("The gap")}</div><h2>${t("Information is the first tuition fee.")}</h2>
            <p>${t("A student with the same grades can face wildly different futures depending on whether an adult in their life knows how funding works. That is not a talent gap. It is an information gap.")}</p>
            <p>${t("We built SchoLink to make the invisible parts visible: which awards you are eligible for, what they actually cover, what is left to pay, and what to do this week.")}</p></div>
          <div class="principle-grid">
            <div class="principle"><span>${icon("shield")}</span><h3>${t("Honest numbers")}</h3><p>${t("Sticker price means nothing. We show the net cost and the gap.")}</p></div>
            <div class="principle"><span>${icon("wifiOff")}</span><h3>${t("Low bandwidth first")}</h3><p>${t("No images, no web fonts, offline mode and a data-saver switch.")}</p></div>
            <div class="principle"><span>${icon("globe")}</span><h3>${t("Locally readable")}</h3><p>${t("27 languages, right-to-left support and plain-English requirements.")}</p></div>
            <div class="principle"><span>${icon("lock")}</span><h3>${t("Private by default")}</h3><p>${t("Your profile stays in your browser. No tracking, no upload.")}</p></div>
          </div>
        </div>
      </section>

      <section class="section section--sand">
        <div class="section-head"><div><div class="eyebrow">${t("Method")}</div><h2>${t("How a match is scored")}</h2><p>${t("Transparent weights, hard eligibility filters, and a peer signal — so a high score means fewer gaps, not a guarantee.")}</p></div></div>
        <div class="method-grid">
          <div class="card card--pad"><div class="bars">${bars(weights.map((w) => ({ label: w[0], value: w[1] })))}</div>
            <div class="tiny mt-2">${t("Scores are deterministic and auditable. Eligibility is checked first: level, minimum GPA, English score, income caps, nationality and work experience.")}</div></div>
          <div class="stack">
            <div class="method-note"><b>${t("1. Hard filters")}</b><span>${t("If you cannot apply, the programme is not shown as a match.")}</span></div>
            <div class="method-note"><b>${t("2. Cost model")}</b><span>${t("Tuition mid-point + living + insurance + visa + flights, minus the award's coverage.")}</span></div>
            <div class="method-note"><b>${t("3. Equity signal")}</b><span>${t("Region, connectivity and first-generation status are treated as strengths, not penalties.")}</span></div>
            <div class="method-note"><b>${t("4. Peer signal")}</b><span>${t("Your profile is compared with eight student archetypes and the programmes they save.")}</span></div>
          </div>
        </div>
        <div class="insight mt-3">${icon("alert", "i-sm")}<span>${t("This is a prototype. Costs, deadlines and eligibility are indicative and may change. Always verify with the official provider.")}</span></div>
      </section>

      <section class="section">
        <div class="faq-wrap"><div><div class="eyebrow">${t("Data & trust")}</div><h2>${t("What we do with your data")}</h2>
          <p>${t("Nothing. Your profile is stored in your browser and never sent to a server. You can export or delete it at any time.")}</p></div>
          <div class="faq">
            <details open><summary>${t("Where do the costs come from?")}</summary><p>${t("Public tuition ranges, national living-cost guidance and visa fees, converted to USD. We use mid-points, not the cheapest or most expensive case.")}</p></details>
            <details><summary>${t("How often are deadlines updated?")}</summary><p>${t("This prototype uses a curated 2027 cycle. In production, deadlines would sync with official provider feeds.")}</p></details>
            <details><summary>${t("Can universities pay to be listed?")}</summary><p>${t("No. Listings are selected for funding and eligibility, not for commission.")}</p></details>
          </div>
        </div>
      </section>
      <section class="cta-band"><div><h2>${t("Start with your real profile.")}</h2><p>${t("Four minutes. No account. See your matches and your funding gap.")}</p></div>
        <a class="btn btn--primary btn--lg" href="#/start">${t("Start free")}${icon("arrow", "i-sm")}</a></section>
    </main>`;
  }

  /* ------------------------------------------------------------------- start */
  function start(state) {
    const step = state.step;
    const d = state.draft;
    const info = [
      ["About you", "Where you are and how you connect."],
      ["Study plans", "Level, field and academic record."],
      ["Finances", "What your family can contribute."],
      ["Targets", "Where you want to go."],
    ];
    const steps = info.map((x, i) => `<div class="ostep${i + 1 === step ? " active" : ""}${i + 1 < step ? " done" : ""}">
      <div class="onum">${i + 1 < step ? "✓" : i + 1}</div><div><div class="ot">${t(x[0])}</div><div class="od">${t(x[1])}</div></div></div>`).join("");

    let body = "";
    if (step === 1) body = stepOne(state);
    else if (step === 2) body = stepTwo(state);
    else if (step === 3) body = stepThree(state);
    else body = stepFour(state);

    return `<div class="onboard">
      <aside class="onboard-aside">
        <a class="site-brand site-brand--light" href="#/"><span class="brand-mark">S</span><span class="brand-text"><b>SchoLink</b><small>${t("Scholarships without borders")}</small></span></a>
        <div class="onboard-hero"><h2>${t("Let's find your funding.")}</h2><p>${t("Four dimensions: academics, finances, language and location. The more honest you are, the sharper the matches.")}</p></div>
        <div class="onboard-steps">${steps}</div>
        <div class="onboard-quote">${t("“Talent is everywhere. Information is not.”")}</div>
        <div class="onboard-tools"><label class="tool-select tool-select--dark">${icon("language", "i-sm")}<select data-action="lang">${langOptions()}</select></label>
          <label class="tool-select tool-select--dark">${icon("walletCard", "i-sm")}<select data-action="currency">${curOptions()}</select></label></div>
      </aside>
      <div class="onboard-main">
        <div class="onboard-top"><div class="crumb">${t("Step {n} of 4", { n: step })}</div><div class="progress-line"><span style="width:${step * 25}%"></span></div>
          <a class="btn btn--sm btn--ghost" href="${state.profile ? "#/dashboard" : "#/"}">${t("Exit")}</a></div>
        <form data-form="onboard" onsubmit="return false">${body}</form>
      </div>
    </div>`;
  }

  function stepOne(state) {
    const d = state.draft;
    return `<div class="card card--pad reveal">
      <div class="eyebrow">${t("Step 1 · About you")}</div><h2>${t("Where are you starting from?")}</h2>
      <p class="sub">${t("This changes which scholarships you are eligible for and how we estimate the cost.")}</p>
      <div class="grid grid-2 mt-3">
        <div class="field"><label>${t("First name")}</label><input class="input" data-bind="name" value="${esc(d.name)}" placeholder="${t("e.g. Maria")}" autocomplete="off"></div>
        <div class="field"><label>${t("Country of origin")}</label><select class="select" data-bind="origin">${D.ORIGINS.map((o) => `<option value="${o.id}"${d.origin === o.id ? " selected" : ""}>${o.code} ${esc(o.name)}</option>`).join("")}</select></div>
      </div>
      <div class="grid grid-2 mt-2" style="align-items:start">
        <div class="field"><span class="label">${t("Where do you live?")}</span><div class="choice-grid">
          ${D.REGION_TYPES.map((r) => `<button type="button" class="choice${d.regionType === r.id ? " active" : ""}" data-action="pick" data-field="regionType" data-value="${r.id}"><span class="choice-dot"></span><span><span class="t">${t(r.name)}</span><span class="d">${t(r.id === "rural" ? "Travel and internet are part of the plan" : r.id === "small" ? "A smaller city or town" : "Reliable services nearby")}</span></span></button>`).join("")}
        </div></div>
        <div class="field"><span class="label">${t("Internet at home")}</span><div class="choice-grid">
          ${D.CONNECTIVITY.map((c) => `<button type="button" class="choice${d.connectivity === c.id ? " active" : ""}" data-action="pick" data-field="connectivity" data-value="${c.id}"><span class="choice-dot"></span><span><span class="t">${t(c.name)}</span><span class="d">${t(c.id === "low" ? "We will favour low-bandwidth options" : c.id === "mixed" ? "Enough for most applications" : "Video calls and uploads are easy")}</span></span></button>`).join("")}
        </div></div>
      </div>
      <div class="wizard-foot"><a class="btn btn--ghost" href="#/">${icon("arrow", "i-sm")}${t("Back")}</a>
        <button class="btn btn--primary" data-action="next">${t("Continue")}${icon("arrow", "i-sm")}</button></div>
    </div>`;
  }

  function stepTwo(state) {
    const d = state.draft;
    const scoreLabel = d.englishType === "TOEFL" ? t("TOEFL iBT score") : d.englishType === "Duolingo" ? t("Duolingo score") : d.englishType === "IELTS" ? t("IELTS band") : t("No test yet");
    var gpaHint = d.curriculum === "ib" ? t("IB total points (0–45)") : d.curriculum === "ap" ? t("AP exam average (1–5)") : d.curriculum === "wace" ? t("ATAR score (0–99.95)") : d.curriculum === "cambridge" ? t("A-Level average or numeric grade") : t("Use the scale your school reports. We convert 0–4, not percentages.");
    var gpaMax = d.curriculum === "ib" ? 45 : d.curriculum === "ap" ? 5 : d.curriculum === "wace" ? 100 : 4;
    var tests = d.tests || {};
    return `<div class="card card--pad reveal">
      <div class="eyebrow">${t("Step 2 · Study plans")}</div><h2>${t("What do you want to study?")}</h2>
      <p class="sub">${t("We check your grades and English level against every programme before we recommend it.")}</p>
      <div class="field mt-3"><span class="label">${t("Level")}</span><div class="choice-grid" style="grid-template-columns:repeat(3,minmax(0,1fr))">
        ${D.LEVELS.map((l) => `<button type="button" class="choice${d.level === l ? " active" : ""}" data-action="pick" data-field="level" data-value="${l}"><span class="choice-dot"></span><span><span class="t">${l}</span><span class="d">${t(l === "Bachelor" ? "Undergraduate" : l === "Master" ? "Postgraduate" : "Doctoral research")}</span></span></button>`).join("")}
      </div></div>
      <div class="grid grid-2 mt-3">
        <div class="field"><label>${t("Field of study")}</label><select class="select" data-bind="field">${D.FIELDS.map((f) => `<option value="${f.id}"${d.field === f.id ? " selected" : ""}>${t(f.name)}</option>`).join("")}</select></div>
        <div class="field"><label>${t("Curriculum / school system")}</label><select class="select" data-bind="curriculum">
          ${(D.CURRICULA || []).map((c) => `<option value="${c.id}"${d.curriculum === c.id ? " selected" : ""}>${t(c.name)}</option>`).join("")}
        </select><div class="hint">${t("We interpret your grades in-context — no universal 4.0 conversion.")}</div></div>
      </div>
      <div class="grid grid-2 mt-2">
        <div class="field"><label>${t("Grade point average")}</label><input class="input" type="number" min="0" max="${gpaMax}" step="0.05" data-bind="gpa" value="${d.gpa}"><div class="hint">${gpaHint}</div></div>
        <div class="field"><label>${t("Class rank (optional)")}</label><input class="input" type="text" data-bind="classRank" value="${esc(d.classRank || "")}" placeholder="${t("e.g. 5th of 120")}"><div class="hint">${t("If your school ranks, enter your position.")}</div></div>
      </div>
      <div class="grid grid-3 mt-2">
        <div class="field"><label>${t("English test")}</label><select class="select" data-bind="englishType">
          ${["IELTS", "TOEFL", "Duolingo", "None"].map((x) => `<option value="${x}"${d.englishType === x ? " selected" : ""}>${x === "None" ? t("Not taken yet") : x}</option>`).join("")}
        </select></div>
        <div class="field"><label>${esc(scoreLabel)}</label><input class="input" type="number" step="0.5" min="0" max="120" data-bind="englishScore" value="${d.englishScore}"${d.englishType === "None" ? " disabled" : ""}></div>
        <div class="field"><label>${t("Years of work experience")}</label><input class="input" type="number" min="0" max="30" step="1" data-bind="workYears" value="${d.workYears}"></div>
      </div>
      <div class="field mt-2"><span class="label">${t("Standardized test status")}</span><div class="hint mb-1">${t("Tell us which tests you have taken, registered for, or are planning. Missing tests will not disqualify you — they help us plan.")}</div>
        <div class="test-status-grid">
          ${(D.STANDARD_TESTS || []).filter(function (st) { return st.type === "english" || st.type === "aptitude" || st.type === "graduate"; }).map(function (st) {
            var entry = tests[st.id] || { status: "na" };
            return `<div class="test-row"><div class="test-name">${st.name}</div>
              <select class="select select--sm" data-action="test-status" data-test="${st.id}">
                ${(D.TEST_STATUSES || []).map(function (ts) { return `<option value="${ts.id}"${entry.status === ts.id ? " selected" : ""}>${t(ts.name)}</option>`; }).join("")}
              </select>
              <input class="input input--sm" type="number" placeholder="${t("Score")}" data-action="test-score" data-test="${st.id}" value="${entry.score || ""}"${entry.status !== "taken" ? " disabled" : ""}>
            </div>`;
          }).join("")}
        </div>
      </div>
      <div class="wizard-foot"><button class="btn btn--ghost" data-action="back">${icon("arrow", "i-sm")}${t("Back")}</button>
        <button class="btn btn--primary" data-action="next">${t("Continue")}${icon("arrow", "i-sm")}</button></div>
    </div>`;
  }

  function stepThree(state) {
    const d = state.draft;
    return `<div class="card card--pad reveal">
      <div class="eyebrow">${t("Step 3 · Finances")}</div><h2>${t("What can your family realistically contribute?")}</h2>
      <p class="sub">${t("This is the most important question for need-based scholarships. It stays on your device.")}</p>
      <div class="grid grid-2 mt-3">
        <div class="field"><label>${t("Annual family income")}</label><select class="select" data-bind="incomeBand">${D.INCOME_BANDS.map((b) => `<option value="${b.id}"${d.incomeBand === b.id ? " selected" : ""}>${t(b.name)}</option>`).join("")}</select></div>
        <div class="field"><label>${t("Gender")}</label><select class="select" data-bind="gender">
          ${[["woman", t("Woman")], ["man", t("Man")], ["nonbinary", t("Non-binary")], ["na", t("Prefer not to say")]].map((g) => `<option value="${g[0]}"${d.gender === g[0] ? " selected" : ""}>${g[1]}</option>`).join("")}
        </select><div class="hint">${t("Some awards are reserved for women in STEM.")}</div></div>
      </div>
      <div class="field mt-2"><label>${t("Maximum tuition you could afford per year (USD)")}</label><input class="input" type="number" min="0" step="500" data-bind="maxAffordableTuition" value="${d.maxAffordableTuition || 5000}"><div class="hint">${t("We use this to flag programmes that exceed your budget before funding.")}</div></div>
      <div class="toggle-row mt-2"><div><div class="strong small">${t("First in my family to attend university")}</div><div class="tiny">${t("Many scholarships prioritise first-generation students")}</div></div>
        <label class="toggle"><input type="checkbox" data-bind="firstGen"${d.firstGen ? " checked" : ""}><span class="track"></span></label></div>
      <div class="toggle-row"><div><div class="strong small">${t("I need a full scholarship to study abroad")}</div><div class="tiny">${t("We will prioritise fully funded programmes")}</div></div>
        <label class="toggle"><input type="checkbox" data-bind="needAid"${d.needAid ? " checked" : ""}><span class="track"></span></label></div>
      <div class="wizard-foot"><button class="btn btn--ghost" data-action="back">${icon("arrow", "i-sm")}${t("Back")}</button>
        <button class="btn btn--primary" data-action="next">${t("Continue")}${icon("arrow", "i-sm")}</button></div>
    </div>`;
  }

  function stepFour(state) {
    const d = state.draft;
    const p = E.recommend ? null : null;
    const choices = D.DESTINATIONS;
    return `<div class="card card--pad reveal">
      <div class="eyebrow">${t("Step 4 · Targets")}</div><h2>${t("Where would you go if funding were solved?")}</h2>
      <p class="sub">${t("Pick up to four destinations. We will still show you everything else.")}</p>
      <div class="chips-row mt-3">${choices.map((x) => `<button type="button" class="chip${d.targets.indexOf(x.id) >= 0 ? " active" : ""}" data-action="pick-target" data-value="${x.id}">${x.code} ${esc(x.name)}</button>`).join("")}</div>
      <div class="grid grid-2 mt-3">
        <div class="field"><label>${t("What matters most?")}</label><select class="select" data-bind="priority">${D.PRIORITIES.map((x) => `<option value="${x.id}"${d.priority === x.id ? " selected" : ""}>${t(x.name)}</option>`).join("")}</select></div>
        <div class="field"><label>${t("Intake year")}</label><select class="select" data-bind="intake">${["2027", "2028", "2029"].map((y) => `<option value="${y}"${d.intake === y ? " selected" : ""}>${y}</option>`).join("")}</select></div>
      </div>
      <div class="field mt-2"><label>${t("Alternative fields of interest (optional)")}</label><input class="input" type="text" data-bind="altMajors" value="${esc((d.altMajors || []).join(", "))}" placeholder="${t("e.g. Data Science, Public Health, International Relations")}"><div class="hint">${t("Separate with commas. We will broaden matches where possible.")}</div></div>
      <div class="field mt-2"><label>${t("Extracurricular activities (optional)")}</label><input class="input" type="text" data-bind="extracurriculars" value="${esc((d.extracurriculars || []).join(", "))}" placeholder="${t("e.g. Student council, volunteer teaching, coding club")}"><div class="hint">${t("List clubs, leadership roles, competitions, volunteering.")}</div></div>
      <div class="profile-preview mt-3">
        <div class="pp-row"><span>${t("Name")}</span><b>${esc(d.name || t("Not set"))}</b></div>
        <div class="pp-row"><span>${t("Origin")}</span><b>${flag(d.origin)} ${esc(E.origin(d.origin).name)}</b></div>
        <div class="pp-row"><span>${t("Level")}</span><b>${d.level} · ${t(E.fieldName(d.field))}</b></div>
        <div class="pp-row"><span>${t("Curriculum")}</span><b>${(D.CURRICULA || []).find(function (c) { return c.id === d.curriculum; }) ? t(D.CURRICULA.find(function (c) { return c.id === d.curriculum; }).name) : d.curriculum}</b></div>
        <div class="pp-row"><span>${t("GPA")}</span><b>${d.gpa}</b></div>
        <div class="pp-row"><span>${t("English")}</span><b>${d.englishType === "None" ? t("Not taken") : d.englishType + " " + d.englishScore}</b></div>
        <div class="pp-row"><span>${t("Targets")}</span><b>${d.targets.length ? d.targets.map((x) => dest(x).code).join(" ") : t("Open to anywhere")}</b></div>
      </div>
      <div class="cost-note">${icon("lock", "i-sm")}<span>${t("Your answers stay in this browser. You can delete them in Settings.")}</span></div>
      <div class="wizard-foot"><button class="btn btn--ghost" data-action="back">${icon("arrow", "i-sm")}${t("Back")}</button>
        <button class="btn btn--primary" data-action="finish">${t("See my matches")}${icon("sparkle", "i-sm")}</button></div>
    </div>`;
  }

  /* ================================================== extra sections */
  function testimonialsSection() {
    var X = global.SCHO_EXTRA || {};
    var items = X.TESTIMONIALS || [];
    if (!items.length) return "";
    return `<section class="section section--soft">
      <div class="wrap">
        <div class="section-head center">
          <div>
            <div class="eyebrow">${t("Student stories")}</div>
            <h2>${t("Students who found their way.")}</h2>
            <p>${t("Different islands, different fields, one thing in common: they started with an honest profile.")}</p>
          </div>
        </div>
        <div class="testimonial-grid">
          ${items.map(function (tm) {
            return `<article class="testimonial-card">
              <div class="tm-header">
                <div class="tm-avatar">${esc(tm.name.charAt(0))}</div>
                <div><div class="tm-name">${esc(tm.name)}</div><div class="tm-origin">${esc(tm.origin)}</div></div>
                <span class="tm-score-badge">${tm.score}% ${t("match")}</span>
              </div>
              <p class="tm-quote">${esc(tm.quote)}</p>
              <div class="tm-footer">
                <span class="tm-sch">${esc(tm.scholarship)}</span>
                <span class="tm-dest">${icon("pin", "i-sm")}${esc(tm.destination)}</span>
              </div>
            </article>`;
          }).join("")}
        </div>
        ${alumniSection()}
      </div>
    </section>`;
  }

  function alumniSection() {
    var X = global.SCHO_EXTRA || {};
    var data = X.ALUMNI_DESTINATIONS || [];
    if (!data.length) return "";
    return `<div class="card card--pad mt-3">
      <div class="spread" style="margin-bottom:6px">
        <div><div class="eyebrow">${t("Alumni destinations")}</div><h3 class="mt-1" style="font-size:20px">${t("Where SchoLink students end up.")}</h3></div>
        <span class="tiny">${t("Share of placed students, 2024–2026")}</span>
      </div>
      <div class="alumni-chart mt-2">
        ${data.map(function (a, i) {
          return `<div class="alumni-row">
            <div class="alumni-label"><b>${esc(a.region)}</b><span class="tiny">${esc(a.examples)}</span></div>
            <div class="alumni-bar-wrap"><div class="alumni-bar" style="width:${a.percent}%;animation-delay:${i * 70}ms"></div></div>
            <div class="alumni-pct">${a.percent}%</div>
          </div>`;
        }).join("")}
      </div>
    </div>`;
  }

  function faqSection() {
    var X = global.SCHO_EXTRA || {};
    var items = (X.FAQ_ITEMS || []).slice(0, 6);
    if (!items.length) return "";
    return `<section class="section">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="eyebrow">${t("Frequently asked questions")}</div>
            <h2>${t("The questions students ask us most.")}</h2>
            <p>${t("Answered honestly, including the parts other services leave out.")}</p>
          </div>
          <a class="btn btn--ghost" href="#/faq">${t("View all FAQs")}${icon("arrow", "i-sm")}</a>
        </div>
        <div class="faq">
          ${items.map(function (item, i) {
            return `<details${i === 0 ? " open" : ""}><summary>${esc(item.q)}</summary><p>${esc(item.a)}</p></details>`;
          }).join("")}
        </div>
      </div>
    </section>`;
  }

  function consultSection() {
    var C = (global.SCHO_EXTRA || {}).CONTACT || {};
    var wa = C.whatsapp || "6281234567890";
    return `<section class="section section--sand">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="eyebrow">${t("Get in touch")}</div>
            <h2>${t("Have questions? We can help.")}</h2>
            <p>${t("Send a message or chat with us on WhatsApp for guidance on scholarships, tests and applications.")}</p>
          </div>
        </div>
        <div class="consult-layout">
          <div class="card card--pad consult-form">
            <h3>${t("Send a message")}</h3>
            <div class="field"><label for="consultName">${t("Your name")}</label><input class="input" id="consultName" placeholder="${t("e.g. Maria")}" autocomplete="off"></div>
            <div class="field"><label for="consultEmail">${t("Email (optional)")}</label><input class="input" id="consultEmail" type="email" placeholder="${t("you@email.com")}"></div>
            <div class="field"><label for="consultSubject">${t("Subject")}</label>
              <select class="select" id="consultSubject">
                <option>${t("Scholarship inquiry")}</option>
                <option>${t("Test preparation")}</option>
                <option>${t("University selection")}</option>
                <option>${t("Application help")}</option>
                <option>${t("Indonesia admissions")}</option>
                <option>${t("Other")}</option>
              </select>
            </div>
            <div class="field"><label for="consultMessage">${t("Message")}</label><textarea class="input" id="consultMessage" rows="4" placeholder="${t("Tell us how we can help…")}"></textarea></div>
            <div class="consult-actions">
              <button class="btn btn--primary" data-action="consult-submit">${t("Send via WhatsApp")}${icon("arrow", "i-sm")}</button>
              <a class="btn btn--ghost" href="mailto:${esc(C.email || "hello@scholink.app")}">${icon("mail", "i-sm")}${t("Email instead")}</a>
            </div>
            <div class="consult-info">
              <div class="ci-item">${icon("pin", "i-sm")}<span>${esc(C.location || "Jakarta, Indonesia")}</span></div>
              <div class="ci-item">${icon("clock", "i-sm")}<span>${esc(C.hours || "Mon–Sat, 09:00–18:00 WIB")}</span></div>
              <div class="ci-item">${icon("phone", "i-sm")}<span>${esc(C.phone || "+62 812-3456-7890")}</span></div>
            </div>
          </div>
          <aside class="consult-side">
            <div class="card card--pad">
              <h3>${t("Quick links")}</h3>
              <a href="#/scholarships">${icon("award", "i-sm")}${t("Browse scholarships")}</a>
              <a href="#/costs">${icon("wallet", "i-sm")}${t("Cost calculator")}</a>
              <a href="#/universities">${icon("graduation", "i-sm")}${t("University discovery")}</a>
              <a href="#/placement-test">${icon("checkCircle", "i-sm")}${t("Placement tests")}</a>
              <a href="#/prep">${icon("book", "i-sm")}${t("Preparation center")}</a>
              <a href="https://wa.me/${wa}" target="_blank" rel="noopener">${icon("messageCircle", "i-sm")}${t("Chat on WhatsApp")}</a>
            </div>
          </aside>
        </div>
      </div>
    </section>`;
  }

  /* ================================================== placement tests */
  function placementTest(state) {
    var X = global.SCHO_EXTRA || {};
    var tests = X.PLACEMENT_TESTS || {};
    var testId = state.placementTest || "ielts";
    var test = tests[testId] || tests.ielts;
    if (!test) return `<main>${pageHero(t("Placement tests"), t("Test your readiness"), "")}</main>`;

    var answers = state.placementAnswers || {};
    var total = test.questions.length;
    var answered = test.questions.filter(function (q) { return answers[q.id] !== undefined; }).length;
    var done = answered === total;

    return `<main>
      ${pageHero(t("Placement tests"), t("Where do you currently stand?"),
        t("Take a short diagnostic in English or maths. You get an estimated score band and a realistic study runway."),
        `<a class="btn btn--ghost" href="#/prep">${t("Preparation center")}${icon("arrow", "i-sm")}</a>`)}
      <section class="section section--tight">
        <div class="wrap">
          <div class="pt-test-tabs">
            ${Object.keys(tests).map(function (id) {
              return `<button class="pt-tab${id === testId ? " active" : ""}" data-action="pt-select" data-value="${id}">${esc(tests[id].title)}</button>`;
            }).join("")}
          </div>

          <div class="card pt-test-card">
            <div class="pt-test-header">
              <div>
                <h2>${esc(test.title)}</h2>
                <p class="small muted">${esc(test.description)}</p>
              </div>
              <div class="pt-meta">
                ${badge(test.duration, "grey", "clock")}
                ${badge(t("{n} questions", { n: total }), "outline")}
              </div>
            </div>

            <div class="pt-questions">
              ${test.questions.map(function (q, i) {
                var sel = answers[q.id];
                var show = sel !== undefined;
                return `<div class="pt-question${show ? " answered" : ""}">
                  <div class="pt-q-header"><span class="pt-q-num">${i + 1}</span><span class="pt-q-section">${esc(q.section)}</span></div>
                  <p class="pt-q-text">${esc(q.question)}</p>
                  <div class="pt-options">
                    ${q.options.map(function (opt, oi) {
                      var chosen = sel === oi;
                      var isCorrect = oi === q.correct;
                      var cls = show ? (isCorrect ? " correct" : (chosen ? " wrong" : "")) : "";
                      return `<button class="pt-option${cls}" data-action="pt-answer" data-qid="${q.id}" data-oid="${oi}"${show ? " disabled" : ""}>
                        <span class="pt-opt-letter">${String.fromCharCode(65 + oi)}</span>
                        <span class="pt-opt-text">${esc(opt)}</span>
                        ${show && isCorrect ? icon("checkCircle", "i-sm") : ""}
                        ${show && chosen && !isCorrect ? icon("x", "i-sm") : ""}
                      </button>`;
                    }).join("")}
                  </div>
                  ${show ? `<div class="pt-explanation">${icon("info", "i-sm")}<span>${esc(q.explanation)}</span></div>` : ""}
                </div>`;
              }).join("")}
            </div>

            ${done ? ptResults(test, answers) : `<div class="pt-progress-bar">
              <div class="pt-progress-info"><span>${t("Progress")} · ${answered}/${total}</span><span>${Math.round((answered / total) * 100)}%</span></div>
              <div class="progress-line"><span style="width:${(answered / total) * 100}%"></span></div>
            </div>`}
          </div>
        </div>
      </section>
    </main>`;
  }

  function ptResults(test, answers) {
    var correct = test.questions.filter(function (q) { return answers[q.id] === q.correct; }).length;
    var total = test.questions.length;
    var pct = Math.round((correct / total) * 100);
    var band = "", rec = "";
    if (test.id === "ielts") {
      if (pct >= 87) { band = "8.0+"; rec = t("Excellent. You are likely ready for IELTS 8.0+. Focus on fluency, cohesion and advanced academic vocabulary."); }
      else if (pct >= 75) { band = "7.0–7.5"; rec = t("Strong. Target 7.0–7.5. Work on complex grammar and academic writing structure; allow 6–8 weeks."); }
      else if (pct >= 50) { band = "6.0–6.5"; rec = t("Solid base. Target 6.0–6.5. Practise reading speed and essay planning; allow 10–12 weeks."); }
      else { band = "5.0–5.5"; rec = t("More preparation needed. Focus on grammar fundamentals and daily reading; allow 12+ weeks before testing."); }
    } else {
      if (pct >= 83) { band = "1450+"; rec = t("Excellent. You are on track for a top SAT score. Focus on timing and the hardest problem sets."); }
      else if (pct >= 67) { band = "1300–1450"; rec = t("Strong. Target 1300+. Review advanced algebra and reading inference questions; allow 8 weeks."); }
      else if (pct >= 50) { band = "1100–1300"; rec = t("Good foundation. Target 1100–1300 with timed practice and weekly review; allow 12 weeks."); }
      else { band = "below 1100"; rec = t("Build fundamentals first: core formulas, reading comprehension and grammar. Allow 16+ weeks."); }
    }
    return `<div class="pt-results card card--pad">
      <div class="pt-results-header">
        <div><h3>${t("Your results")}</h3><p class="small muted">${esc(test.title)} · ${t("diagnostic estimate")}</p></div>
        ${ring(pct)}
      </div>
      <div class="pt-score-detail">
        <div class="pt-stat"><b>${correct}/${total}</b><span>${t("correct")}</span></div>
        <div class="pt-stat"><b>${pct}%</b><span>${t("score")}</span></div>
        <div class="pt-stat pt-stat--highlight"><b>${esc(band)}</b><span>${t("estimated level")}</span></div>
      </div>
      <div class="pt-recommendation">${icon("sparkle", "i-sm")}<div><b>${t("Recommendation")}</b><p>${rec}</p></div></div>
      <div class="pt-actions">
        <button class="btn btn--ghost" data-action="pt-reset">${t("Retake test")}</button>
        <a class="btn btn--primary" href="#/prep">${t("Start preparing")}${icon("arrow", "i-sm")}</a>
      </div>
    </div>`;
  }

  /* ================================================== dedicated FAQ page */
  function faqPage() {
    var X = global.SCHO_EXTRA || {};
    var items = X.FAQ_ITEMS || [];
    return `<main>
      ${pageHero(t("FAQ"), t("Frequently asked questions"),
        t("Everything about how SchoLink works, what it costs and how it protects your data."))}
      <section class="section section--tight">
        <div class="wrap">
          <div class="faq-wrap">
            <div>
              <h2>${t("Still curious?")}</h2>
              <p class="lede">${t("If your question is not here, send us a message — we answer every one personally.")}</p>
              <a class="btn btn--primary mt-2" href="#/impact">${t("Contact us")}${icon("arrow", "i-sm")}</a>
            </div>
            <div class="faq">
              ${items.map(function (item, i) {
                return `<details${i < 2 ? " open" : ""}><summary>${esc(item.q)}</summary><p>${esc(item.a)}</p></details>`;
              }).join("")}
            </div>
          </div>
        </div>
      </section>
    </main>`;
  }

  global.Pages = {
    header, footer, home, destinations, scholarships, costs, impact, start,
    placementTest, faqPage,
    testimonialsSection, alumniSection, faqSection, consultSection,
    schCard, destCard, costBreakdown, reasonText, gapText, pageHero, emptyState, langOptions, curOptions,
  };
})(window);
