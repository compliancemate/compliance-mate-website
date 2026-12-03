import React from 'react';
import StickyContactForm from '../../../components/stickyForm.jsx';
import marketCover from '../../../assets/usedoil/usedOilRecyclingMarketImage.png';

const sections = [
  {
    "title": "Size the supply your plant can actually secure",
    "text": "Map fleet depots, workshops, industrial plants and registered collection agents within a practical transport radius. Ask for monthly dispatch records, delivered rates and representative samples. Check which volumes are already committed, how quality changes across suppliers and who bears the cost of rejected loads. Size capacity using accepted tonnes per month."
  },
  {
    "title": "Qualify buyers before committing to machinery",
    "text": "Speak to lubricant blenders and other prospective buyers about acceptable grades, testing, trial orders, minimum lot sizes and payment terms. Obtain feedback on representative trial output where possible. Compare offers on net realisation after freight, discounts and expected rejection costs."
  },
  {
    "title": "Build a cash-flow model around saleable output",
    "text": "Estimate revenue using saleable output by grade and the net selling price for each grade. Compare that with feedstock, freight, utilities, consumables, residue management and overhead. Account for inventory, supplier payment terms and buyer credit. Stress-test lower yields, higher feedstock costs and slower collections, both individually and together."
  },
  {
    "title": "Assess EPR certificates separately",
    "text": "Under the 2023 notified schedule, the prescribed target for covered base-oil and lubricating-oil producers is 20% in FY 2026–27 and FY 2027–28, and 40% in FY 2028–29 and FY 2029–30, referenced to applicable sales or imports two financial years earlier. This schedule describes regulatory obligations. Estimate certificate revenue separately using eligible output and buyer evidence, then test whether the project can cover costs and service debt with zero certificate income."
  },
  {
    "title": "How Compliance Mate supports restart or diversification",
    "text": "We help compare locations and capacities using supplier quotes, sample results, buyer feedback and existing infrastructure. The review identifies which assumptions still need evidence, where spending can be staged, and which approvals could affect the timetable. Use the findings to decide whether to proceed, reduce initial capacity or defer the investment."
  }
];

const pitfalls = [
  {
    "title": "Cheap oil that costs more to process",
    "text": "Compare cost per accepted tonne and the saleable yield of each feedstock stream. Freight, water, sediment and rejected loads can change the economics."
  },
  {
    "title": "Counting verbal interest as confirmed offtake",
    "text": "Record the buyer specification, trial requirements, expected monthly volume, delivery point and payment terms separately."
  },
  {
    "title": "Relying on one supplier or buyer",
    "text": "Identify alternatives and model the impact if your largest counterparty stops supplying or buying."
  },
  {
    "title": "Budgeting for gross margins and overlooking cash",
    "text": "Compare supplier payment timing with inventory days and buyer credit, especially during the initial ramp-up."
  }
];

const faqs = [
  [
    "Who buys re-refined base oil?",
    "Start with lubricant blenders and buyers that can use your specific grade. Confirm qualification criteria and request sample feedback before treating enquiries as orders."
  ],
  [
    "How do I estimate feedstock availability near my site?",
    "Build a supplier list, request historical dispatches and sample batches, and adjust volumes for competing commitments, rejects and freight."
  ],
  [
    "What should I use as the selling price in my DPR?",
    "Use recent written buyer indications for the intended grade, delivery basis and payment terms. Set a conservative price scenario and document the date and source of each quotation."
  ],
  [
    "Which site should I choose for the plant?",
    "Compare delivered feedstock cost, access to buyers, utilities, storage and suitability for applicable approvals. A lower land price can be offset by longer freight routes or extra infrastructure."
  ],
  [
    "Can I count on EPR certificate income?",
    "Check eligibility under the applicable portal rules and confirm likely buyers and payment terms. Use a zero-certificate-income scenario when testing viability."
  ],
  [
    "How do I estimate working capital?",
    "Map how long cash is tied up in feedstock, finished goods and customer receivables, then account for supplier credit. Include extra headroom for ramp-up and rejected batches."
  ],
  [
    "Can Compliance Mate review an existing project proposal?",
    "Yes. Share the proposed location, capacity, machinery quotations and any supplier or buyer evidence. We can identify assumptions that need checking before the investment decision."
  ],
  [
    "What do I need for an initial market review?",
    "Share your proposed site or supply region, target processing capacity, potential suppliers, available sample data and intended product or buyers."
  ]
];

export default function UsedOilMarket() {
  return (
    <div className="bg-slate-50 text-dark-blue">
      <div className="mx-auto grid max-w-[1440px] items-start gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-12 xl:grid-cols-[minmax(0,1fr)_380px]">
        <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 xl:p-12">
          <a href="/blogs/used-oil" className="text-sm font-semibold text-primary-blue hover:underline">
            Back to Used Oil blogs
          </a>
          <header className="mt-5">
            <p className="inline-flex rounded-full bg-lime-50 px-3 py-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
              Used Oil Recycling
            </p>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">
              India’s Used Oil Recycling Market
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-700">
              A bankable used oil recycling project starts with feedstock you can secure, a buyer for the grade you can produce, and cash flow that holds up when prices or yields move. Use this guide to test those assumptions before committing to a site or machinery.
            </p>
            <a href="#used-oil-enquiry" className="mt-5 inline-flex rounded-lg bg-primary-blue px-5 py-3 text-sm font-semibold text-white">
              Request a project review
            </a>
            <img
              src={marketCover}
              alt=""
              width={1672}
              height={941}
              decoding="async"
              className="mt-6 block h-auto w-full rounded-2xl"
            />
          </header>

          <section className="mt-8">
            <h2 className="text-2xl font-bold">Market pitfalls to check before investing</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {pitfalls.map(({ title, text }) => (
                <div key={title} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-700">{text}</p>
                </div>
              ))}
            </div>
          </section>

          {sections.map(({ title, text }) => (
            <section key={title} className="mt-8">
              <h2 className="text-2xl font-bold">{title}</h2>
              <p className="mt-3 leading-relaxed text-slate-700">{text}</p>
            </section>
          ))}

          <section className="mt-10">
            <h2 className="text-2xl font-bold">Frequently asked questions</h2>
            <div className="mt-4 space-y-3">
              {faqs.map(([question, answer]) => (
                <details key={question} className="rounded-xl border border-slate-200 p-4">
                  <summary className="cursor-pointer font-semibold">{question}</summary>
                  <p className="mt-3 leading-relaxed text-slate-700">{answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section aria-label="Official references" className="mt-10 border-t border-slate-200 pt-5">
            <h2 className="text-lg font-bold">Official references</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm">
              <li>
                <a className="underline" href="https://cpcb.nic.in/uploads/hwmd/HOWM-Second-Amendment-Rules-2023.pdf">
                  Hazardous and Other Wastes Second Amendment Rules, 2023
                </a>
              </li>
              <li>
                <a className="underline" href="https://cpcb.nic.in/uploads/Projects/usedoil/Used_Oil_FAQ.pdf">
                  CPCB Used Oil EPR FAQs
                </a>
              </li>
            </ul>
          </section>

          <section className="mt-10 rounded-2xl bg-dark-blue p-6 text-white">
            <h2 className="text-xl font-bold">Review your project before committing capital</h2>
            <p className="mt-3 leading-relaxed text-slate-100">
              Share your location, proposed capacity, expected feedstock and any machinery
              quote you have. Compliance Mate can help identify what to verify before
              you finalise the site, equipment or DPR.
            </p>
            <a href="#used-oil-enquiry" className="mt-4 inline-flex rounded-lg bg-white px-4 py-2 font-semibold text-dark-blue">
              Request a market feasibility review
            </a>
            <a href="/services/used-oil-recycling" className="mt-4 block text-sm font-semibold underline">
              Explore our Used Oil Recycling services
            </a>
          </section>
        </article>

        <div id="used-oil-enquiry" className="min-w-0 scroll-mt-28 self-start lg:sticky lg:top-24">
          <StickyContactForm
            sticky={false}
            title="Discuss your used oil project"
            description="Share your location, proposed capacity and project stage."
          />
        </div>
      </div>
    </div>
  );
}
