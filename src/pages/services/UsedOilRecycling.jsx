import {
  ArrowRight,
  ArrowUpRight,
  Droplets,
  Factory,
  FileText,
  ShieldCheck,
  Recycle,
  FlaskConical,
  Truck,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Landmark,
  Layers,
} from "lucide-react";
import StickyContactForm from "../../components/stickyForm";

const PATH = "/services/used-oil-recycling";
const SERVICE = "Used Oil Recycling Plant Setup";
const services = [
  [
    Calculator,
    "Feasibility & Bankable DPR",
    "Evaluate feedstock availability, project capacity, CAPEX, OPEX, cash flow and financial risks before investing.",
  ],
  [
    Factory,
    "Technology & Machinery",
    "Compare re-refining technologies, equipment quotations, utility requirements and performance specifications.",
  ],
  [
    Truck,
    "Raw Material Planning",
    "Assess used-oil supply sources, quality, collection arrangements and transportation costs.",
  ],
  [
    Layers,
    "Plant Layout & Infrastructure",
    "Plan storage, processing, utilities, laboratory space, fire safety and pollution-control facilities.",
  ],
  [
    ShieldCheck,
    "Licensing & EPR Registration",
    "Identify applicable pollution control consents, hazardous waste authorization and CPCB recycler registration requirements.",
  ],
  [
    Landmark,
    "Financing & Project Coordination",
    "Prepare supporting documents for lender appraisal and coordinate agreed project-development activities.",
  ],
];
const process = [
  [
    "Collection & quality testing",
    "Receive eligible used oil through compliant channels and check water, sediment and contaminants.",
  ],
  [
    "Pre-treatment",
    "Remove free water, suspended solids and other impurities as required by the selected process.",
  ],
  [
    "Re-refining & separation",
    "Recover usable oil fractions using an appropriately designed process, such as vacuum distillation or thin-film evaporation.",
  ],
  [
    "Product finishing & testing",
    "Apply suitable finishing treatment and test the recovered oil against the intended product specifications.",
  ],
  [
    "Storage & dispatch",
    "Store tested products safely, maintain traceability and arrange compliant handling of residual wastes.",
  ],
];
const feedstock = [
  "Used engine oil",
  "Used hydraulic oil",
  "Used gear oil",
  "Used industrial lubricants",
  "Used compressor oil",
  "Used turbine oil",
];
const equipment = [
  "Feedstock tanks and transfer systems",
  "Filtration and dehydration equipment",
  "Vacuum distillation or thin-film systems",
  "Condensers and vacuum systems",
  "Product finishing and filtration systems",
  "Product tanks and quality-testing laboratory",
  "Heating, cooling and utility systems",
  "Emission, effluent and fire-safety systems",
];
const economics = [
  [
    "Capital investment (CAPEX)",
    "Land, civil works, processing machinery, storage tanks, utilities, installation and environmental safeguards.",
  ],
  [
    "Operating expenditure (OPEX)",
    "Used-oil procurement, transport, power, heat, manpower, consumables, maintenance and residue management.",
  ],
  [
    "Revenue opportunities",
    "Sale of specification-compliant re-refined base oil and eligible EPR certificates, subject to applicable rules and actual market demand.",
  ],
  [
    "Financial feasibility",
    "Recovery yield, plant utilisation, feedstock and selling prices, working capital, debt service and sensitivity analysis.",
  ],
];
const approvals = [
  [
    "Consent to Establish (CTE)",
    "Assess the proposed site and obtain applicable consent before establishing the facility.",
    "/services/licensing-certification/consent-to-establish",
  ],
  [
    "Consent to Operate (CTO)",
    "Obtain applicable operational consent before commencing production.",
    "/services/licensing-certification/consent-to-operate",
  ],
  [
    "Hazardous Waste Authorization",
    "Address authorized waste categories, capacity, storage, records and compliant residue disposal.",
    "/services/licensing-certification/hazardous-waste-authorization",
  ],
  [
    "CPCB Used Oil EPR Registration",
    "Register in the appropriate recycler category and comply with applicable reporting and certificate-generation requirements.",
    "/services/licensing-certification/extended-producer-responsibility",
  ],
];
const roadmap = [
  [
    "Project assessment",
    "Discuss your location, investment, capacity and intended output.",
  ],
  [
    "Technical & financial planning",
    "Prepare feasibility analysis, machinery evaluation and the agreed DPR.",
  ],
  [
    "Approval & funding coordination",
    "Prepare applicable regulatory and financing documentation.",
  ],
  [
    "Implementation planning",
    "Coordinate vendor evaluation, layout, utilities and installation milestones within the agreed scope.",
  ],
  [
    "Commissioning readiness",
    "Review trial-run plans, quality checks, operational documentation and compliance readiness.",
  ],
];
const faqs = [
  [
    "What is a used oil recycling plant?",
    "It is a facility that processes eligible used lubricating oils to recover useful products. Re-refining aims to produce base oil or lubricating oil meeting relevant specifications.",
  ],
  [
    "How much investment is needed?",
    "Investment depends on processing capacity, technology, feedstock quality, land, utilities and environmental-control requirements. A project-specific DPR is needed for a realistic estimate.",
  ],
  [
    "What is the difference between filtration and re-refining?",
    "Filtration mainly removes suspended particles. Re-refining involves more extensive separation and purification to produce oil suitable for the intended specifications. Filtration alone does not establish eligibility for EPR recycling certificates.",
  ],
  [
    "Can a recycler generate EPR certificates?",
    "Eligible registered recyclers may generate certificates through the CPCB framework based on verified recovery and applicable rules. Registration alone does not guarantee certificate issuance, sale or revenue.",
  ],
  [
    "Can all used oils be recycled together?",
    "No. Feedstock must be assessed for compatibility, contamination and regulatory eligibility. Certain contaminated or specialized oils require separate handling.",
  ],
  [
    "How much land is required?",
    "Land needs depend on capacity, tank storage, plant layout, safety distances, utilities and applicable local conditions. We assess these during feasibility planning.",
  ],
  [
    "Can Compliance Mate help with bank loans?",
    "We can assist with bankable DPRs and financing documentation within the agreed scope. Sanction and disbursement are decisions of the lender.",
  ],
  [
    "Do you provide end-to-end project support?",
    "We can discuss an engagement covering feasibility, licensing, technology evaluation and implementation coordination based on your project requirements.",
  ],
];

function Heading({ label, title, children }) {
  return (
    <div className="mb-6">
      <p className="text-xs font-bold uppercase tracking-[.16em] text-emerald-700">
        {label}
      </p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-dark-blue sm:text-3xl">
        {title}
      </h2>
      {children && (
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
          {children}
        </p>
      )}
    </div>
  );
}
const card =
  "rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:border-emerald-300 hover:shadow-md motion-safe:hover:-translate-y-1";
const cta =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-lime-300 px-5 py-3 text-sm font-bold text-dark-blue transition hover:bg-lime-200";

export default function UsedOilRecycling() {
  return (
    <div className="mx-auto grid w-full max-w-[1440px] min-w-0 gap-6 px-4 pb-14 pt-6 sm:px-7 lg:grid-cols-[minmax(0,1fr)_minmax(300px,350px)] lg:grid-rows-[auto_1fr] lg:gap-x-7">
      <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#00265E] via-[#06467c] to-[#08746c] p-6 text-white sm:p-10 lg:col-start-1 lg:row-start-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-28 size-96 rounded-full border-[55px] border-white/5 motion-safe:animate-orbit-drift"
        />
        <nav
          aria-label="Breadcrumb"
          className="relative flex flex-wrap gap-2 text-xs text-blue-100"
        >
          <a href="/" className="hover:text-lime-200">
            Home
          </a>
          <span>/</span>
          <a href="/#services" className="hover:text-lime-200">
            Services
          </a>
          <span>/</span>
          <span aria-current="page">Used Oil Recycling</span>
        </nav>
        <div className="relative mt-7 motion-safe:animate-hero-enter">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-lime-200">
            <Recycle size={16} /> RESOURCE RECOVERY & CIRCULAR ECONOMY
          </span>
          <h1 className="mt-5 text-[clamp(2.2rem,4.5vw,3.8rem)] font-semibold leading-[1.08] tracking-tight text-white">
            Used Oil Recycling{" "}
            <span className="block text-lime-300">Plant Setup in India.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100">
            Turn eligible used lubricating oil into valuable recovered
            resources. Compliance Mate supports entrepreneurs and industrial
            businesses with project feasibility, bankable DPRs, re-refining
            technology, machinery evaluation and environmental approvals.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={`${PATH}#consultation`} className={cta}>
              Discuss Your Project <ArrowRight size={18} />
            </a>
            <a
              href={`${PATH}#process`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Explore the Process <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 border-t border-white/20 pt-5 text-xs font-semibold text-blue-100">
            {[
              "Technical planning",
              "Regulatory guidance",
              "Financial feasibility",
            ].map((text) => (
              <span key={text} className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-lime-300" />
                {text}
              </span>
            ))}
          </div>
        </div>
      </section>

      <aside
        aria-label="Used oil project consultation"
        className="min-w-0 lg:col-start-2 lg:row-start-1 lg:row-span-2"
      >
        <div
          id="consultation"
          className="scroll-mt-24 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:overscroll-contain lg:p-1"
        >
          <StickyContactForm
            sticky={false}
            title="Talk to a Recycling Expert"
            description="Share your plant capacity, location and investment plans."
            service={SERVICE}
          />
        </div>
      </aside>

      <div className="min-w-0 lg:col-start-1 lg:row-start-2">
        <nav
          aria-label="On this page"
          className="mb-7 flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3"
        >
          {[
            ["overview", "Overview"],
            ["support", "Our services"],
            ["process", "Process"],
            ["machinery", "Machinery"],
            ["economics", "Investment"],
            ["approvals", "Approvals"],
            ["faqs", "FAQs"],
          ].map(([id, label]) => (
            <a
              key={id}
              href={`${PATH}#${id}`}
              className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-dark-blue hover:bg-emerald-100"
            >
              {label}
            </a>
          ))}
        </nav>
        <section
          id="overview"
          className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8"
        >
          <Heading
            label="Understand the opportunity"
            title="What is used oil re-refining?"
          >
            Used lubricating oils accumulate contaminants during service. A
            properly designed re-refining facility separates unwanted substances
            and recovers oil for further use, subject to product quality and
            applicable environmental standards.
          </Heading>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-blue-50 p-5">
              <Droplets className="text-primary-blue" size={28} />
              <h3 className="mt-3 font-bold text-dark-blue">
                Re-refined base oil
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Recovered oil can be a feedstock for lubricant manufacturing
                when it meets the required specifications.
              </p>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-5">
              <Recycle className="text-emerald-700" size={28} />
              <h3 className="mt-3 font-bold text-dark-blue">
                Responsible resource recovery
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Compliant collection, processing and residue management support
                circular use of industrial resources.
              </p>
            </div>
          </div>
        </section>
        <section id="support" className="scroll-mt-24 py-10">
          <Heading
            label="Our expertise"
            title="Support throughout your project"
          >
            We help you evaluate the technical, commercial and regulatory
            requirements of a used oil recycling facility.
          </Heading>
          <div className="grid gap-4 sm:grid-cols-2">
            {services.map(([Icon, title, text]) => (
              <article key={title} className={card}>
                <span className="grid size-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Icon size={23} />
                </span>
                <h3 className="mt-4 font-bold text-dark-blue">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section
          id="process"
          className="scroll-mt-24 rounded-3xl bg-gradient-to-br from-blue-50 to-emerald-50 p-6 sm:p-8"
        >
          <Heading
            label="Process overview"
            title="From used oil to recovered products"
          >
            An indicative re-refining workflow. Actual equipment and process
            design depend on feedstock testing, product specifications and
            applicable CPCB requirements.
          </Heading>
          <ol className="space-y-3">
            {process.map(([title, text], i) => (
              <li
                key={title}
                className="flex items-start gap-4 rounded-2xl bg-white p-4"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-dark-blue text-sm font-bold text-lime-200">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-bold text-dark-blue">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section className="py-10">
          <Heading
            label="Feedstock sourcing"
            title="What raw materials can be considered?"
          >
            Potential sources include automotive workshops, fleet operators and
            industrial facilities. Each supply stream must be checked for
            quality, contamination and legal eligibility.
          </Heading>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {feedstock.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 text-sm font-semibold text-dark-blue"
              >
                <Droplets size={19} className="shrink-0 text-emerald-700" />
                {item}
              </div>
            ))}
          </div>
        </section>
        <section
          id="machinery"
          className="scroll-mt-24 rounded-3xl border border-slate-200 p-6 sm:p-8"
        >
          <Heading
            label="Technology & infrastructure"
            title="Indicative machinery requirements"
          >
            Select machinery based on validated feedstock characteristics,
            required output quality, safety and environmental performance.
          </Heading>
          <div className="grid gap-3 sm:grid-cols-2">
            {equipment.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-700"
              >
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-emerald-700"
                />
                {item}
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-start gap-3 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">
            <FlaskConical size={22} className="shrink-0" />
            Do not finalise machinery before assessing oil quality, product
            specifications, process yields, pollution-control needs and vendor
            performance guarantees.
          </div>
        </section>
        <section id="economics" className="scroll-mt-24 py-10">
          <div className="rounded-3xl bg-gradient-to-br from-dark-blue to-[#075c66] p-6 text-white sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-lime-200">
              Project economics
            </p>
            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              Understand your investment before committing.
            </h2>
            <p className="mt-3 text-sm leading-7 text-blue-100">
              A bankable DPR should account for the full cost of establishing
              and operating the plant, not just the machinery quotation.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {economics.map(([title, text]) => (
                <div
                  key={title}
                  className="rounded-xl border border-white/20 bg-white/10 p-4"
                >
                  <h3 className="font-bold text-lime-200">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-blue-100">{text}</p>
                </div>
              ))}
            </div>
            <a href="/services/dpr-feasibility" className={`${cta} mt-6`}>
              Explore DPR Services <ArrowRight size={17} />
            </a>
          </div>
        </section>
        <section id="approvals" className="scroll-mt-24">
          <Heading
            label="Regulatory planning"
            title="Licenses, approvals & used oil EPR"
          >
            India's used-oil EPR framework was introduced through the 2023
            amendment to the Hazardous and Other Wastes Rules. Recycler
            registration, traceable records, applicable consents and responsible
            residue handling are important parts of project planning.
          </Heading>
          <div className="grid gap-3 sm:grid-cols-2">
            {approvals.map(([title, text, href]) => (
              <a key={title} href={href} className={card}>
                <ShieldCheck size={24} className="text-emerald-700" />
                <h3 className="mt-3 font-bold text-dark-blue">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-primary-blue">
                  Learn more <ArrowUpRight size={15} />
                </span>
              </a>
            ))}
          </div>
          <p className="mt-4 text-xs leading-6 text-slate-600">
            Other approvals may include factory, fire, storage, building and
            environmental clearance requirements, depending on the location and
            project. Confirm applicability with the relevant authorities.
            Official guidance:{" "}
            <a
              href="https://cpcb.nic.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-primary-blue underline"
            >
              Central Pollution Control Board
            </a>
            .
          </p>
        </section>
        <section className="py-10">
          <Heading
            label="Project roadmap"
            title="How we help you move forward"
          />
          <ol className="space-y-3">
            {roadmap.map(([title, text], i) => (
              <li
                key={title}
                className="flex gap-4 rounded-2xl border border-slate-200 p-4"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-sm font-bold text-emerald-800">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-bold text-dark-blue">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section className="rounded-3xl bg-emerald-50 p-6 sm:p-8">
          <Heading
            label="Get started"
            title="What information should you keep ready?"
          >
            You can approach us even if your project is at the idea stage.
          </Heading>
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              "Proposed plant location and land details",
              "Planned processing capacity (TPD)",
              "Expected investment and funding plan",
              "Used oil sources and indicative rates",
              "Available machinery quotations",
              "Target product grades and buyers",
            ].map((item) => (
              <li
                key={item}
                className="flex gap-2 text-sm leading-6 text-slate-700"
              >
                <CheckCircle2
                  size={18}
                  className="mt-1 shrink-0 text-emerald-700"
                />
                {item}
              </li>
            ))}
          </ul>
        </section>
        <section id="faqs" className="scroll-mt-24 py-10">
          <Heading
            label="Frequently asked questions"
            title="Answers to your project questions"
          />
          <div className="space-y-3">
            {faqs.map(([question, answer]) => (
              <details
                key={question}
                className="group rounded-2xl border border-slate-200 bg-white p-4 open:border-emerald-300"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold leading-6 text-dark-blue [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown
                    size={18}
                    className="shrink-0 text-emerald-700 transition group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 border-t border-slate-100 pt-3 text-sm leading-7 text-slate-600">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </section>
        <section className="rounded-3xl bg-gradient-to-br from-dark-blue to-[#075c66] p-6 text-white sm:p-8">
          <FileText size={30} className="text-lime-300" />
          <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
            Planning a used oil recycling plant?
          </h2>
          <p className="mt-3 text-sm leading-7 text-blue-100">
            Discuss your project capacity, location, feedstock and business
            goals with our team. We can help define a practical next step.
          </p>
          <a href={`${PATH}#consultation`} className={`${cta} mt-6`}>
            Request a Consultation <ArrowRight size={18} />
          </a>
        </section>
      </div>
    </div>
  );
}
