import React from 'react';
import StickyContactForm from '../../../components/stickyForm.jsx';
import complianceCover from '../../../assets/usedoil/usedOilComplianceCertificationImage.png';

const painPoints = [
  {
    title: 'Committing to a site before checking suitability',
    description:
      'A shed may have enough space for equipment but still need a review of land use, storage, drainage, access and environmental controls. Check these before paying a deposit or starting civil work.',
  },
  {
    title: 'Buying machinery before defining the approval scope',
    description:
      'A machinery quote may leave out storage, utilities, pollution controls or residue handling. Reviewing the quotation against the proposed process helps you budget for the full plant.',
  },
  {
    title: 'Assuming an existing consent covers a new activity',
    description:
      'If you are restarting a closed unit or switching from another industry, compare your current permissions with the new activity, capacity and waste streams. That review helps identify which applications may be needed.',
  },
  {
    title: 'Losing time to inconsistent documents',
    description:
      'Different capacities or process descriptions in the DPR, layout and application can lead to questions and rework. Use the same project details across all submissions.',
  },
];

const clientBenefits = [
  {
    title: 'Know what to check before releasing capital',
    description:
      'We review your proposed site, existing assets and equipment scope. You get a clear view of what you may be able to reuse, what needs verification and which costs could be missing.',
  },
  {
    title: 'Use one project brief across engineering and compliance',
    description:
      'We cross-check the DPR, layout, machinery capacity, storage and residue plan so your technical team and application team work from the same project information.',
  },
  {
    title: 'See what is pending and who needs to act',
    description:
      'We organise the approval checklist by document owner, dependency and submission status. If a regulator raises a query, we help prepare the response and identify the next action.',
  },
  {
    title: 'Prepare for reporting before operations begin',
    description:
      'We help your team plan how to track incoming oil, production, sales and residues. This makes it easier to reconcile plant records with portal submissions.',
  },
];

const faqs = [
  {
    question: 'Can I use an existing factory for used oil recycling?',
    answer:
      'Possibly. Share the site address, current use, existing approvals and proposed capacity. We can review the setup and flag where suitability, an amendment or a fresh application needs to be checked.',
  },
  {
    question: 'Can I approach Compliance Mate before selecting land or machinery?',
    answer:
      'Yes. An early review can help you compare sites and quotations while you still have flexibility. A proposed state, target capacity and any quotations you have are enough to start the discussion.',
  },
  {
    question: 'Does CPCB recycler registration replace plant-level approvals?',
    answer:
      'Plant-level approvals and CPCB Used Oil EPR registration serve separate purposes. Your project plan should account for applicable consents and hazardous waste authorisation as well as recycler registration.',
  },
  {
    question: 'Will my plant receive EPR certificates immediately after registration?',
    answer:
      'Certificate generation depends on eligible recycling activity and the applicable portal requirements. Plan for traceable records from day one and assess certificate income separately in your financial projections.',
  },
  {
    question: 'Can you help if I have already filed an application or received a query?',
    answer:
      'Yes. Share the application, supporting documents and the query. We can review them for gaps, help prepare the response and identify which supporting documents need attention.',
  },
  {
    question: 'How much investment should I budget for?',
    answer:
      'The budget depends on capacity, site, feedstock quality, technology and target product grade. Compare total installed cost and working capital using a single scope before choosing a vendor.',
  },
  {
    question: 'How do I decide which plant capacity to start with?',
    answer:
      'Start with monthly volumes you can actually source and buyers willing to take the output. Allow for rejects, downtime and slow payments before using those figures to size the plant.',
  },
  {
    question: 'Can you help if I already have a machinery quotation?',
    answer:
      'Yes. Share the quotation and proposed feedstock. We can compare the quoted scope, expected output, utility demand and exclusions against your project requirements.',
  },
  {
    question: 'How long will the approvals take?',
    answer:
      'The schedule depends on the site, approvals required, document readiness and regulator review. We can identify dependencies and plan which work can proceed in parallel.',
  },
  {
    question: 'What should I send for an initial project review?',
    answer:
      'Send your proposed location, target capacity, current project stage and details of any premises or equipment you already have. If available, attach your existing permissions, plant layout or machinery quotation.',
  },
];

const projectChecks = [
  ['Feedstock', 'List your potential suppliers and the monthly volumes they can commit. Compare delivered cost, sample quality, collection distance and how you will handle rejected loads.'],
  ['Product and buyer', 'Ask prospective buyers for their grade specifications, testing requirements and payment terms. Use representative samples to evaluate likely saleable yield before choosing equipment.'],
  ['Total project cost', 'Compare machinery quotes on the same scope. Include installation, tanks, utilities, testing, environmental controls, residue management and the cash needed to buy feedstock before customers pay.'],
];

export default function UsedOilCompliance() {
  return (
    <div className="bg-slate-50 text-dark-blue">
      <div className="mx-auto grid max-w-[1440px] items-start gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-12 xl:grid-cols-[minmax(0,1fr)_380px]">
        <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 xl:p-12">
          <a
            href="/blogs/used-oil"
            className="text-sm font-semibold text-primary-blue hover:underline"
          >
            Back to Used Oil blogs
          </a>

          <header className="mt-5">
            <p className="inline-flex rounded-full bg-lime-50 px-3 py-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
              Used Oil Recycling
            </p>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Used Oil Compliance &amp; Certification in India
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-700">
              Planning a used oil re-refining plant, restarting a closed unit or
              converting an existing factory? Start by checking whether your site,
              proposed process and capacity fit the applicable approval requirements.
              This guide covers plant consents, hazardous waste authorisation and
              CPCB recycler registration, along with the documents to prepare at
              each stage.
            </p>
            <a
              href="#used-oil-enquiry"
              className="mt-5 inline-flex rounded-lg bg-primary-blue px-5 py-3 text-sm font-semibold text-white"
            >
              Discuss your project with Compliance Mate
            </a>
            <img
              src={complianceCover}
              alt=""
              width={1672}
              height={941}
              decoding="async"
              className="mt-6 h-auto w-full rounded-2xl"
            />
          </header>

          <section className="mt-10">
            <h2 className="text-2xl font-bold">Is used oil re-refining viable for your project?</h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              Re-refining aims to recover usable base oil from suitable used lubricants.
              A feasibility review connects the feedstock you can secure to the product
              a buyer will accept and the cash required to run the plant.
            </p>
            <dl className="mt-5 grid gap-4 sm:grid-cols-3">
              {projectChecks.map(([label, detail]) => (
                <div key={label} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <dt className="font-bold">{label}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-slate-700">{detail}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-bold">
              Four problems that can delay a used oil project
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {painPoints.map(({ title, description }) => (
                <div key={title} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-700">{description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-bold">What to prepare at each approval stage</h2>
            <div className="mt-5 space-y-6">
              <div>
                <h3 className="text-lg font-bold">1. Check the site and plan for CTE</h3>
                <p className="mt-2 leading-relaxed text-slate-700">
                  Before construction, review land use, plant layout, storage,
                  expected emissions and effluent, and process residues. Confirm
                  the applicable Consent to Establish (CTE) and any relevant
                  building, fire or factory approvals with the appropriate
                  authorities.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold">2. Prepare for CTO and waste authorisation</h3>
                <p className="mt-2 leading-relaxed text-slate-700">
                  Plan the applicable Consent to Operate (CTO) and hazardous
                  waste authorisation around your actual process and capacity.
                  Cross-check the layout, material balance, storage and authorised
                  disposal routes. Set up records for inward weights, suppliers,
                  production, sales and residues.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold">3. Plan CPCB registration and EPR reporting</h3>
                <p className="mt-2 leading-relaxed text-slate-700">
                  Review registration in the Recycler category on the CPCB Used
                  Oil EPR portal. Plan for the applicable quarterly and annual
                  returns, and keep records that support the quantities you report.
                  The portal generates EPR certificates in favour of registered
                  recyclers for eligible activity.
                </p>
              </div>
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-bold">What you get with Compliance Mate</h2>
            <p className="mt-3 leading-relaxed text-slate-700">
              A project review can start with your location, target capacity and
              existing assets. From there, we help you decide what to verify
              before investing and coordinate the technical information needed
              for your DPR and applications.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {clientBenefits.map(({ title, description }) => (
                <div key={title} className="rounded-xl border border-emerald-100 bg-emerald-50 p-5">
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-700">{description}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Approval decisions and processing timelines are determined by the
              relevant authorities.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-2xl font-bold">Frequently asked questions</h2>
            <div className="mt-4 space-y-3">
              {faqs.map(({ question, answer }) => (
                <details key={question} className="rounded-xl border border-slate-200 px-5 py-4">
                  <summary className="cursor-pointer font-semibold">{question}</summary>
                  <p className="mt-3 leading-relaxed text-slate-700">{answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section aria-label="Official references" className="mt-8 border-t border-slate-200 pt-5">
            <h2 className="text-lg font-bold">Official references</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              <li>
                <a
                  className="underline"
                  href="https://cpcb.nic.in/uploads/hwmd/HOWM-Second-Amendment-Rules-2023.pdf"
                >
                  Hazardous and Other Wastes Second Amendment Rules, 2023
                </a>
              </li>
              <li>
                <a
                  className="underline"
                  href="https://cpcb.nic.in/uploads/Projects/usedoil/Used_Oil_FAQ.pdf"
                >
                  CPCB Used Oil EPR FAQs
                </a>
              </li>
            </ul>
          </section>

          <aside className="mt-10 rounded-2xl bg-dark-blue p-6 text-white">
            <h2 className="text-xl font-bold">Find out what your project needs next</h2>
            <p className="mt-2 leading-relaxed text-slate-100">
              Tell us where you plan to set up, your target capacity and whether
              you already have land, machinery or approvals. We can help you
              identify the next decision and define the scope for feasibility,
              DPR preparation and approval support.
            </p>
            <a
              className="mt-4 inline-flex rounded-lg bg-white px-5 py-3 text-sm font-bold text-dark-blue"
              href="#used-oil-enquiry"
            >
              Request a project consultation
            </a>
          </aside>

        </article>

        <div
          id="used-oil-enquiry"
          className="min-w-0 scroll-mt-28 self-start lg:sticky lg:top-28"
        >
          <StickyContactForm
            sticky={false}
            title="Talk to a Used Oil Project Expert"
            description="Share your location, capacity and project stage."
          />
        </div>
      </div>
    </div>
  );
}
