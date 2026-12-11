import React from "react";
import StickyContactForm from "../../../components/stickyForm";

const article = {
  slug: "cbg-digestate-byproduct-operations",
  category: "Operations & by-products",
  readTime: "9 min read",
  title:
    "CBG Plant Digestate Management: Turning a By-product into a Planned Revenue and Compliance Stream",
  excerpt:
    "Understand digestate handling, solid-liquid separation, storage, quality testing, utilisation and the commercial checks required before projecting by-product income.",
  hero: "A CBG plant's operating plan must account for the material leaving the digester—not only the gas being produced.",
  problem:
    "Project proposals sometimes focus heavily on CBG output while giving limited attention to digestate quantity, storage, treatment, quality, transport, land application and market demand. Poor planning can create operating bottlenecks, extra cost and compliance concerns.",
  solution:
    "Compliance Mate helps include digestate and residual-stream management in the project planning and DPR discussion, with clear assumptions for handling, infrastructure, testing, utilisation and commercial validation.",
  sections: [
    {
      heading: "What is digestate and why does it matter?",
      paragraphs: [
        "Digestate is the material remaining after anaerobic digestion. Its characteristics depend on the feedstock mix, process conditions, water addition, separation and any downstream treatment. It may contain liquid and solid fractions and should be characterised before deciding how it will be stored, transported or used.",
        "Digestate is not automatically a finished, marketable fertiliser. Its suitability for a particular use or sale depends on applicable quality requirements, testing, processing, labelling and regulatory provisions. The project should identify the relevant standards and permissions before making commercial claims.",
      ],
    },
    {
      heading: "Plan the complete digestate handling chain",
      paragraphs: [
        "The plant layout should identify where digestate exits the process, how it is transferred, whether solid-liquid separation is proposed, where each fraction is stored and how it will be dispatched or utilised. Storage capacity should account for production rates, seasonal demand, weather and transport availability.",
        "The water balance and wastewater management plan should be integrated with digestate handling. Any liquid recycle or treatment system must be designed for the actual stream characteristics and operating conditions.",
      ],
      bullets: [
        "Estimate digestate generation using the process mass balance.",
        "Characterise the material and determine whether separation or treatment is needed.",
        "Provide suitable tanks, storage areas, drainage and handling equipment.",
        "Plan odour, leachate, stormwater and spill management.",
        "Identify end users, application areas, transport and seasonal demand.",
        "Maintain testing, dispatch, utilisation and compliance records.",
      ],
    },
    {
      heading: "Do not overstate digestate revenue in the DPR",
      paragraphs: [
        "A realistic financial model should distinguish between confirmed offtake, potential local utilisation and unverified market assumptions. Consider product quality, processing cost, packaging, transport, storage, buyer acceptance, seasonal demand and any applicable product standards.",
        "If there is no confirmed buyer or compliant product pathway, use a conservative assumption and clearly state the cost of handling and disposal or utilisation. This is more credible than presenting all digestate as guaranteed revenue.",
      ],
    },
    {
      heading: "How Compliance Mate includes by-product planning",
      paragraphs: [
        "As part of an agreed project scope, Compliance Mate can help identify digestate-related information gaps, include handling infrastructure and cost heads in the DPR, coordinate relevant technical inputs and help the promoter list testing, utilisation and market-validation actions.",
        "The actual treatment design, product certification, agronomic recommendation and statutory interpretation should be provided or verified by the relevant qualified specialists and authorities.",
      ],
    },
  ],
  takeaways: [
    "Include digestate quantity and handling in the process mass balance.",
    "Plan storage, separation, treatment and transport before finalising the layout.",
    "Test product quality and verify applicable standards before marketing it.",
    "Use conservative revenue assumptions unless buyers and product pathways are validated.",
  ],
  faqs: [
    {
      q: "Can digestate from a CBG plant be sold as organic fertiliser?",
      a: "Not automatically. Product classification, quality, processing, testing, standards, labelling and applicable regulatory requirements must be checked for the specific material and intended sale.",
    },
    {
      q: "Does every CBG plant need solid-liquid separation?",
      a: "The requirement depends on the feedstock, process design, digestate characteristics, storage and end-use strategy. It should be decided through the project mass balance and technical design.",
    },
    {
      q: "Can liquid digestate be reused in the plant?",
      a: "Some process configurations may use a liquid recycle stream, but suitability depends on its characteristics, process requirements, water balance and operating controls. It should be evaluated by the process designer.",
    },
    {
      q: "Should digestate income be included in the project report?",
      a: "It may be included where there is a defensible product pathway and realistic pricing evidence. The DPR should also show processing, storage, transport and marketing costs and include a conservative case where sales are uncertain.",
    },
    {
      q: "Can Compliance Mate help plan digestate management?",
      a: "We can help incorporate digestate handling and related cost assumptions into project planning and coordinate the required technical and compliance inputs under an agreed scope.",
    },
  ],
  chart: {
    title: "Digestate management workstream allocation",
    subtitle:
      "Illustrative planning split for discussion. Actual quantities and costs must come from a process mass balance and site-specific design.",
    type: "digestate",
    pie: [
      { name: "Handling & transfer", value: 15 },
      { name: "Separation / treatment", value: 25 },
      { name: "Storage infrastructure", value: 20 },
      { name: "Testing & quality", value: 10 },
      { name: "Transport & utilisation", value: 20 },
      { name: "Records & monitoring", value: 10 },
    ],
    bars: [
      { name: "Handling", value: 15 },
      { name: "Treatment", value: 25 },
      { name: "Storage", value: 20 },
      { name: "Testing", value: 10 },
      { name: "Utilisation", value: 20 },
      { name: "Monitoring", value: 10 },
    ],
    note: "This is a conceptual allocation of planning attention, not a digestate composition, mass balance, cost estimate or product-yield prediction.",
  },
};

export default function CbgDigestateByproductOperationsBlog() {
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