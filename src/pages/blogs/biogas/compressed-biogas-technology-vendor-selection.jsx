import React from "react";
import StickyContactForm from "../../../components/stickyForm";

const article = {
  slug: "cbg-technology-vendor-selection",
  category: "Technology & machinery",
  readTime: "10 min read",
  title:
    "How to Select the Right CBG Plant Technology and Machinery Supplier",
  excerpt:
    "Compare process technology, equipment scope, performance parameters, warranties and vendor support before placing a major order.",
  hero: "The lowest quotation is not always the lowest-cost project. Compare what each supplier is actually delivering.",
  problem:
    "CBG promoters often receive quotations with different capacities, feedstock assumptions, equipment lists and exclusions. Comparing only the total price can hide missing packages, utility requirements, civil interfaces, performance-test conditions and future operating costs.",
  solution:
    "Compliance Mate helps promoters organise a common technical scope, compare vendor offers on a like-for-like basis and identify clarifications that should be closed before procurement.",
  sections: [
    {
      heading: "Why technology selection must start with the feedstock",
      paragraphs: [
        "A process package should be selected against the actual feedstock characteristics and operating plan. Moisture, total solids, volatile solids, contamination, particle size, biodegradability and seasonal variation can influence pre-treatment, feeding, digestion, gas cleaning and digestate handling.",
        "A technology proposal prepared around a generic feedstock assumption may require changes when the actual material is tested. Before comparing suppliers, establish a documented design basis and identify the feedstock envelope the plant is expected to handle.",
      ],
      bullets: [
        "Define the feedstock types, expected mix and acceptable variation.",
        "Obtain representative laboratory data wherever required.",
        "Confirm daily quantity, operating hours and planned plant availability.",
        "Document expected raw biogas and upgraded gas quality parameters.",
        "Identify water, power, heat, chemicals and other utility requirements.",
      ],
    },
    {
      heading: "What should you compare in machinery quotations?",
      paragraphs: [
        "Ask every supplier to quote against the same process capacity, feedstock basis, product specification and battery limits. A useful comparison includes equipment make and model, materials of construction, design conditions, automation, instrumentation, safety systems, utility consumption, supply boundaries, erection and commissioning responsibilities.",
        "Also check what is excluded. Civil foundations, buildings, electrical cabling, transformers, water systems, laboratory equipment, fire protection, gas storage, product dispatch facilities, taxes, freight, operator training and initial spares may be treated differently by different vendors.",
      ],
      bullets: [
        "Process flow diagram and equipment list with capacities.",
        "Technical datasheets, design pressure and material specifications.",
        "Guaranteed parameters and the exact conditions under which they apply.",
        "Utility consumption and operating consumables.",
        "Scope split for engineering, supply, erection, commissioning and testing.",
        "Warranty period, response time, spares and after-sales service.",
        "Payment milestones, delivery schedule, exclusions and liquidated-damages terms where agreed.",
      ],
    },
    {
      heading: "Questions to ask a CBG technology supplier",
      paragraphs: [
        "Ask the supplier to explain how the proposed process responds to changes in feedstock quality, how process stability is monitored, what operating data will be handed over and what support is available during start-up. Request references for comparable feedstock and capacity, and independently verify the relevance of those references.",
        "Performance guarantees should be written precisely. They should identify the feedstock basis, sampling method, operating period, measurement method, product quality, exclusions and remedies. Avoid relying on verbal assurances or headline production numbers.",
      ],
    },
    {
      heading: "How Compliance Mate helps with technical comparison",
      paragraphs: [
        "Within an agreed scope, Compliance Mate can help prepare a common enquiry specification, organise technical and commercial comparison tables, list vendor clarifications, review scope gaps and align machinery information with the DPR and project cost estimate.",
        "The final technology and supplier decision remains with the project owner after technical, commercial, legal and reference checks. Our objective is to help you ask the right questions before committing funds.",
      ],
    },
  ],
  takeaways: [
    "Compare quotations using one common design basis and scope.",
    "Check battery limits, utilities and exclusions—not only the equipment price.",
    "Get performance parameters and test conditions recorded in writing.",
    "Verify supplier references, service capability, warranty and spares support.",
  ],
  faqs: [
    {
      q: "Should I choose a CBG machinery supplier only on the basis of price?",
      a: "No. Compare process suitability, scope completeness, equipment specifications, utilities, guarantees, delivery, commissioning, warranty and service support. A low initial price may exclude important project packages.",
    },
    {
      q: "Can one technology handle every type of biomass?",
      a: "No single process configuration should be assumed suitable for every feedstock. Material characteristics and process requirements must be evaluated before finalising the design.",
    },
    {
      q: "What is a battery limit in a CBG plant quotation?",
      a: "It defines the physical and functional boundary of a supplier's scope—what equipment, piping, cabling, controls and services are included and where responsibility transfers to another package or contractor.",
    },
    {
      q: "Can Compliance Mate compare quotations from different suppliers?",
      a: "We can support a structured technical and commercial comparison under an agreed scope, identify differences and prepare clarification points. Final supplier selection and contract approval remain with the project owner.",
    },
    {
      q: "What documents should I obtain before placing an order?",
      a: "At minimum, review the final technical offer, scope of supply, equipment list, drawings, utility list, performance guarantees and test conditions, delivery schedule, payment terms, warranty, exclusions and contract conditions.",
    },
  ],
  chart: {
    title: "What to evaluate in a supplier proposal",
    subtitle:
      "Illustrative evaluation weights for a procurement discussion—not a universal scoring standard.",
    type: "vendor",
    pie: [
      { name: "Process suitability", value: 25 },
      { name: "Scope completeness", value: 20 },
      { name: "Performance & quality", value: 20 },
      { name: "Service & warranty", value: 15 },
      { name: "Commercial terms", value: 12 },
      { name: "Delivery schedule", value: 8 },
    ],
    bars: [
      { name: "Process fit", value: 25 },
      { name: "Scope", value: 20 },
      { name: "Performance", value: 20 },
      { name: "Service", value: 15 },
      { name: "Commercial", value: 12 },
      { name: "Delivery", value: 8 },
    ],
    note: "Adjust evaluation criteria and weights to the project's risk profile, feedstock, process configuration and procurement strategy.",
  },
};

export default function CbgTechnologyVendorSelectionBlog() {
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