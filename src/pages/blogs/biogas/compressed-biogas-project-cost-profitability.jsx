import React from "react";
import StickyContactForm from "../../../components/stickyForm";

const article = {
  slug: "cbg-project-cost-profitability",
  category: "Investment & returns",
  readTime: "12 min read",
  title:
    "CBG Plant Project Cost and Profitability: What Investors Must Calculate Before Committing Funds",
  excerpt:
    "Understand CAPEX, operating cost, working capital, revenue assumptions, debt servicing and sensitivity analysis before evaluating a CBG investment.",
  hero: "A headline project cost is not a financial feasibility study.",
  problem:
    "Investors are often shown a single project-cost figure or an attractive revenue estimate without a transparent breakdown of land development, civil works, process equipment, utilities, feedstock, manpower, logistics, financing, statutory costs and contingencies.",
  solution:
    "Compliance Mate helps prepare a project-specific cost framework and bankable DPR inputs so promoters and lenders can review the assumptions, risks and funding requirement in a structured way.",
  sections: [
    {
      heading: "Understand the full project cost",
      paragraphs: [
        "A CBG project's capital cost depends on capacity, feedstock, process configuration, site conditions, technology, equipment specifications, civil scope, utilities, storage, gas compression, bottling or evacuation arrangements, safety systems and implementation schedule.",
        "A complete estimate should clearly state what is included and excluded. Land purchase, land development, boundary wall, internal roads, drainage, electrical infrastructure, water systems, laboratory, fire and safety systems, pre-operative expenses, taxes, duties, interest during construction and contingency can materially change the funding requirement.",
      ],
      bullets: [
        "Land, site development and approach-road requirements.",
        "Civil and structural works, foundations and process buildings.",
        "Feedstock receiving, storage, pre-treatment and feeding systems.",
        "Digesters, gas holders, gas cleaning, upgrading and compression.",
        "Electricals, instrumentation, automation, utilities and safety systems.",
        "Digestate handling, manure processing, wastewater management and pollution control.",
        "Engineering, erection, commissioning, approvals, contingency and working capital.",
      ],
    },
    {
      heading: "Separate revenue assumptions from guaranteed revenue",
      paragraphs: [
        "Potential revenue may include sale of CBG and sale or utilisation of digestate-derived products, subject to quality, applicable standards, market access and commercial arrangements. Do not assume that every by-product will automatically find a buyer at a fixed price.",
        "CBG offtake arrangements, applicable specifications, pricing terms, transportation, metering, connectivity and payment conditions must be checked against the actual buyer and current scheme or contract documents.",
      ],
    },
    {
      heading: "What a serious financial model should contain",
      paragraphs: [
        "A bankable project model should connect technical production assumptions to cash flow. It should show installed capacity, operating days, planned utilisation, feedstock consumption, gas production assumptions, process losses, auxiliary power, water, manpower, maintenance, transport, insurance, working capital, debt repayment and taxes.",
      ],
      bullets: [
        "Base, conservative and downside operating scenarios.",
        "Feedstock cost escalation and supply interruption sensitivity.",
        "Plant availability, ramp-up period and annual maintenance assumptions.",
        "CBG sale price, offtake volume and payment-cycle assumptions.",
        "Digestate handling and realistic sales or utilisation assumptions.",
        "Debt-equity mix, interest, moratorium, repayment and debt-service coverage.",
        "Break-even analysis, cash-flow statement and sensitivity analysis.",
      ],
    },
    {
      heading: "How Compliance Mate supports investor and lender discussions",
      paragraphs: [
        "We help organise technical and commercial inputs into a DPR structure, identify missing quotations and assumptions, prepare project-cost heads, coordinate technical information and support the promoter's documentation process for lender review.",
        "A DPR is a decision document—not a promise of loan sanction, subsidy, production, profit or a particular payback period. Banks and investors conduct their own appraisal and may request revisions or additional security.",
      ],
    },
  ],
  takeaways: [
    "Compare quotations on identical scope and technical specifications.",
    "Include working capital and construction-period funding.",
    "Stress-test feedstock cost, production, uptime and selling price.",
    "Treat subsidy and incentives only according to current eligibility and approval.",
  ],
  faqs: [
    {
      q: "What is the cost of setting up a CBG plant in India?",
      a: "There is no single reliable cost for every capacity. Cost depends on feedstock, process route, land and civil scope, equipment specifications, utilities, pollution-control systems, logistics and site conditions. A project-specific estimate should define inclusions and exclusions.",
    },
    {
      q: "Is a 5 TPD CBG plant more profitable than a 10 TPD plant?",
      a: "Not automatically. Scale can change unit costs, but feedstock availability, delivered cost, plant utilisation, process performance, financing, offtake and local logistics determine project economics.",
    },
    {
      q: "Can a bankable DPR guarantee a bank loan?",
      a: "No. A DPR supports appraisal but the lender independently assesses promoter credentials, equity, security, project viability, compliance, cash flows and its credit policy.",
    },
    {
      q: "Should I include subsidy in my project viability calculation?",
      a: "Prepare a base case that is viable without assuming an unapproved incentive. Show eligible incentives separately and include them only after checking the current scheme, applicant category, project conditions and approval status.",
    },
    {
      q: "Can Compliance Mate prepare a project report for my proposed capacity?",
      a: "We can prepare or coordinate a DPR and supporting project documentation under an agreed scope, based on verified promoter, site, feedstock, technical, vendor and financial inputs.",
    },
  ],
  chart: {
    title: "Illustrative project-cost allocation",
    subtitle:
      "Example percentage split for explaining cost heads. It is not a vendor quotation or a benchmark for every plant.",
    type: "cost",
    pie: [
      { name: "Process equipment", value: 38 },
      { name: "Civil & site works", value: 22 },
      { name: "Utilities & electrical", value: 12 },
      { name: "Pollution control & digestate", value: 10 },
      { name: "Engineering & commissioning", value: 8 },
      { name: "Contingency & pre-op", value: 10 },
    ],
    bars: [
      { name: "Process", value: 38 },
      { name: "Civil/site", value: 22 },
      { name: "Utilities", value: 12 },
      { name: "Env./digestate", value: 10 },
      { name: "Engg./commission", value: 8 },
      { name: "Other", value: 10 },
    ],
    note: "Replace this sample allocation with a detailed BOQ and comparable vendor quotations for the actual site.",
  },
};

export default function CbgProjectCostProfitabilityBlog() {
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