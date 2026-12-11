import React from "react";
import StickyContactForm from "../../../components/stickyForm";

const article = {
  slug: "cbg-feedstock-selection",
  category: "Feedstock strategy",
  readTime: "10 min read",
  title:
    "Choosing the Right Feedstock for a CBG Plant: Availability, Cost and Supply Security",
  excerpt:
    "A plant is only as dependable as its feedstock system. Learn how to assess agricultural residue, Napier grass, cattle dung, press mud and organic waste before finalising capacity.",
  hero: "The right feedstock strategy protects plant utilisation, operating cost and project credibility.",
  problem:
    "Promoters often estimate production from an annual biomass figure without checking seasonal availability, moisture, contamination, competing demand, collection losses, transport distance or delivered cost. A large theoretical resource does not automatically mean a reliable daily supply.",
  solution:
    "Compliance Mate helps structure a feedstock assessment around evidence: source mapping, quantity verification, seasonal patterns, sampling, logistics, storage, supply arrangements and process suitability.",
  sections: [
    {
      heading: "Feedstock options commonly evaluated for CBG",
      paragraphs: [
        "CBG can be produced from suitable biodegradable organic materials through anaerobic digestion. Commonly assessed inputs include cattle dung, agricultural residues, energy crops such as Napier grass, press mud and segregated organic waste. Each material behaves differently in digestion and requires a suitable pre-treatment and process design.",
        "The most suitable mix depends on local availability, biochemical characteristics, collection cost, contamination, water balance, digestate management and the selected technology. There is no universal feedstock recipe that is best for every site.",
      ],
      bullets: [
        "Cattle dung: may support digestion stability and local rural supply chains; assess collection radius and consistency.",
        "Napier and other energy crops: evaluate land, irrigation, yield, harvesting cycle, chopping and transport cost.",
        "Agricultural residues: assess seasonal supply, storage, particle size, pre-treatment and competing uses.",
        "Press mud: assess sugar-mill availability, seasonality, moisture, handling and any process-specific constraints.",
        "Municipal or food waste: verify segregation, contamination, collection permissions and pre-processing requirements.",
      ],
    },
    {
      heading: "Build a delivered-feedstock cost—not just a farm-gate price",
      paragraphs: [
        "A realistic feedstock model should include purchase price, harvesting or collection, loading, transport, unloading, storage, pre-treatment, handling losses and quality-related variation. If a material is available free at source, it may still carry a significant delivered cost.",
        "For each supplier or source cluster, record the expected quantity by month, distance, vehicle type, road conditions, moisture range, supply commitment and alternative buyers. Verify these inputs before using them in a DPR.",
      ],
    },
    {
      heading: "How to test whether the supply can support the proposed capacity",
      paragraphs: [
        "Start with a source-wise inventory and map each source to the plant location. Then check daily and monthly quantities, seasonal lows, competing demand and practical collection constraints. Representative sampling and laboratory testing should be planned for feedstocks whose composition can materially affect process design.",
      ],
      bullets: [
        "Prepare a source register with supplier, location, material, quantity and season.",
        "Map collection routes and estimate transport time and delivered cost.",
        "Record moisture, total solids, volatile solids and other parameters relevant to the selected process.",
        "Assess storage requirements and deterioration risks.",
        "Create a conservative supply case and a disruption contingency.",
        "Match the plant's feed system and digester design to the actual feedstock mix.",
      ],
    },
    {
      heading: "How Compliance Mate helps",
      paragraphs: [
        "We help promoters structure feedstock due diligence, compare candidate materials, identify missing data and translate the verified supply picture into capacity and project-planning assumptions. Where required, the work may include coordination for sampling, laboratory analysis, supplier discussions, logistics estimates and feedstock planning in the DPR.",
        "The objective is not to promise a gas yield from a generic table. It is to establish a defensible project basis using local and material-specific information.",
      ],
    },
  ],
  takeaways: [
    "Confirm year-round supply, not just peak-season availability.",
    "Calculate delivered cost including collection, transport and storage.",
    "Use representative laboratory data for process and yield assumptions.",
    "Keep a contingency for supplier failure and seasonal shortages.",
  ],
  faqs: [
    {
      q: "Which feedstock is best for a CBG plant?",
      a: "There is no single best feedstock for every project. The choice depends on local supply, delivered cost, composition, seasonality, logistics, digestion characteristics and digestate management.",
    },
    {
      q: "Can Napier grass be used for a commercial CBG plant?",
      a: "Napier grass can be considered as an energy crop, but feasibility depends on local agronomy, yield, irrigation, harvesting, chopping, transport, storage and actual digestion performance. Site-specific assumptions and testing are important.",
    },
    {
      q: "Can cattle dung and agricultural residue be mixed?",
      a: "Co-digestion may be considered where the process design supports the selected mix. The proportions should be based on material characteristics, process requirements and testing—not a fixed universal ratio.",
    },
    {
      q: "How much feedstock is needed for a 5 TPD or 10 TPD CBG plant?",
      a: "The required quantity varies substantially by feedstock composition, moisture, volatile solids, biodegradability, process efficiency and operating conditions. A reliable estimate requires material-specific data and process calculations.",
    },
    {
      q: "Does Compliance Mate arrange feedstock supply?",
      a: "We can support feedstock mapping, supplier identification and supply-planning discussions as part of an agreed scope. Actual supply contracts and performance remain subject to verification and agreement between the parties.",
    },
  ],
  chart: {
    title: "Illustrative feedstock mix for a planning exercise",
    subtitle:
      "Example only—not a recommended recipe or a gas-yield guarantee. Adjust the mix after testing and process review.",
    type: "feedstock",
    pie: [
      { name: "Agricultural residue", value: 40 },
      { name: "Napier / energy crop", value: 30 },
      { name: "Cattle dung", value: 20 },
      { name: "Other organics", value: 10 },
    ],
    bars: [
      { name: "Agri residue", value: 40 },
      { name: "Napier", value: 30 },
      { name: "Cattle dung", value: 20 },
      { name: "Other organics", value: 10 },
    ],
    note: "Percentages are illustrative mass shares for the visual only. Actual process suitability must be assessed by qualified technical personnel.",
  },
};

export default function CbgFeedstockSelectionBlog() {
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