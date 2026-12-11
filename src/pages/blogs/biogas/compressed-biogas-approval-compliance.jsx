import React from "react";
import StickyContactForm from "../../../components/stickyForm";

const article = {
  slug: "cbg-approvals-compliance",
  category: "Licences & compliance",
  readTime: "11 min read",
  title:
    "CBG Plant Registrations, Licences and Environmental Compliance: A Practical Approval Roadmap",
  excerpt:
    "Understand why approvals should be planned alongside engineering, land development, finance and procurement—not left until the end.",
  hero: "A project schedule is incomplete until its approval responsibilities and dependencies are mapped.",
  problem:
    "Promoters may receive conflicting advice about registrations, consents, land documents, factory requirements, fire safety, pressure systems and environmental controls. Missing one dependency can lead to redesign, delayed submissions, additional cost or difficulty during commissioning.",
  solution:
    "Compliance Mate helps prepare a location- and process-specific approval matrix, identify the likely authorities and documents, coordinate application preparation and track the agreed compliance workstream.",
  sections: [
    {
      heading: "Start with the site, process and feedstock",
      paragraphs: [
        "There is no single universal approval checklist for every CBG plant. Requirements can vary by state, local authority, land classification, feedstock, wastewater generation, air emissions, installed equipment, storage and pressure systems, manpower and project configuration.",
        "The first step is to establish the exact project profile: site coordinates and land documents, process flow, capacity, feedstock types, water balance, wastewater characteristics, emissions sources, equipment list, gas storage and compression details, and proposed product dispatch method.",
      ],
    },
    {
      heading: "Registrations and approvals that may need assessment",
      paragraphs: [
        "The following are common workstreams to screen. Their applicability, sequence, forms and competent authority must be confirmed for the specific project and current rules.",
      ],
      bullets: [
        "Entity and business registrations, land-use and local development permissions.",
        "GOBARdhan registration where applicable to the project and intended benefits or workflows.",
        "Consent to Establish and Consent to Operate or other applicable permissions from the State Pollution Control Board / Pollution Control Committee.",
        "Environmental permissions or clearances, if triggered by the project's actual category, feedstock, process and site.",
        "Factory plan approval and factory licence, where applicable under the relevant state and law.",
        "Fire and emergency safety approvals, electrical approvals and building permissions as applicable.",
        "PESO or other competent-authority requirements for applicable pressure vessels, storage, handling or transport systems.",
        "Groundwater abstraction, water supply, wastewater, boiler, labour and other utility or operational permissions where applicable.",
        "Product quality, metering, pipeline connectivity, transport and offtake requirements based on the chosen sales route.",
      ],
    },
    {
      heading: "Environmental planning is an engineering task too",
      paragraphs: [
        "Environmental compliance should be reflected in the plant layout and process design. Wastewater generation and treatment, stormwater segregation, odour control, digestate storage and utilisation, solid waste handling, air emissions, noise, greenbelt and emergency response should be addressed early.",
        "CPCB has published environmental guidance for CBG/Bio-CNG plants. The relevant State Board's current categorisation, consent conditions and directions should be checked for the specific project. A categorisation reference does not replace project-specific legal review.",
      ],
    },
    {
      heading: "How Compliance Mate reduces avoidable approval delays",
      paragraphs: [
        "We work from a project-specific document checklist and responsibility matrix. The promoter can see which information is required, who is responsible for it, which drawings or reports are pending and what submission or response is due next.",
        "We focus on consistency between the DPR, process flow, site plan, equipment details, water balance, pollution-control proposal and statutory applications. This helps reduce avoidable mismatches and repeated corrections. Final decisions and processing timelines remain with the relevant authorities.",
      ],
      bullets: [
        "Initial approval applicability screening.",
        "Document and drawing checklist.",
        "Coordination of technical inputs for applications.",
        "Submission tracking and query-response coordination within agreed scope.",
        "Pre-commissioning compliance checklist and record organisation.",
      ],
    },
  ],
  takeaways: [
    "Confirm the applicable requirements with the relevant authorities before construction.",
    "Keep DPR, layout, process flow and statutory applications technically consistent.",
    "Do not assume every approval applies—or that none applies—without project screening.",
    "Plan pollution control, digestate and safety systems at the design stage.",
  ],
  faqs: [
    {
      q: "Is GOBARdhan registration required for every CBG plant?",
      a: "Registration and its consequences should be checked against the current portal rules, scheme workflows and the benefits or support being sought. The official portal describes registration for entities operating or intending to set up biogas/CBG plants and links registration to access to certain government support. Confirm the current CBG registration route before applying.",
    },
    {
      q: "Does every CBG plant need Consent to Establish and Consent to Operate?",
      a: "The applicable consent requirements should be confirmed with the relevant State Pollution Control Board or Pollution Control Committee based on the project's location, process, feedstock, wastewater and current categorisation and directions.",
    },
    {
      q: "Is Environmental Clearance mandatory for a CBG plant?",
      a: "Do not assume a blanket answer. Applicability depends on the project configuration and the prevailing legal framework. A project-specific screening should be completed with the competent authority and qualified environmental professional.",
    },
    {
      q: "Will Compliance Mate guarantee approval within a fixed number of days?",
      a: "No. Authority review, site conditions, completeness of documents and statutory procedures affect processing time. We can help organise submissions, track agreed actions and coordinate responses, but cannot control or guarantee government decisions or timelines.",
    },
    {
      q: "Can you manage approvals in states outside Uttar Pradesh?",
      a: "Compliance and approval support can be scoped for projects across India. The applicable state rules, local authority requirements, site information and specialist inputs must be reviewed for each location.",
    },
  ],
  chart: {
    title: "Typical approval workstream tracker",
    subtitle:
      "Illustrative planning stages. This is not a fixed statutory sequence; some workstreams run in parallel.",
    type: "approvals",
    pie: [
      { name: "Site & land review", value: 15 },
      { name: "Environmental screening", value: 20 },
      { name: "Technical documents", value: 25 },
      { name: "Safety & factory", value: 20 },
      { name: "Utility & market", value: 20 },
    ],
    bars: [
      { name: "Site/land", value: 15 },
      { name: "Environment", value: 20 },
      { name: "Technical", value: 25 },
      { name: "Safety/factory", value: 20 },
      { name: "Utility/market", value: 20 },
    ],
    note: "Percentages are illustrative effort-planning weights, not approval durations or legal requirements.",
  },
};

export default function CbgApprovalsComplianceBlog() {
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