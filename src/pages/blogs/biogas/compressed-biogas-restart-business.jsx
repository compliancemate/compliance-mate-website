import React, { useMemo, useState } from "react";
import StickyContactForm from "../../../components/stickyForm";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Factory,
  IndianRupee,
  Leaf,
  Phone,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";

/*
  Compliance Mate – one continuous, responsive CBG guide.
  No website header, navigation header, or footer is rendered.
  The article uses inline headings and paragraphs rather than separate section
  panels. The optional hero image always receives descriptive alt text.

  Dependencies:
    npm install recharts lucide-react
*/

const PHONE_DISPLAY = "9773870268";
const PHONE_WA = "919773870268";
const WEBSITE = "https://compliancemate.co.in";
const FORM_LINK = "https://forms.gle/fYcqZS7BQs4SK9A69";
const EMAIL = "info@compliancemate.co.in";
const COLORS = ["#005BB5", "#80C900", "#FF9800", "#00265E", "#9CCBDF", "#7A5AF8"];

const chartData = [
  {
    type: "readiness",
    title: "Illustrative CBG project readiness scorecard",
    subtitle: "Illustrative planning weights for discussion only. This is not a certification, feasibility result or project score.",
    pie: [
      { name: "Feedstock", value: 30 },
      { name: "Land & utilities", value: 15 },
      { name: "Technical design", value: 20 },
      { name: "Finance", value: 20 },
      { name: "Approvals & market", value: 15 },
    ],
    bars: [
      { name: "Feedstock", value: 30 },
      { name: "Technical", value: 20 },
      { name: "Finance", value: 20 },
      { name: "Land", value: 15 },
      { name: "Approvals/market", value: 15 },
    ],
    note: "Weights should be adapted to the project's location, feedstock, process route and lender requirements.",
  },
  {
    type: "feedstock",
    title: "Illustrative feedstock mix for a planning exercise",
    subtitle: "Example only—not a recommended recipe or a gas-yield guarantee. Adjust the mix after testing and process review.",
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
  {
    type: "cost",
    title: "Illustrative CBG project-cost allocation",
    subtitle: "Example percentage split for explaining cost heads. It is not a vendor quotation or a benchmark for every plant.",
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
  {
    type: "approvals",
    title: "Typical CBG approval workstream tracker",
    subtitle: "Illustrative planning stages. This is not a fixed statutory sequence; some workstreams run in parallel.",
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
  {
    type: "execution",
    title: "Illustrative CBG project execution effort",
    subtitle: "Example distribution of coordination effort across workstreams. It is not a universal schedule or cost split.",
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
];

const faqs = [
  ["Can I start a CBG project if my existing business is unrelated to renewable energy?", "Yes, subject to project feasibility, promoter capability, financing, feedstock access, land suitability and a competent technical and execution arrangement. Prior industry experience can help, but it does not replace project-specific due diligence."],
  ["I have land but no technical knowledge. Can Compliance Mate guide me?", "We can assess the site information, identify the technical inputs required, help define a preliminary project scope and coordinate agreed DPR, planning, machinery and compliance workstreams. A site visit and verified data may be required."],
  ["Which feedstock is best for a CBG plant?", "There is no single best feedstock for every project. The choice depends on local supply, delivered cost, composition, seasonality, logistics, digestion characteristics and digestate management."],
  ["Can Napier grass be used for a commercial CBG plant?", "Napier grass can be considered as an energy crop, but feasibility depends on local agronomy, yield, irrigation, harvesting, chopping, transport, storage and actual digestion performance. Site-specific assumptions and testing are important."],
  ["Can cattle dung and agricultural residue be mixed?", "Co-digestion may be considered where the process design supports the selected mix. The proportions should be based on material characteristics, process requirements and testing—not a fixed universal ratio."],
  ["How much feedstock is needed for a 5 TPD or 10 TPD CBG plant?", "The required quantity varies substantially by feedstock composition, moisture, volatile solids, biodegradability, process efficiency and operating conditions. A reliable estimate requires material-specific data and process calculations."],
  ["Does Compliance Mate arrange feedstock supply?", "We can support feedstock mapping, supplier identification and supply-planning discussions as part of an agreed scope. Actual supply contracts and performance remain subject to verification and agreement between the parties."],
  ["What is the cost of setting up a CBG plant in India?", "There is no single reliable cost for every capacity. Cost depends on feedstock, process route, land and civil scope, equipment specifications, utilities, pollution-control systems, logistics and site conditions. A project-specific estimate should define inclusions and exclusions."],
  ["Is a 5 TPD CBG plant more profitable than a 10 TPD plant?", "Not automatically. Scale can change unit costs, but feedstock availability, delivered cost, plant utilisation, process performance, financing, offtake and local logistics determine project economics."],
  ["Can a bankable DPR guarantee a bank loan?", "No. A DPR supports appraisal but the lender independently assesses promoter credentials, equity, security, project viability, compliance, cash flows and its credit policy."],
  ["Should I include subsidy in my project viability calculation?", "Prepare a base case that is viable without assuming an unapproved incentive. Show eligible incentives separately and include them only after checking the current scheme, applicant category, project conditions and approval status."],
  ["Is GOBARdhan registration required for every CBG plant?", "Registration and its consequences should be checked against the current portal rules, scheme workflows and the benefits or support being sought. Confirm the current CBG registration route before applying."],
  ["Does every CBG plant need Consent to Establish and Consent to Operate?", "The applicable consent requirements should be confirmed with the relevant State Pollution Control Board or Pollution Control Committee based on the project's location, process, feedstock, wastewater and current categorisation and directions."],
  ["Is Environmental Clearance mandatory for a CBG plant?", "Do not assume a blanket answer. Applicability depends on the project configuration and the prevailing legal framework. A project-specific screening should be completed with the competent authority and a qualified environmental professional."],
  ["Will Compliance Mate guarantee approval within a fixed number of days?", "No. Authority review, site conditions, completeness of documents and statutory procedures affect processing time. We can help organise submissions, track agreed actions and coordinate responses, but cannot control or guarantee government decisions or timelines."],
  ["Can Compliance Mate support projects outside Uttar Pradesh?", "Compliance and approval support can be scoped for projects across India. The applicable state rules, local authority requirements, site information and specialist inputs must be reviewed for each location."],
  ["Can Compliance Mate execute the complete CBG plant on a turnkey basis?", "The available project support and execution scope should be confirmed for each project. We can discuss end-to-end project planning and coordination requirements, then define the EPC, vendor, contractor and owner responsibilities in a written scope."],
  ["Can you review quotations from multiple CBG machinery suppliers?", "Yes, within an agreed technical review scope. Quotations should be compared on process capacity, feedstock basis, equipment specifications, battery limits, utilities, civil interfaces, erection, commissioning, warranty and exclusions—not only on price."],
  ["What is the difference between a DPR and an execution plan?", "A DPR assesses and documents the proposed project's technical and financial basis. An execution plan converts the approved scope into activities, responsibilities, dependencies, procurement packages, schedule, controls and commissioning steps."],
  ["Can you help if my project is already delayed?", "We can review available documents, identify open technical and compliance issues, prepare an action register and recommend a recovery sequence. The ability to recover time depends on the causes, contract position, vendor status and site conditions."],
  ["What information should I share for an initial project discussion?", "Share your proposed location, land details, available feedstock, approximate investment range, preferred capacity (if known), business background and current project stage. If some details are unknown, we can identify what needs to be checked."],
];

const feedstockOptions = [
  ["Cattle dung", "Cattle dung is a commonly considered biogas feedstock. Assess its collection radius, consistency, handling, composition and local supply arrangements. Its role in a mixed feedstock system depends on the selected process and feed mix."],
  ["Agricultural residues", "Suitable crop residues and parali may be evaluated for CBG production. Check seasonal availability, moisture, storage, particle size, pre-treatment, competing uses and transportation costs."],
  ["Napier grass and energy crops", "Evaluate land requirements, irrigation, crop yield, harvesting cycle, chopping, storage and transport costs before treating an energy crop as a dependable supply source."],
  ["Press mud", "Press mud may be considered where local sugar-mill supply and process conditions are suitable. Assess seasonality, moisture, handling requirements and material characteristics."],
  ["Municipal and food waste", "Suitable segregated organic waste may be evaluated after checking source consistency, segregation quality, contamination, collection permissions and pre-processing needs."],
  ["Other biodegradable materials", "Any additional organic material should be reviewed for biodegradability, composition, contaminants, availability and compatibility with the proposed digestion process."],
];

const costHeads = [
  ["Land and site development", "Land purchase or lease arrangements, land development, boundary walls, approach roads, internal roads, drainage and site preparation."],
  ["Civil and structural works", "Foundations, equipment structures, process buildings, storage areas and other civil infrastructure."],
  ["Feedstock handling and pre-treatment", "Receiving, sorting, storage, chopping, mixing, preparation and feeding equipment."],
  ["Anaerobic digestion equipment", "Digesters, mixing systems, pumps, gas holders, piping and associated process equipment."],
  ["Gas cleaning and upgrading", "Gas-treatment and upgrading systems selected to meet the required CBG specifications and delivery route."],
  ["Compression and storage", "Compressors, storage systems, safety equipment and product-dispatch infrastructure."],
  ["Electrical and utilities", "Electrical systems, instrumentation, automation, water supply, utilities and control systems."],
  ["Environmental and safety systems", "Wastewater management, digestate handling, odour control, pollution-control systems, fire safety and emergency provisions."],
  ["Engineering and commissioning", "Engineering, procurement coordination, installation, testing, commissioning, training and documentation."],
  ["Working capital and contingency", "Operating expenses, feedstock procurement, salaries, transportation, maintenance, insurance, construction-period funding and contingency."],
];

function makeWhatsAppLink(form) {
  const message = [
    "Hello Compliance Mate, I would like to discuss a CBG project.",
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `Location: ${form.location || "Not provided"}`,
    `Project stage: ${form.stage}`,
    `Message: ${form.message || "Please contact me to discuss the project."}`,
  ].join("\n");
  return `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(message)}`;
}

function LeadForm({ compact = false }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    location: "",
    stage: "Exploring a new CBG project",
    message: "",
  });
  const [error, setError] = useState("");
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const submit = (event) => {
    event.preventDefault();
    setError("");
    if (!form.name.trim() || !/^[0-9+\-\s]{8,16}$/.test(form.phone.trim())) {
      setError("Please enter your name and a valid contact number.");
      return;
    }
    window.open(makeWhatsAppLink(form), "_blank", "noopener,noreferrer");
  };

  return (
    <div className={`w-full min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:p-5 ${compact ? "" : "lg:p-6"}`}>
      <div className="mb-4 flex items-center gap-2">
        <span className="rounded-xl bg-blue-50 p-2 text-[#005BB5]"><Phone size={19} aria-hidden="true" /></span>
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#005BB5]">Talk to our team</p>
          <h3 className="text-lg font-extrabold text-[#071B40]">Discuss your CBG project</h3>
        </div>
      </div>
      <p className="mb-4 text-sm leading-6 text-slate-600">Share a few details. Our team can understand your requirement and discuss the next steps.</p>
      <form onSubmit={submit} className="space-y-3">
        <label className="block text-sm font-semibold text-slate-700">Your name *
          <input value={form.name} onChange={(e) => update("name", e.target.value)} required autoComplete="name" placeholder="Enter your name" className="mt-1.5 w-full min-w-0 rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#005BB5] focus:ring-2 focus:ring-blue-100" />
        </label>
        <label className="block text-sm font-semibold text-slate-700">Contact number *
          <input value={form.phone} onChange={(e) => update("phone", e.target.value)} required inputMode="tel" autoComplete="tel" placeholder="Enter phone number" className="mt-1.5 w-full min-w-0 rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#005BB5] focus:ring-2 focus:ring-blue-100" />
        </label>
        <label className="block text-sm font-semibold text-slate-700">Project location
          <input value={form.location} onChange={(e) => update("location", e.target.value)} autoComplete="address-level2" placeholder="City, state" className="mt-1.5 w-full min-w-0 rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#005BB5] focus:ring-2 focus:ring-blue-100" />
        </label>
        <label className="block text-sm font-semibold text-slate-700">Current stage
          <select value={form.stage} onChange={(e) => update("stage", e.target.value)} className="mt-1.5 w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#005BB5] focus:ring-2 focus:ring-blue-100">
            <option>Exploring a new CBG project</option>
            <option>Land or feedstock available</option>
            <option>Need DPR and project cost</option>
            <option>Need bank loan assistance</option>
            <option>Need registrations and approvals</option>
            <option>Existing project is delayed</option>
            <option>Want to restart / diversify my business</option>
          </select>
        </label>
        <label className="block text-sm font-semibold text-slate-700">Brief requirement
          <textarea value={form.message} onChange={(e) => update("message", e.target.value)} rows={3} placeholder="Capacity, feedstock, land or support required" className="mt-1.5 w-full min-w-0 resize-y rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#005BB5] focus:ring-2 focus:ring-blue-100" />
        </label>
        {error && <p role="alert" className="text-sm font-medium text-red-600">{error}</p>}
        <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#005BB5] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#00488f] focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2">
          Send project enquiry <ArrowRight size={16} aria-hidden="true" />
        </button>
      </form>
      <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
        <a className="flex items-center gap-2 font-semibold text-[#071B40] hover:text-[#005BB5]" href={`tel:+91${PHONE_DISPLAY}`}><Phone size={15} aria-hidden="true" /> +91 {PHONE_DISPLAY}</a>
        <a className="block font-semibold text-[#005BB5] hover:underline" href={FORM_LINK} target="_blank" rel="noreferrer">Register your project</a>
        <a className="block break-all text-slate-500 hover:text-[#005BB5]" href={WEBSITE} target="_blank" rel="noreferrer">compliancemate.co.in</a>
        <a className="block break-all text-slate-500 hover:text-[#005BB5]" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </div>
      <p className="mt-3 text-[11px] leading-4 text-slate-400">Submitting opens WhatsApp with your enquiry details. No loan, subsidy, approval, production or return is guaranteed.</p>
    </div>
  );
}

function DynamicCharts({ chart }) {
  const [showMode, setShowMode] = useState("both");
  const [scale, setScale] = useState(100);
  const pieData = useMemo(() => chart.pie.map((item) => ({ ...item, value: Math.round((item.value * scale) / 100) })), [chart.pie, scale]);
  const barData = useMemo(() => chart.bars.map((item) => ({ ...item, value: Math.round((item.value * scale) / 100) })), [chart.bars, scale]);

  return (
    <figure className="my-7 w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 sm:p-5" aria-label={chart.title}>
      <figcaption className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#005BB5]">Illustrative project visual</p>
        <h3 className="mt-1 break-words text-lg font-extrabold text-[#071B40] sm:text-xl">{chart.title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{chart.subtitle}</p>
      </figcaption>
      <div className="mt-4 flex flex-wrap gap-2" aria-label="Choose chart display">
        {["both", "pie", "bar"].map((mode) => (
          <button key={mode} type="button" onClick={() => setShowMode(mode)} aria-pressed={showMode === mode} className={`rounded-full px-3 py-2 text-xs font-bold capitalize transition ${showMode === mode ? "bg-[#071B40] text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
            {mode === "both" ? "Both charts" : `${mode} chart`}
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-xl bg-slate-50 p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor={`scale-${chart.type}`} className="text-sm font-semibold text-slate-700">Visual scale adjustment</label>
          <span className="text-sm font-extrabold text-[#005BB5]">{scale}%</span>
        </div>
        <input id={`scale-${chart.type}`} type="range" min="70" max="130" step="5" value={scale} onChange={(e) => setScale(Number(e.target.value))} className="mt-3 w-full accent-[#005BB5]" />
        <p className="mt-1 text-xs leading-5 text-slate-500">This control changes displayed chart values for demonstration only; it does not change project feasibility or actual quantities.</p>
      </div>
      <div className={`mt-4 grid min-w-0 grid-cols-1 gap-4 ${showMode === "both" ? "2xl:grid-cols-2" : "grid-cols-1"}`}>
        {(showMode === "both" || showMode === "pie") && (
          <div className="min-w-0 overflow-hidden rounded-xl border border-slate-100 p-2">
            <h4 className="px-2 pt-2 text-sm font-bold text-[#071B40]">Share breakdown</h4>
            <div className="h-72 w-full min-w-0 sm:h-80" role="img" aria-label={`${chart.title}: pie chart showing illustrative category shares`}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="45%" outerRadius="62%" label={false} labelLine={false}>
                    {pieData.map((entry, index) => <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={68} wrapperStyle={{ fontSize: "11px", lineHeight: "18px" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
        {(showMode === "both" || showMode === "bar") && (
          <div className="min-w-0 overflow-hidden rounded-xl border border-slate-100 p-2">
            <h4 className="px-2 pt-2 text-sm font-bold text-[#071B40]">Category comparison</h4>
            <div className="h-72 w-full min-w-0 sm:h-80" role="img" aria-label={`${chart.title}: bar chart comparing the listed categories`}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 12, right: 8, left: -16, bottom: 68 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" angle={-30} textAnchor="end" interval={0} height={82} tick={{ fontSize: 9 }} tickMargin={10} />
                  <YAxis width={42} tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#005BB5" radius={[7, 7, 0, 0]} maxBarSize={48} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
      <p className="mt-4 rounded-xl border-l-4 border-[#80C900] bg-green-50 px-3 py-3 text-xs leading-5 text-slate-600"><strong>Important:</strong> {chart.note}</p>
    </figure>
  );
}

function FAQ({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div id="faqs" className="my-10 scroll-mt-24">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#005BB5]">Frequently asked questions</p>
      <h2 className="mt-2 text-2xl font-extrabold text-[#071B40] md:text-3xl">Questions investors ask before starting a CBG plant</h2>
      <div className="mt-5 w-full min-w-0 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
        {items.map(([question, answer], index) => (
          <div key={question} className="px-4 sm:px-5">
            <button type="button" className="flex w-full min-w-0 items-center justify-between gap-3 py-5 text-left" onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index}>
              <span className="min-w-0 break-words font-bold text-[#071B40]">{question}</span>
              <ChevronDown className={`shrink-0 text-[#005BB5] transition-transform ${open === index ? "rotate-180" : ""}`} size={18} aria-hidden="true" />
            </button>
            {open === index && <p className="max-w-4xl break-words pb-5 text-sm leading-7 text-slate-600">{answer}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

function BlogHeading({ eyebrow, title, icon: Icon }) {
  return (
    <div className="mb-3 mt-9 min-w-0 first:mt-0">
      <div className="flex flex-wrap items-center gap-2 text-[#005BB5]">
        {Icon && <Icon size={18} aria-hidden="true" />}
        {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.16em]">{eyebrow}</p>}
      </div>
      <h2 className="mt-2 break-words text-2xl font-extrabold tracking-tight text-[#071B40] md:text-3xl">{title}</h2>
    </div>
  );
}

function BulletList({ items }) {
  return (
    <ul className="my-4 w-full min-w-0 space-y-2 pl-0">
      {items.map((item) => (
        <li key={item} className="flex min-w-0 list-none gap-3 break-words text-[15px] leading-7 text-slate-700">
          <CheckCircle2 className="mt-1 shrink-0 text-[#80C900]" size={17} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function InlineInfo({ items }) {
  return (
    <div className="my-4 space-y-4">
      {items.map(([title, description]) => (
        <div key={title} className="min-w-0">
          <h3 className="font-extrabold text-[#071B40]">{title}</h3>
          <p className="mt-1 break-words text-[15px] leading-7 text-slate-700">{description}</p>
        </div>
      ))}
    </div>
  );
}

function UnifiedArticle({ heroImageSrc = "", heroImageAlt = "" }) {
  return (
    <article className="w-full min-w-0 [overflow-wrap:anywhere]">
      <div className="mb-6 w-full min-w-0 rounded-3xl bg-gradient-to-br from-[#071B40] via-[#003d79] to-[#005BB5] p-4 text-white sm:mb-8 sm:p-6 md:p-10">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-100">
          <span>CBG Knowledge Centre</span><span aria-hidden="true">•</span><span>Complete project guide</span>
        </div>
        <h1 className="mt-4 max-w-5xl break-words text-2xl font-black leading-tight sm:text-3xl md:text-4xl 2xl:text-5xl">
          How to Start a CBG Plant in India: Complete Guide to Business Opportunities, Feedstock, Investment, Licences and Project Execution
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-blue-50 md:text-lg">
          A practical guide for first-time entrepreneurs, investors, farmers and existing business owners planning to enter or diversify into the Compressed Biogas industry.
        </p>
        <div className="mt-6 flex w-full flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap">
          <a href={`tel:+91${PHONE_DISPLAY}`} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#80C900] px-5 py-3 text-sm font-extrabold text-[#071B40] hover:bg-lime-300 sm:w-auto">
            <Phone size={16} aria-hidden="true" /> Call Compliance Mate
          </a>
          <a href={FORM_LINK} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/40 px-5 py-3 text-sm font-bold text-white hover:bg-white/10 sm:w-auto">
            Register your project <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      {heroImageSrc ? (
        <figure className="mb-7 w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <img
            src={heroImageSrc}
            alt={heroImageAlt.trim() || "Compressed biogas plant with anaerobic digesters, feedstock handling and gas-processing equipment"}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="block h-auto max-h-[560px] w-full object-cover"
          />
        </figure>
      ) : null}

      <p className="text-lg leading-8 text-slate-700">
        The Compressed Biogas (CBG) industry is part of India's renewable energy and waste-to-energy ecosystem. It offers opportunities to utilise suitable agricultural residues, cattle dung, energy crops and other biodegradable organic materials as feedstock for biogas production.
      </p>
      <p className="mt-4 text-[15px] leading-8 text-slate-700">
        For entrepreneurs, investors, farmers and existing industrialists, establishing a CBG plant can be an opportunity to explore a new business sector. However, developing a commercially viable project requires much more than purchasing machinery or arranging land. It involves feedstock planning, technical assessment, project feasibility, investment estimation, financing, government approvals, environmental compliance and coordinated project execution.
      </p>
      <p className="mt-4 text-[15px] leading-8 text-slate-700">
        Whether you are a first-time entrepreneur or an established business owner planning to diversify into renewable energy, understanding the complete CBG plant setup process is essential before committing capital.
      </p>

      <BlogHeading eyebrow="01 · CBG basics" title="What is a Compressed Biogas (CBG) plant?" icon={Leaf} />
      <p className="text-[15px] leading-8 text-slate-700">
        Compressed Biogas is produced by processing suitable biodegradable organic materials through anaerobic digestion. During this process, microorganisms break down organic matter in an oxygen-free environment and produce biogas. Raw biogas generally contains methane, carbon dioxide and other constituents. Through suitable gas cleaning and upgrading processes, unwanted components are reduced and the methane concentration is increased to meet applicable product specifications. The upgraded gas is then compressed for storage, transportation or distribution through the selected commercial route.
      </p>
      <h3 className="mt-5 font-extrabold text-[#071B40]">A typical CBG production process</h3>
      <ol className="my-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {[
          "Feedstock collection and transportation",
          "Reception, sorting and pre-treatment",
          "Feeding and anaerobic digestion",
          "Raw biogas collection",
          "Gas cleaning and upgrading",
          "Compression and storage",
          "CBG dispatch or delivery",
          "Digestate handling and management",
        ].map((step, index) => (
          <li key={step} className="flex min-w-0 items-start gap-3 rounded-xl bg-slate-50 p-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#005BB5] text-xs font-bold text-white">{index + 1}</span>
            <span className="text-sm leading-6 text-slate-700">{step}</span>
          </li>
        ))}
      </ol>
      <p className="text-sm leading-6 text-slate-500">The process configuration, equipment specifications and operating requirements depend on feedstock characteristics, plant capacity, technology selection and the intended CBG delivery arrangement.</p>

      <BlogHeading eyebrow="02 · Business opportunity" title="Who can start a CBG plant in India?" icon={Factory} />
      <p className="text-[15px] leading-8 text-slate-700">
        Prospective promoters do not necessarily need previous experience in renewable energy. Entrepreneurs from manufacturing, agriculture, infrastructure, logistics, trading, construction and other industrial sectors may explore CBG projects, subject to technical and commercial feasibility. Manufacturers may bring procurement and plant-operations experience; agriculture-linked businesses may have access to biomass or farmer networks; trading and logistics businesses may understand aggregation and transport; and industrial landowners may have infrastructure advantages, subject to land-use and site-suitability checks. First-time entrepreneurs and investors can also explore the sector by engaging suitable technical, financial and project-execution professionals.
      </p>
      <InlineInfo items={[
        ["Existing manufacturing businesses", "Industrial procurement, operations, maintenance and project-management experience may be useful when developing a new plant."],
        ["Agricultural businesses", "Relationships with farmers and access to agricultural residues or energy crops may support feedstock planning."],
        ["Trading and logistics businesses", "Material aggregation, transportation and supply-chain experience may help organise feedstock movement."],
        ["Industrial landowners", "Existing land and infrastructure may offer advantages, subject to land-use, site-suitability and statutory checks."],
        ["First-time entrepreneurs and investors", "New promoters can assess the opportunity by arranging suitable technical, financial and execution support."],
      ]} />

      <BlogHeading eyebrow="03 · Project readiness" title="Important questions to answer before investing in a CBG plant" icon={ClipboardCheck} />
      <p className="text-[15px] leading-8 text-slate-700">Before selecting a plant capacity or purchasing machinery, establish the basic project requirements. These questions form the foundation of project feasibility and help identify potential issues before significant investment is made.</p>
      <BulletList items={[
        "What types of feedstock are available near the proposed location, and who controls the supply?",
        "Can feedstock quantity, seasonality, moisture, contamination and delivered cost be verified?",
        "What plant capacity can realistically be supported by the available feedstock?",
        "Is the proposed land suitable for access, utilities, storage, process areas and statutory requirements?",
        "What utilities, storage and transportation arrangements will be required?",
        "How will the CBG be sold or delivered, and what buyer specifications apply?",
        "What are the estimated capital cost, operating cost and working-capital requirements?",
        "What financing arrangements and contingency funding are available?",
        "Which statutory permissions and environmental approvals may apply to the proposed project?",
      ]} />
      <DynamicCharts chart={chartData[0]} />

      <BlogHeading eyebrow="04 · Feedstock strategy" title="Feedstock selection for a CBG plant: availability, quality and supply security" icon={Leaf} />
      <p className="text-[15px] leading-8 text-slate-700">
        Feedstock is one of the most important factors in CBG plant planning. A plant's operational reliability depends on a suitable and dependable supply of organic material. The presence of agricultural waste or other organic materials in a region does not automatically establish that all of it can be economically collected and processed. Promoters must evaluate quantity, quality, seasonality, transportation, storage, contamination, pre-treatment requirements and delivered cost.
      </p>
      <InlineInfo items={feedstockOptions} />
      <h3 className="mt-6 font-extrabold text-[#071B40]">Build a delivered-feedstock cost—not just a farm-gate price</h3>
      <p className="mt-2 text-[15px] leading-8 text-slate-700">
        A realistic feedstock model should include purchase price, harvesting or collection, loading, transport, unloading, storage, pre-treatment, handling losses and quality-related variation. If a material is available free at source, it may still carry a significant delivered cost. Record expected quantity by month, distance, vehicle type, road conditions, moisture range, supply commitment and alternative buyers for each source.
      </p>
      <h3 className="mt-6 font-extrabold text-[#071B40]">How to assess whether feedstock can support the proposed capacity</h3>
      <BulletList items={[
        "Prepare a source register with supplier, location, material, quantity and season.",
        "Map collection routes and estimate transport time and delivered cost.",
        "Record moisture, total solids, volatile solids and other parameters relevant to the selected process.",
        "Assess storage requirements, seasonal lows and deterioration risks.",
        "Create a conservative supply case and a disruption contingency.",
        "Match the plant's feed system and digester design to actual feedstock characteristics.",
        "Plan representative sampling and laboratory testing where material composition may affect process design.",
      ]} />
      <DynamicCharts chart={chartData[1]} />

      <BlogHeading eyebrow="05 · Investment and returns" title="CBG plant project cost and profitability: what investors should calculate" icon={IndianRupee} />
      <p className="text-[15px] leading-8 text-slate-700">
        A headline project-cost figure is not a financial feasibility study. Capital cost depends on capacity, feedstock, process configuration, site conditions, technology, equipment specifications, civil scope, utilities, storage, gas compression, evacuation arrangements, safety systems and implementation schedule. A complete estimate should state what is included and excluded. Land, land development, boundary walls, internal roads, drainage, electrical infrastructure, water systems, laboratory, fire and safety systems, pre-operative expenses, taxes, duties, interest during construction and contingency can materially change the funding requirement.
      </p>
      <InlineInfo items={costHeads} />
      <DynamicCharts chart={chartData[2]} />
      <h3 className="mt-6 font-extrabold text-[#071B40]">Separate revenue assumptions from guaranteed revenue</h3>
      <p className="mt-2 text-[15px] leading-8 text-slate-700">
        Potential revenue may include the sale of CBG and the sale or utilisation of digestate-derived products, subject to quality, applicable standards, market access and commercial arrangements. Do not assume every by-product will automatically find a buyer at a fixed price. CBG offtake arrangements, specifications, pricing terms, transportation, metering, connectivity and payment conditions must be checked against the actual buyer and current contract or scheme documents.
      </p>
      <h3 className="mt-6 font-extrabold text-[#071B40]">What a serious financial model should contain</h3>
      <BulletList items={[
        "Base, conservative and downside operating scenarios.",
        "Feedstock cost escalation and supply-interruption sensitivity.",
        "Plant availability, ramp-up period and annual maintenance assumptions.",
        "CBG sale price, offtake volume and payment-cycle assumptions.",
        "Digestate handling and realistic sales or utilisation assumptions.",
        "Debt-equity mix, interest, moratorium, repayment and debt-service coverage.",
        "Break-even analysis, cash-flow statement and sensitivity analysis.",
      ]} />
      <div className="my-5 rounded-2xl border border-blue-100 bg-blue-50 p-4 sm:p-5">
        <h3 className="flex items-center gap-2 font-extrabold text-[#071B40]"><Wallet size={19} aria-hidden="true" /> Financial planning reminders</h3>
        <BulletList items={[
          "Compare quotations on identical scope and technical specifications.",
          "Include working capital and construction-period funding.",
          "Stress-test feedstock cost, production, uptime and selling-price assumptions.",
          "Treat subsidies and incentives only according to current eligibility and approval; do not build viability on an unapproved incentive.",
          "A DPR supports lender appraisal but cannot guarantee a loan sanction, subsidy, production, profit or payback period.",
        ]} />
      </div>

      <BlogHeading eyebrow="06 · Project documentation" title="Why a Detailed Project Report (DPR) matters for a CBG plant" icon={ClipboardCheck} />
      <p className="text-[15px] leading-8 text-slate-700">
        A Detailed Project Report is an important document for evaluating and presenting a proposed CBG project. It brings together the project's technical, financial, operational and commercial information. A reliable DPR should be based on verified promoter, site, feedstock, engineering, vendor and financial inputs rather than generic assumptions.
      </p>
      <InlineInfo items={[
        ["Project overview", "Promoter details, project objectives, proposed capacity, location and project background."],
        ["Market and business assessment", "Proposed CBG sales route, market assessment, product specifications and commercial arrangements."],
        ["Feedstock assessment", "Material sources, availability, composition, seasonality, logistics and estimated delivered cost."],
        ["Technical details", "Process flow, technology selection, plant layout, equipment requirements, utilities and operating assumptions."],
        ["Project cost", "Land, civil works, machinery, installation, electrical systems, pollution control, pre-operative expenses and working capital."],
        ["Financial analysis", "Revenue assumptions, operating expenses, cash flow, funding requirements, debt-equity structure and sensitivity analysis."],
        ["Environmental and regulatory considerations", "Relevant approvals, environmental management, digestate handling, wastewater and safety requirements."],
        ["Project implementation", "Procurement, construction, installation, commissioning and proposed implementation schedule."],
      ]} />
      <p className="text-[15px] leading-8 text-slate-700">A DPR supports project evaluation and lender appraisal. It does not guarantee financing, subsidy eligibility, statutory approvals, production, profitability or a particular payback period.</p>

      <BlogHeading eyebrow="07 · Licences and compliance" title="Licences, registrations and government approvals for a CBG plant" icon={ShieldCheck} />
      <p className="text-[15px] leading-8 text-slate-700">
        Licensing and regulatory compliance should be evaluated during project planning rather than left until construction or commissioning. The exact permissions depend on the project's location, land classification, process, feedstock, equipment, wastewater generation, emissions, gas storage and proposed operating arrangements. There is no single universal checklist applicable to every CBG plant. Begin by establishing the exact project profile and confirm applicability, sequence, forms and competent authorities for the specific project and current rules.
      </p>
      <h3 className="mt-5 font-extrabold text-[#071B40]">Important registration and approval areas to assess</h3>
      <BulletList items={[
        "Business and entity registrations, land-use and local development permissions.",
        "GOBARdhan registration, where applicable to the project and intended benefits or workflows.",
        "Consent to Establish and Consent to Operate, or other applicable permissions from the State Pollution Control Board / Pollution Control Committee.",
        "Environmental permissions or clearances, if triggered by the project's actual category, feedstock, process and site.",
        "Factory plan approval and factory licence, where applicable under the relevant state and law.",
        "Fire and emergency-safety approvals, electrical approvals and building permissions, as applicable.",
        "PESO or other competent-authority requirements for applicable pressure vessels, storage, handling or transport systems.",
        "Groundwater abstraction, water supply, wastewater, boiler, labour and other utility or operational permissions, where applicable.",
        "Product quality, metering, pipeline connectivity, transport and offtake requirements based on the chosen sales route.",
      ]} />
      <h3 className="mt-6 font-extrabold text-[#071B40]">Environmental compliance is also an engineering task</h3>
      <p className="mt-2 text-[15px] leading-8 text-slate-700">
        Environmental management should be reflected in the plant layout and process design. Wastewater generation and treatment, stormwater segregation, odour control, digestate storage and utilisation, solid-waste handling, air emissions, noise, greenbelt and emergency response should be addressed early. Relevant CPCB guidance and the State Board's current categorisation, consent conditions and directions should be checked for the specific project. A general categorisation reference does not replace project-specific legal review.
      </p>
      <h3 className="mt-6 font-extrabold text-[#071B40]">Build a project-specific approval matrix</h3>
      <BulletList items={[
        "Screen approval applicability for the exact site, process and feedstock.",
        "Prepare a document and drawing checklist with a responsible owner for each item.",
        "Keep the DPR, layout, process flow and statutory submissions technically consistent.",
        "Track submissions, authority queries and responses within the agreed project scope.",
        "Prepare pre-commissioning compliance checklists and organise records.",
      ]} />
      <p className="text-[15px] leading-8 text-slate-700">This approach can help reduce avoidable mismatches and repeated corrections. It does not remove statutory processing time or guarantee approval. Final decisions and timelines remain with the relevant authorities.</p>
      <DynamicCharts chart={chartData[3]} />

      <BlogHeading eyebrow="08 · Machinery and technology" title="CBG plant machinery and technology selection" icon={Factory} />
      <p className="text-[15px] leading-8 text-slate-700">
        Machinery selection should follow a technical assessment of the feedstock and proposed production capacity. Selecting equipment only because it is inexpensive or advertised for a particular capacity may create problems if its specifications do not match the actual material and operating conditions.
      </p>
      <BulletList items={[
        "Feedstock receiving, sorting and storage systems.",
        "Pre-treatment equipment such as suitable shredders, choppers, mixers and feeding systems.",
        "Anaerobic digesters, mixing systems, pumps, gas holders and associated equipment.",
        "Gas collection, cleaning and upgrading systems.",
        "Compressors, storage systems and product-dispatch infrastructure.",
        "Electrical systems, instrumentation, automation and process controls.",
        "Fire safety, emergency shutdown and other required safety systems.",
        "Digestate handling, wastewater management and pollution-control systems.",
      ]} />
      <h3 className="mt-6 font-extrabold text-[#071B40]">What to check before placing a machinery order</h3>
      <BulletList items={[
        "Technical specifications and scope of supply for each package.",
        "Design feedstock and operating conditions.",
        "Installed capacity and process configuration.",
        "Equipment datasheets, layout drawings, foundation loads and utility requirements.",
        "Electrical, instrumentation, gas-quality and delivery interfaces.",
        "Warranty, spares, maintenance and service arrangements.",
        "Installation, commissioning and performance-testing responsibilities.",
        "Exclusions, taxes, freight, erection, commissioning and payment milestones.",
      ]} />
      <p className="text-[15px] leading-8 text-slate-700">Vendor quotations should be compared against the same technical scope. The lowest quotation is not necessarily the most suitable option.</p>

      <BlogHeading eyebrow="09 · Project execution" title="CBG plant project execution: from planning to commissioning" icon={TrendingUp} />
      <p className="text-[15px] leading-8 text-slate-700">
        A CBG plant requires coordinated execution across engineering, procurement, construction, statutory compliance and commissioning. The project lifecycle generally includes initial assessment, feedstock and site due diligence, feasibility, DPR and financing, engineering, approvals, procurement, civil and mechanical construction, installation, testing, commissioning and stabilisation.
      </p>
      <ol className="my-4 space-y-3">
        {[
          ["Initial project assessment", "Review promoter objectives, business background, proposed location, land, feedstock access, investment capacity and preferred project scale."],
          ["Feedstock and site due diligence", "Assess feedstock availability, quality, transportation, land suitability, utilities and site conditions."],
          ["Feasibility and DPR preparation", "Prepare the technical and financial basis of the project using verified data and appropriate assumptions."],
          ["Engineering and technology planning", "Develop the process configuration, technical specifications, equipment requirements and preliminary plant layout."],
          ["Regulatory and approval planning", "Identify applicable registrations, statutory permissions, environmental requirements and supporting documentation."],
          ["Financing and procurement", "Evaluate funding requirements, vendor quotations, technical scope, payment milestones and procurement schedules."],
          ["Civil and mechanical construction", "Coordinate foundations, structures, equipment installation, piping and related site works."],
          ["Electrical and instrumentation installation", "Complete electrical systems, controls, automation, safety systems and required utility connections."],
          ["Testing and commissioning", "Carry out relevant inspections, equipment testing, safety checks, process preparation, commissioning and operational-readiness activities."],
          ["Stabilisation and handover", "Review operating parameters, train personnel, organise technical records and address agreed handover requirements."],
        ].map(([title, description], index) => (
          <li key={title} className="flex min-w-0 gap-3 rounded-xl bg-slate-50 p-3 sm:p-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#005BB5] text-sm font-bold text-white">{index + 1}</span>
            <div className="min-w-0"><h3 className="font-extrabold text-[#071B40]">{title}</h3><p className="mt-1 text-sm leading-7 text-slate-600">{description}</p></div>
          </li>
        ))}
      </ol>
      <h3 className="mt-6 font-extrabold text-[#071B40]">How to prevent avoidable project delays</h3>
      <BulletList items={[
        "Maintain one agreed project scope and responsibility matrix.",
        "Use a master schedule covering engineering, approvals, procurement and construction interfaces.",
        "Maintain a document register with revision control.",
        "Track every project action with an owner, due date and dependency.",
        "Compare procurement proposals against common technical specifications.",
        "Maintain a commissioning-readiness checklist and handover records.",
      ]} />
      <DynamicCharts chart={chartData[4]} />

      <BlogHeading eyebrow="10 · Project support" title="How Compliance Mate can help you start a CBG plant" icon={ShieldCheck} />
      <p className="text-[15px] leading-8 text-slate-700">
        Compliance Mate supports entrepreneurs, investors and existing businesses planning to establish or diversify into the CBG and renewable energy sector. We begin by understanding the promoter's available resources, proposed location, feedstock, project objectives and current stage. Based on the agreed scope, we help identify gaps and organise the next project-planning activities.
      </p>
      <InlineInfo items={[
        ["Initial project screening", "Promoter discussion, project information review and gap assessment."],
        ["Feedstock and site assessment support", "Feedstock mapping, location-suitability review, capacity-planning inputs and identification of missing technical information."],
        ["DPR and project planning", "Project-cost estimation, financial inputs, technical documentation and DPR preparation or coordination."],
        ["Machinery and technology coordination", "Technical information, equipment comparisons, vendor quotations and scope coordination."],
        ["Licensing and regulatory compliance", "Approval applicability screening, documentation checklists and application coordination within the agreed scope."],
        ["Project execution coordination", "Milestone tracking, coordination of agreed deliverables, documentation and commissioning-readiness support."],
      ]} />
      <p className="text-[15px] leading-7 text-slate-600">
        The exact deliverables, responsibilities, exclusions, site requirements and professional fees should be agreed in writing before engagement. Compliance Mate does not guarantee government approvals, loan sanctions, subsidies, plant production, profitability or fixed project timelines.
      </p>
      <div className="my-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a href={`tel:+91${PHONE_DISPLAY}`} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#005BB5] px-5 py-3 text-sm font-bold text-white hover:bg-[#00488f] sm:w-auto"><Phone size={16} aria-hidden="true" /> +91 {PHONE_DISPLAY}</a>
        <a href={FORM_LINK} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#80C900] px-5 py-3 text-sm font-extrabold text-[#071B40] hover:bg-lime-300 sm:w-auto">Register your project <ArrowRight size={16} aria-hidden="true" /></a>
      </div>

      <BlogHeading eyebrow="11 · Investment checklist" title="Important things to remember before investing in a CBG plant" icon={ClipboardCheck} />
      <BulletList items={[
        "Validate year-round feedstock availability before choosing plant capacity.",
        "Calculate delivered feedstock cost, including collection, transport and storage.",
        "Use laboratory and technical data to establish process assumptions.",
        "Assess land and utility suitability before finalising the layout.",
        "Prepare a project-specific DPR rather than relying on generic cost estimates.",
        "Compare machinery quotations using consistent specifications.",
        "Include working capital and construction-period funding.",
        "Evaluate CBG offtake and digestate arrangements realistically.",
        "Confirm applicable government approvals before starting construction.",
        "Plan wastewater, digestate, pollution control and safety systems at the design stage.",
        "Do not build project viability on an incentive that has not been approved.",
        "Establish clear responsibilities between the promoter, consultant, vendors and contractors.",
      ]} />

      <FAQ items={faqs} />

      <h2 className="mt-10 text-xl font-extrabold text-[#071B40]">Official references and further reading</h2>
      <ul className="my-4 space-y-2 pl-5 text-sm leading-6 text-slate-600">
        <li><a className="font-semibold text-[#005BB5] underline" href="https://gobardhan.gov.in/" target="_blank" rel="noreferrer">Unified GOBARdhan Portal</a> – registration workflows and scheme information.</li>
        <li><a className="font-semibold text-[#005BB5] underline" href="https://www.mopng.gov.in/en/refining/compressed-bio-gas" target="_blank" rel="noreferrer">Ministry of Petroleum and Natural Gas – Compressed Biogas</a> – SATAT background and sector information.</li>
        <li><a className="font-semibold text-[#005BB5] underline" href="https://cpcb.nic.in/" target="_blank" rel="noreferrer">Central Pollution Control Board</a> – environmental guidance and regulatory resources.</li>
      </ul>
      <p className="text-xs leading-5 text-slate-500">Regulations, schemes, eligibility, prices and approval procedures may change. Always verify current requirements with the competent authority, lender and relevant technical professionals before making an investment or filing an application.</p>

      <div className="my-8 rounded-3xl bg-gradient-to-br from-[#071B40] to-[#005BB5] p-5 text-white sm:p-7">
        <h2 className="text-2xl font-extrabold md:text-3xl">Planning to start your own CBG plant in India?</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-blue-50">Whether you are starting your first business, diversifying from another industry or reviewing an existing project, discuss your location, available feedstock, land, capacity, investment plan and project stage with Compliance Mate.</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={`tel:+91${PHONE_DISPLAY}`} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#80C900] px-5 py-3 text-sm font-extrabold text-[#071B40] hover:bg-lime-300 sm:w-auto"><Phone size={16} aria-hidden="true" /> Call +91 {PHONE_DISPLAY}</a>
          <a href={FORM_LINK} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/40 px-5 py-3 text-sm font-bold text-white hover:bg-white/10 sm:w-auto">Register your project <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="mt-5 flex min-w-0 flex-col gap-1 text-sm text-blue-50 sm:flex-row sm:flex-wrap sm:gap-x-5">
          <a href={`mailto:${EMAIL}`} className="break-all hover:underline">{EMAIL}</a>
          <a href={WEBSITE} target="_blank" rel="noreferrer" className="break-all hover:underline">www.compliancemate.co.in</a>
        </div>
      </div>

      <p className="mb-4 text-xs leading-5 text-slate-500"><strong>Disclaimer:</strong> Regulatory requirements, schemes, eligibility conditions, product specifications, prices and approval procedures may change. Verify current requirements with the competent authority, lender and relevant technical professionals before making an investment or submitting an application. Illustrative charts and planning examples are not vendor quotations, guaranteed yields, project-cost benchmarks or financial projections.</p>
    </article>
  );
}

export default function CBGCompleteGuide({ heroImageSrc = "", heroImageAlt = "" }) {
  return (
    <main className="min-h-screen w-full max-w-full overflow-x-clip bg-[#f5f8fc] text-slate-800">
      <div className="mx-auto w-full max-w-[1600px] px-3 py-5 sm:px-5 sm:py-7 md:px-7 md:py-9 xl:px-9 2xl:px-12">
        <div className="grid w-full min-w-0 grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(300px,350px)] xl:gap-8 2xl:grid-cols-[minmax(0,1fr)_minmax(320px,370px)]">
          <div className="w-full min-w-0">
            <UnifiedArticle heroImageSrc={heroImageSrc} heroImageAlt={heroImageAlt} />
          </div>
          <aside className="hidden w-full min-w-0 self-start xl:sticky xl:top-6 xl:block" aria-label="CBG project enquiry form">
            <div className="w-full min-w-0 overflow-visible"><StickyContactForm /></div>
          </aside>
          <div className="mt-2 w-full min-w-0 xl:hidden"><LeadForm compact /></div>
        </div>
      </div>
    </main>
  );
}
