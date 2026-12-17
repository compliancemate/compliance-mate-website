import React from "react";
import StickyContactForm from "../../../components/stickyForm";

const article = {
  slug: "cbg-project-execution",
  category: "Project execution",
  readTime: "10 min read",
  title:
    "From CBG DPR to Commissioning: How to Execute a Project Without Losing Time Between Vendors",
  excerpt:
    "A practical guide to turning a project concept into a coordinated execution plan covering engineering, procurement, construction, compliance and commissioning.",
  hero: "A plant is not delivered by a report alone. It needs coordinated decisions and accountable interfaces.",
  problem:
    "Projects can stall when the DPR, vendor quotations, civil drawings, equipment specifications, approval applications and construction schedule are prepared independently. Scope gaps, unclear battery limits and late design changes can increase cost and delay commissioning.",
  solution:
    "Compliance Mate helps establish a clear project roadmap, align the agreed technical and compliance deliverables, and coordinate information between the promoter, consultants, vendors, contractors, lenders and authorities.",
  sections: [
    {
      heading: "The project lifecycle: from concept to operations",
      paragraphs: [
        "A CBG plant typically moves through concept validation, site and feedstock due diligence, feasibility, DPR and financing, engineering, approvals, procurement, civil and mechanical works, installation, testing, commissioning and stabilisation. Actual sequencing depends on the project and the statutory requirements.",
        "The most effective schedule identifies dependencies. For example, equipment foundations depend on approved equipment loads and drawings; electrical design depends on connected loads and plant layout; environmental submissions depend on process and site information; and commissioning depends on safety checks, trained operators and completed systems.",
      ],
    },
    {
      heading: "What should be defined before issuing purchase orders?",
      paragraphs: [
        "Before major procurement, define the process scope, design basis, guaranteed and non-guaranteed parameters, feedstock assumptions, battery limits, utility requirements, civil interfaces, instrumentation, automation, safety provisions, documentation and acceptance criteria.",
      ],
      bullets: [
        "Technical specifications and scope of supply for each package.",
        "Equipment datasheets, layout, foundation loads and utility consumption.",
        "Inlet feedstock characteristics and operating envelope.",
        "Gas quality and product delivery interface requirements.",
        "Electrical, instrumentation, control and emergency shutdown interfaces.",
        "Warranty, spares, service support, training and performance-test protocol.",
        "Exclusions, taxes, freight, erection, commissioning and payment milestones.",
      ],
    },
    {
      heading: "How to prevent the 'everyone is waiting for someone' problem",
      paragraphs: [
        "Use a single project action register. Each item should have an owner, due date, dependency, status and evidence of closure. Maintain a document register for drawings, revisions, approvals, vendor submittals, meeting decisions and site instructions.",
        "A weekly review should focus on blockers, not just percentage-complete claims. The promoter should know which decision is pending, what it affects and what information is required to close it.",
      ],
      bullets: [
        "One agreed project scope and responsibility matrix.",
        "A master schedule with engineering, approvals, procurement and construction interfaces.",
        "A document register with revision control.",
        "A query and decision log with accountable owners.",
        "A procurement comparison based on common technical scope.",
        "A commissioning-readiness checklist and handover records.",
      ],
    },
    {
      heading: "How Compliance Mate supports project coordination",
      paragraphs: [
        "Depending on the engagement, Compliance Mate can support DPR and project planning, technical and vendor coordination, project-cost review, approval documentation, milestone tracking and commissioning-readiness coordination. The exact scope, deliverables, site responsibilities and exclusions should be agreed in writing before work begins.",
        "We aim to keep the promoter informed with clear next steps and documented decisions. We do not claim that every delay can be eliminated: vendor lead times, site conditions, lender decisions and government processing remain external dependencies.",
      ],
    },
  ],
  takeaways: [
    "Freeze the design basis and package interfaces before procurement.",
    "Compare vendors against the same scope and specifications.",
    "Track every critical action with an owner and due date.",
    "Plan commissioning, training, spares and operating records before construction ends.",
  ],
  faqs: [
    {
      q: "Can Compliance Mate execute the complete CBG plant on a turnkey basis?",
      a: "The available project support and execution scope should be confirmed for each project. We can discuss end-to-end project planning and coordination requirements, then define the EPC, vendor, contractor and owner responsibilities in a written scope.",
    },
    {
      q: "Can you review quotations from multiple CBG machinery suppliers?",
      a: "Yes, within an agreed technical review scope. Quotations should be compared on process capacity, feedstock basis, equipment specifications, battery limits, utilities, civil interfaces, erection, commissioning, warranty and exclusions—not only on price.",
    },
    {
      q: "What is the difference between a DPR and an execution plan?",
      a: "A DPR assesses and documents the proposed project's technical and financial basis. An execution plan converts the approved scope into activities, responsibilities, dependencies, procurement packages, schedule, controls and commissioning steps.",
    },
    {
      q: "Can you help if my project is already delayed?",
      a: "We can review available documents, identify open technical and compliance issues, prepare an action register and recommend a recovery sequence. The ability to recover time depends on the causes, contract position, vendor status and site conditions.",
    },
    {
      q: "What information is needed to review an existing CBG project?",
      a: "Share the current DPR, site details, feedstock plan, vendor quotations or purchase orders, layout and process flow, approval status, project schedule, pending issues and the outcomes you need. Sensitive commercial documents can be shared through an appropriate secure channel.",
    },
  ],
  chart: {
    title: "Illustrative project execution effort",
    subtitle:
      "Example distribution of coordination effort across workstreams. It is not a universal schedule or cost split.",
    type: "execution",
    pie: [
      { name: "Engineering & design", value: 22 },
      { name: "Approvals & documentation", value: 18 },
      { name: "Procurement", value: 20 },
      { name: "Civil & installation", value: 25 },
      { name: "Testing & commissioning", value: 15 },
    ],
    bars: [
      { name: "Engineering", value: 22 },
      { name: "Approvals", value: 18 },
      { name: "Procurement", value: 20 },
      { name: "Civil/install", value: 25 },
      { name: "Commissioning", value: 15 },
    ],
    note: "Actual project sequencing and effort depend on site readiness, technology, vendor scope and authority requirements.",
  },
};

export default function CbgProjectExecutionBlog() {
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