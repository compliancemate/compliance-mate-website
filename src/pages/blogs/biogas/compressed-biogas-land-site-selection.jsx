import React from "react";
import StickyContactForm from "../../../components/stickyForm";

const article = {
  slug: "cbg-plant-land-site-selection",
  category: "Land & infrastructure",
  readTime: "9 min read",
  title:
    "How to Select Land for a CBG Plant: Location, Utilities, Logistics and Approval Risks",
  excerpt:
    "Before purchasing or leasing land, evaluate access, feedstock radius, water, power, drainage, neighbouring land use and statutory constraints.",
  hero: "A suitable plot is more than an available piece of land. It must work for the entire supply and production chain.",
  problem:
    "Promoters sometimes finalise land because the plot is available or inexpensive, then discover constraints involving road access, land use, flood risk, utilities, feedstock transport, nearby receptors, expansion space or approval conditions.",
  solution:
    "Compliance Mate helps structure a preliminary site-screening exercise so that land decisions are informed by project requirements and key constraints are identified before major commitments.",
  sections: [
    {
      heading: "Start with feedstock and dispatch logistics",
      paragraphs: [
        "A CBG site should be assessed in relation to where feedstock is generated and where the finished gas and digestate products will go. A plot that is inexpensive but far from reliable feedstock sources may create high transport costs and supply risks.",
        "Map major feedstock clusters, road conditions, seasonal access, vehicle movement, weighment and unloading arrangements. Also evaluate the route for product dispatch, buyer connectivity and any required compression, storage or transportation arrangements.",
      ],
      bullets: [
        "Map suppliers and estimate practical collection distances.",
        "Check road width, turning radius, bridge limits and all-weather access.",
        "Assess truck movement, queuing, weighbridge and unloading space.",
        "Consider distance to the intended CBG buyer or delivery point.",
        "Check space for digestate storage, handling and dispatch.",
      ],
    },
    {
      heading: "Check land suitability and infrastructure",
      paragraphs: [
        "A preliminary site review should examine ownership or lease rights, land records, land-use permissibility, plot dimensions, topography, soil and geotechnical conditions, drainage, flood exposure, access rights and neighbouring land use. The exact documents and permissions depend on the state and local jurisdiction.",
        "Prepare an initial area statement for process units, feedstock storage, digestate handling, utilities, internal roads, parking, fire access, greenbelt and future expansion. Do not rely only on the area occupied by the main digesters.",
      ],
      bullets: [
        "Clear title or valid lease and access rights.",
        "Permissible land use and local development controls.",
        "Topographic survey, soil investigation and drainage review.",
        "Reliable electricity connection and water availability.",
        "Stormwater management and wastewater handling space.",
        "Fire tender access, safe separation and emergency assembly areas.",
        "Room for maintenance, vehicle movement and possible expansion.",
      ],
    },
    {
      heading: "Why site constraints affect approvals and project cost",
      paragraphs: [
        "The site influences layout, civil quantities, foundations, utility routes, pollution-control design, safety distances and logistics. A change in plot shape or access may alter equipment arrangement and construction cost.",
        "Environmental and statutory screening should consider the actual location, nearby sensitive receptors, applicable land-use rules, water sourcing, wastewater disposal or reuse, air and odour management, and any site-specific restrictions. Confirm requirements with the competent authorities before proceeding.",
      ],
    },
    {
      heading: "How Compliance Mate can support site screening",
      paragraphs: [
        "We can review the preliminary site information, prepare a project requirement checklist, identify missing surveys and documents, assess broad feedstock and logistics considerations, and coordinate inputs needed for a preliminary layout, feasibility study and DPR.",
        "A desk review is not a substitute for title due diligence, land survey, geotechnical investigation, legal advice or written confirmation from the relevant authorities. These should be obtained from qualified professionals where required.",
      ],
    },
  ],
  takeaways: [
    "Check land title, access and permitted use before committing.",
    "Map feedstock sources and dispatch routes—not just straight-line distances.",
    "Allow space for utilities, digestate, internal roads, safety and maintenance.",
    "Get site surveys and authority-specific screening before final design.",
  ],
  faqs: [
    {
      q: "How much land is required for a CBG plant?",
      a: "Land requirement varies with capacity, feedstock storage, process technology, digestate management, utilities, vehicle movement, safety provisions and expansion plans. It should be derived from a project-specific layout rather than a generic acreage figure.",
    },
    {
      q: "Can agricultural land be used for a CBG plant?",
      a: "Do not assume automatic permission. Land-use conversion, development permission and other local requirements depend on the state, district and site. Confirm the applicable position before purchase or construction.",
    },
    {
      q: "Is a site near the feedstock source always the best location?",
      a: "Feedstock proximity is important, but the site must also work for road access, utilities, water, land-use permissions, environmental constraints, digestate management and product dispatch.",
    },
    {
      q: "What documents are useful for preliminary site assessment?",
      a: "Share the location and plot map, ownership or lease documents, land-use information, dimensions, access details, available utility information, nearby habitation or sensitive features and any existing survey reports.",
    },
    {
      q: "Can Compliance Mate conduct a site visit?",
      a: "Site visits and specialist surveys can be discussed and scoped according to location, project stage and required expertise. A visit does not replace statutory approvals or specialist legal and engineering reports.",
    },
  ],
  chart: {
    title: "Illustrative CBG site-screening priorities",
    subtitle:
      "Example relative scoring weights to help compare candidate plots; not a statutory formula.",
    type: "site",
    pie: [
      { name: "Feedstock logistics", value: 25 },
      { name: "Land & permissions", value: 20 },
      { name: "Road & dispatch", value: 15 },
      { name: "Utilities", value: 15 },
      { name: "Environmental suitability", value: 15 },
      { name: "Expansion & layout", value: 10 },
    ],
    bars: [
      { name: "Feedstock", value: 25 },
      { name: "Land/permission", value: 20 },
      { name: "Road/dispatch", value: 15 },
      { name: "Utilities", value: 15 },
      { name: "Environment", value: 15 },
      { name: "Expansion", value: 10 },
    ],
    note: "Use the same criteria to score each shortlisted site, then validate high-risk items through surveys and authority checks.",
  },
};

export default function CbgPlantLandSiteSelectionBlog() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-slate-800">
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_360px] gap-8 items-start">
        <article className="min-w-0">
          {/* Header */}
          <header className="mb-10 border-b border-slate-200 pb-8">
            <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-emerald-700 mb-3">
              <span className="bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                {article.category}
              </span>
              <span className="text-slate-500">{article.readTime}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-4">
              {article.title}
            </h1>
            <p className="text-lg text-slate-600 mb-6">{article.excerpt}</p>
            <blockquote className="bg-slate-50 border-l-4 border-emerald-600 p-4 rounded-r-lg text-slate-700 font-medium">
              {article.hero}
            </blockquote>
          </header>

          {/* Problem & Solution */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-amber-800 mb-2">
                The Challenge
              </h2>
              <p className="text-slate-700 leading-relaxed">{article.problem}</p>
            </div>
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-800 mb-2">
                Our Approach
              </h2>
              <p className="text-slate-700 leading-relaxed">{article.solution}</p>
            </div>
          </section>

          {/* Main Content Sections */}
          <div className="space-y-10 mb-12">
            {article.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((para, pIdx) => (
                  <p key={pIdx} className="text-slate-700 leading-relaxed">
                    {para}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="list-disc pl-6 space-y-2 text-slate-700">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="leading-relaxed">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Workstream Chart / Breakdown */}
          {article.chart && (
            <section className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 mb-12">
              <h2 className="text-xl font-bold text-slate-900 mb-1">
                {article.chart.title}
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                {article.chart.subtitle}
              </p>
              <div className="space-y-4">
                {article.chart.pie.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-sm font-medium text-slate-700 mb-1">
                      <span>{item.name}</span>
                      <span>{item.value}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2.5">
                      <div
                        className="bg-emerald-600 h-2.5 rounded-full"
                        style={{ width: `${item.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-5">{article.chart.note}</p>
            </section>
          )}

          {/* Key Takeaways */}
          <section className="bg-emerald-900 text-white rounded-xl p-6 sm:p-8 mb-12">
            <h2 className="text-xl font-bold mb-4">Key Takeaways</h2>
            <ul className="space-y-2.5">
              {article.takeaways.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-emerald-300 font-bold">✓</span>
                  <span className="text-emerald-50">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQs */}
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {article.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="border border-slate-200 rounded-xl p-5 bg-white"
                >
                  <h3 className="font-semibold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>

        {/* ── STICKY SIDEBAR ── */}
        <aside className="min-w-0 self-start xl:sticky xl:top-24">
          <StickyContactForm />
        </aside>
      </div>
    </div>
  );
}