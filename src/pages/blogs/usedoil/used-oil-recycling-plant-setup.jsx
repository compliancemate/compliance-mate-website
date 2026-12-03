import React from 'react';
import StickyContactForm from '../../../components/stickyForm.jsx';
import setupCover from '../../../assets/usedoil/usedOilRecyclingSetupImage.png';

const sections = [
  {
    title: 'Start with the assets you already have',
    text: 'List your available land, buildings, utilities, technical staff and supplier relationships. An existing shed or utility connection may reduce investment if suitable for the proposed process. Review the layout, storage, drainage and environmental controls before deciding whether to retrofit or choose another site.',
  },
  {
    title: 'Confirm feedstock, output and buyers before sizing the plant',
    text: 'Collect representative feedstock samples and confirm the monthly volumes suppliers can deliver. Allow for freight, rejected loads and variations in quality. Ask buyers for their base oil specifications, trial requirements and payment terms before choosing equipment and estimating saleable output.',
  },
  {
    title: 'Compare the full project cost',
    text: 'Compare quotations on the same scope. Include tanks, civil work, installation, utilities, testing, pollution controls and residue handling. Model the cash tied up in feedstock, inventory and customer credit. Test how the project performs if feedstock prices rise or recovery falls.',
  },
  {
    title: 'How Compliance Mate helps you move forward',
    text: 'We help screen your site and feedstock, compare machinery quotations, prepare a bankable DPR and map the applicable approvals. Our review highlights missing costs and decisions to resolve before you pay a machinery advance. If you are restarting an idle unit, share its existing layout and approvals so we can identify what can be assessed for reuse.',
  },
];

const faqs = [
  ['Can I start with an existing industrial shed?', 'Possibly. Share the location, layout, current activity and available utilities so we can assess the fit and flag which permissions need review.'],
  ['What capacity should I choose?', 'Start with the monthly feedstock volume you can secure and the saleable product buyers can absorb. Factor in rejected loads, operating downtime and working capital.'],
  ['Can you review a machinery quotation I already have?', 'Yes. Share it with your expected feedstock and target product specifications. We can review the scope, exclusions, utilities and vendor performance commitments.'],
  ['How much investment should I plan for?', 'The budget depends on site conditions, capacity, feedstock and product quality. A feasibility review should estimate the full installed cost and working capital before you commit.'],
  ['What should I send for a consultation?', 'Send your proposed location, target capacity, expected feedstock sources and current project stage. Include any layout or machinery quotation you already have.'],
];

export default function UsedOilPlantSetup() {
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
              Used Oil Recycling Plant Setup in India
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-700">
              Used oil recycling can be a route back into manufacturing for entrepreneurs
              with an idle unit or experience in another industry. Start by checking
              whether your site, feedstock and intended product can support a viable
              re-refining business..
            </p>
            <img
              src={setupCover}
              alt=""
              width={1672}
              height={941}
              decoding="async"
              className="mt-6 block h-auto w-full rounded-2xl"
            />
          </header>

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

          <a href="/services/used-oil-recycling" className="mt-8 inline-block font-semibold text-primary-blue hover:underline">
            Explore our Used Oil Recycling services
          </a>
        </article>

        <div className="min-w-0 self-start lg:sticky lg:top-24">
          <StickyContactForm
            sticky={false}
            title="Discuss your used oil plant"
            description="Share your location, proposed capacity and project stage."
          />
        </div>
      </div>
    </div>
  );
}
