import React, { useMemo, useState } from "react";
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
  FileText,
  IndianRupee,
  Leaf,
  Phone,
  ShieldCheck,
  TrendingUp,
  Wallet,
  Menu,
  X,
} from "lucide-react";

/*
  Compliance Mate – five client-acquisition CBG articles.
  Integration:
    1. Install chart/icon dependencies: npm install recharts lucide-react
    2. Save as src/Pages/CBGClientBlogs.jsx (adjust path/casing to your project).
    3. Render <CBGClientBlogs /> on the route you want to use.
    4. Pass one of these slugs to open a specific article:
       restart-business-with-cbg
       cbg-feedstock-selection
       cbg-project-cost-profitability
       cbg-approvals-compliance
       cbg-project-execution
  Notes:
    - Charts are illustrative planning examples, not market quotations or a bankable DPR.
    - Replace illustrative assumptions with site-specific vendor, feedstock, lab and financial data.
    - Lead form opens WhatsApp with the submitted enquiry. It does not claim to store data.
*/

const PHONE_DISPLAY = "9773870268";
const PHONE_WA = "919773870268";
const WEBSITE = "https://compliancemate.co.in";
const FORM_LINK = "https://forms.gle/fYcqZS7BQs4SK9A69";

const COLORS = ["#005BB5", "#80C900", "#FF9800", "#00265E", "#9CCBDF"];

const articles = [
  {
    slug: "restart-business-with-cbg",
    category: "Business opportunity",
    readTime: "9 min read",
    title: "Restart Your Business in the CBG Industry: A Practical Roadmap for New Investors",
    excerpt:
      "Already have experience in manufacturing, agriculture, trading or infrastructure? Understand how to evaluate a move into compressed biogas without committing capital blindly.",
    hero: "A new industry should begin with a verified plan—not an expensive guess.",
    problem:
      "Many entrepreneurs want to enter renewable energy but are unsure where to begin. They may have land, capital, industrial experience or access to biomass, yet lack a reliable feedstock plan, technical team, project report, approvals roadmap or buyer strategy.",
    solution:
      "Compliance Mate helps convert your existing business strengths into a structured CBG project proposal. We first assess what you already have, identify the gaps, and then define the work required before major investment.",
    sections: [
      {
        heading: "Can an entrepreneur from another industry enter CBG?",
        paragraphs: [
          "Yes. A promoter does not necessarily need to have operated a biogas plant before. However, a CBG project is an integrated industrial project involving biological processing, mechanical equipment, gas purification, compression, utilities, environmental management, logistics and commercial arrangements.",
          "Your experience in manufacturing, civil works, agriculture, logistics, project finance or industrial operations can be useful. The important step is to appoint capable technical and execution partners and validate the project assumptions independently.",
        ],
        bullets: [
          "Manufacturers can bring project management, procurement and plant operations experience.",
          "Agriculture-linked businesses may have access to crop residue, energy crops, cattle dung or farmer networks.",
          "Trading and logistics businesses may understand aggregation, transport and supply-chain management.",
          "Existing industrial landowners may have infrastructure advantages, subject to land-use and site suitability checks.",
        ],
      },
      {
        heading: "The first six questions to answer before investing",
        paragraphs: [
          "Do not start by selecting a machine or accepting a headline plant cost. Start with the fundamentals that determine whether a project can operate consistently.",
        ],
        bullets: [
          "What feedstock is available within an economical collection radius, and who controls it?",
          "Can quantity, seasonality, moisture, contamination and delivered cost be evidenced?",
          "What capacity is technically suitable for the feedstock—not merely attractive on a brochure?",
          "Is the land suitable for access, utilities, storage, process areas and statutory requirements?",
          "What route to market is realistic for the CBG and digestate products?",
          "Can the promoter arrange equity, debt, working capital and contingency funding?",
        ],
      },
      {
        heading: "How Compliance Mate supports a business restart or diversification",
        paragraphs: [
          "We begin with a promoter discussion and a project information review. We map your existing resources against the requirements of a CBG project and identify what needs to be arranged externally.",
          "Based on the scope agreed, our support can include preliminary feasibility, feedstock assessment, capacity planning, process and machinery coordination, project cost estimation, bankable DPR preparation, documentation support, regulatory approval planning and coordination with relevant stakeholders.",
          "If you are moving from a different industry, we explain the sequence of decisions in plain language so that you can evaluate the opportunity before placing major orders or making irreversible commitments.",
        ],
        bullets: [
          "Initial project screening and gap assessment.",
          "Feedstock and location suitability review.",
          "Capacity options and preliminary process configuration.",
          "Project cost heads, funding structure and working-capital considerations.",
          "DPR and supporting documentation based on verified inputs.",
          "Approval matrix and execution milestones.",
        ],
      },
      {
        heading: "Why delays and fragmented advice can become expensive",
        paragraphs: [
          "A project can lose time when the promoter receives disconnected advice from multiple parties: one party discusses machinery, another discusses subsidy, another prepares a report, and no one checks whether the assumptions match.",
          "Compliance Mate's approach is to establish a defined scope, document the information required, identify dependencies and communicate the next action. This does not remove statutory processing time or guarantee approvals, but it helps reduce avoidable rework caused by incomplete or inconsistent submissions.",
        ],
      },
    ],
    takeaways: [
      "Do not select capacity before validating feedstock.",
      "Do not treat subsidy as the foundation of project viability.",
      "Do not place machinery orders before process scope and interfaces are clear.",
      "Do not submit a DPR built on unverified supply, cost or revenue assumptions.",
    ],
    faqs: [
      {
        q: "Can I start a CBG project if my existing business is unrelated to renewable energy?",
        a: "Yes, subject to project feasibility, promoter capability, financing, feedstock access, land suitability and a competent technical and execution arrangement. Prior industry experience can help, but it does not replace project-specific due diligence.",
      },
      {
        q: "I have land but no technical knowledge. Can Compliance Mate guide me?",
        a: "We can assess the site information, identify the technical inputs required, help define a preliminary project scope and coordinate agreed DPR, planning, machinery and compliance workstreams. A site visit and verified data may be required.",
      },
      {
        q: "Can you help me move from another industry into CBG?",
        a: "Yes. We can begin with a promoter-level discussion, review your available resources and prepare a gap-and-action plan for a potential CBG project.",
      },
      {
        q: "Will you guarantee a bank loan or government subsidy?",
        a: "No. Loan sanctions and incentive eligibility are decided by the relevant bank or government authority under applicable rules. We can support project documentation and application coordination within the agreed scope.",
      },
      {
        q: "What should I share for an initial discussion?",
        a: "Share your proposed location, land details, available feedstock, approximate investment range, preferred capacity (if known) and your business background. If some details are unknown, we can identify what needs to be checked.",
      },
    ],
    chart: {
      title: "A sample CBG project readiness scorecard",
      subtitle:
        "Illustrative planning weights. The score is a discussion tool, not a certification or viability result.",
      type: "readiness",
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
  },
  {
    slug: "cbg-feedstock-selection",
    category: "Feedstock strategy",
    readTime: "10 min read",
    title: "Choosing the Right Feedstock for a CBG Plant: Availability, Cost and Supply Security",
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
  },
  {
    slug: "cbg-project-cost-profitability",
    category: "Investment & returns",
    readTime: "12 min read",
    title: "CBG Plant Project Cost and Profitability: What Investors Must Calculate Before Committing Funds",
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
  },
  {
    slug: "cbg-approvals-compliance",
    category: "Licences & compliance",
    readTime: "11 min read",
    title: "CBG Plant Registrations, Licences and Environmental Compliance: A Practical Approval Roadmap",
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
  },
  {
    slug: "cbg-project-execution",
    category: "Project execution",
    readTime: "10 min read",
    title: "From CBG DPR to Commissioning: How to Execute a Project Without Losing Time Between Vendors",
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
  },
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
    <div className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-xl ${compact ? "" : "lg:p-6"}`}>
      <div className="mb-4 flex items-center gap-2">
        <span className="rounded-xl bg-blue-50 p-2 text-[#005BB5]">
          <Phone size={19} />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#005BB5]">Talk to our team</p>
          <h3 className="text-lg font-extrabold text-[#071B40]">Discuss your CBG project</h3>
        </div>
      </div>
      <p className="mb-4 text-sm leading-6 text-slate-600">
        Share a few details. Our team can understand your requirement and discuss the next steps.
      </p>
      <form onSubmit={submit} className="space-y-3">
        <label className="block text-sm font-semibold text-slate-700">
          Your name *
          <input
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            required
            placeholder="Enter your name"
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#005BB5] focus:ring-2 focus:ring-blue-100"
          />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Contact number *
          <input
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            required
            inputMode="tel"
            placeholder="Enter phone number"
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#005BB5] focus:ring-2 focus:ring-blue-100"
          />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Project location
          <input
            value={form.location}
            onChange={(e) => update("location", e.target.value)}
            placeholder="City, state"
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#005BB5] focus:ring-2 focus:ring-blue-100"
          />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Current stage
          <select
            value={form.stage}
            onChange={(e) => update("stage", e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#005BB5] focus:ring-2 focus:ring-blue-100"
          >
            <option>Exploring a new CBG project</option>
            <option>Land or feedstock available</option>
            <option>Need DPR and project cost</option>
            <option>Need bank loan assistance</option>
            <option>Need registrations and approvals</option>
            <option>Existing project is delayed</option>
            <option>Want to restart / diversify my business</option>
          </select>
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Brief requirement
          <textarea
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            rows={3}
            placeholder="Capacity, feedstock, land or support required"
            className="mt-1.5 w-full resize-y rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-[#005BB5] focus:ring-2 focus:ring-blue-100"
          />
        </label>
        {error && <p role="alert" className="text-sm font-medium text-red-600">{error}</p>}
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#005BB5] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#00488f]"
        >
          Send project enquiry <ArrowRight size={16} />
        </button>
      </form>
      <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
        <a className="flex items-center gap-2 font-semibold text-[#071B40] hover:text-[#005BB5]" href={`tel:+91${PHONE_DISPLAY}`}>
          <Phone size={15} /> +91 {PHONE_DISPLAY}
        </a>
        <a className="block font-semibold text-[#005BB5] hover:underline" href={FORM_LINK} target="_blank" rel="noreferrer">
          Register your project
        </a>
        <a className="block text-slate-500 hover:text-[#005BB5]" href={WEBSITE} target="_blank" rel="noreferrer">
          compliancemate.co.in
        </a>
      </div>
      <p className="mt-3 text-[11px] leading-4 text-slate-400">
        Submitting opens WhatsApp with your enquiry details. No loan, subsidy, approval, production or return is guaranteed.
      </p>
    </div>
  );
}

function DynamicCharts({ chart }) {
  const [showMode, setShowMode] = useState("both");
  const [scale, setScale] = useState(100);
  const pieData = useMemo(
    () => chart.pie.map((item) => ({ ...item, value: Math.round((item.value * scale) / 100) })),
    [chart.pie, scale]
  );
  const barData = useMemo(
    () => chart.bars.map((item) => ({ ...item, value: Math.round((item.value * scale) / 100) })),
    [chart.bars, scale]
  );

  return (
    <section className="my-10 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#005BB5]">Interactive project visual</p>
          <h3 className="mt-1 text-xl font-extrabold text-[#071B40]">{chart.title}</h3>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{chart.subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {["both", "pie", "bar"].map((mode) => (
            <button
              key={mode}
              onClick={() => setShowMode(mode)}
              className={`rounded-full px-4 py-2 text-xs font-bold capitalize transition ${
                showMode === mode ? "bg-[#071B40] text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {mode === "both" ? "Both charts" : `${mode} chart`}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6 rounded-2xl bg-slate-50 p-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <label htmlFor={`scale-${chart.type}`} className="text-sm font-semibold text-slate-700">
            Visual scale adjustment
          </label>
          <span className="text-sm font-extrabold text-[#005BB5]">{scale}%</span>
        </div>
        <input
          id={`scale-${chart.type}`}
          type="range"
          min="70"
          max="130"
          step="5"
          value={scale}
          onChange={(e) => setScale(Number(e.target.value))}
          className="mt-3 w-full accent-[#005BB5]"
        />
        <p className="mt-1 text-xs text-slate-500">
          This control updates the chart values for demonstration; it does not change project feasibility or actual quantities.
        </p>
      </div>
      <div className={`mt-5 grid gap-6 ${showMode === "both" ? "lg:grid-cols-2" : "grid-cols-1"}`}>
        {(showMode === "both" || showMode === "pie") && (
          <div className="min-w-0 rounded-2xl border border-slate-100 p-3">
            <h4 className="px-2 pt-2 text-sm font-bold text-[#071B40]">Share breakdown</h4>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="46%" outerRadius={92} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                    {pieData.map((entry, index) => <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
        {(showMode === "both" || showMode === "bar") && (
          <div className="min-w-0 rounded-2xl border border-slate-100 p-3">
            <h4 className="px-2 pt-2 text-sm font-bold text-[#071B40]">Category comparison</h4>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 16, right: 12, left: 0, bottom: 36 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" angle={-18} textAnchor="end" interval={0} height={58} tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#005BB5" radius={[7, 7, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
      <p className="mt-4 rounded-xl border-l-4 border-[#80C900] bg-green-50 px-4 py-3 text-xs leading-5 text-slate-600">
        <strong>Important:</strong> {chart.note}
      </p>
    </section>
  );
}

function FAQ({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="my-10">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#005BB5]">Frequently asked questions</p>
      <h2 className="mt-2 text-2xl font-extrabold text-[#071B40]">Questions investors ask before starting</h2>
      <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
        {items.map((item, index) => (
          <div key={item.q} className="px-5">
            <button
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
              onClick={() => setOpen(open === index ? -1 : index)}
              aria-expanded={open === index}
            >
              <span className="font-bold text-[#071B40]">{item.q}</span>
              <ChevronDown className={`shrink-0 text-[#005BB5] transition ${open === index ? "rotate-180" : ""}`} size={18} />
            </button>
            {open === index && <p className="max-w-4xl pb-5 text-sm leading-7 text-slate-600">{item.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

function ArticleBody({ article }) {
  return (
    <>
      <div className="mb-8 rounded-3xl bg-gradient-to-br from-[#071B40] via-[#003d79] to-[#005BB5] p-6 text-white md:p-9">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-100">
          <span>{article.category}</span><span>•</span><span>{article.readTime}</span>
        </div>
        <h1 className="mt-4 max-w-4xl text-3xl font-black leading-tight md:text-5xl">{article.title}</h1>
        <p className="mt-5 max-w-3xl text-base leading-7 text-blue-50 md:text-lg">{article.hero}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={`tel:+91${PHONE_DISPLAY}`} className="inline-flex items-center gap-2 rounded-xl bg-[#80C900] px-5 py-3 text-sm font-extrabold text-[#071B40] hover:bg-lime-300">
            <Phone size={16} /> Call Compliance Mate
          </a>
          <a href={FORM_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">
            Register your project <ArrowRight size={16} />
          </a>
        </div>
      </div>

      <div className="prose prose-slate max-w-none">
        <p className="lead text-lg leading-8 text-slate-700">{article.excerpt}</p>
        <div className="my-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
            <div className="mb-3 flex items-center gap-2 font-extrabold text-red-800"><X size={18} /> The common problem</div>
            <p className="m-0 text-sm leading-7 text-slate-700">{article.problem}</p>
          </div>
          <div className="rounded-2xl border border-green-100 bg-green-50 p-5">
            <div className="mb-3 flex items-center gap-2 font-extrabold text-green-800"><CheckCircle2 size={18} /> A structured solution</div>
            <p className="m-0 text-sm leading-7 text-slate-700">{article.solution}</p>
          </div>
        </div>

        {article.sections.map((section, index) => (
          <section key={section.heading} className="my-9">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#071B40]">{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => <p key={paragraph.slice(0, 45)} className="mt-4 text-[15px] leading-8 text-slate-700">{paragraph}</p>)}
            {section.bullets && (
              <ul className="mt-4 space-y-2 pl-0">
                {section.bullets.map((bullet) => (
                  <li key={bullet} className="flex list-none gap-3 text-[15px] leading-7 text-slate-700">
                    <CheckCircle2 className="mt-1 shrink-0 text-[#80C900]" size={17} /> <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
            {index === 1 && <div className="my-8"><DynamicCharts chart={article.chart} /></div>}
          </section>
        ))}

        {article.takeaways && (
          <div className="my-9 rounded-2xl border border-blue-100 bg-blue-50 p-6">
            <h2 className="mt-0 flex items-center gap-2 text-xl font-extrabold text-[#071B40]"><ClipboardCheck size={21} /> Before you commit capital</h2>
            <ul className="mt-4 space-y-2 pl-0">
              {article.takeaways.map((item) => <li key={item} className="flex list-none gap-3 text-sm leading-7 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-[#005BB5]" size={16} />{item}</li>)}
            </ul>
          </div>
        )}

        <div className="my-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="flex items-start gap-3">
            <span className="rounded-xl bg-green-50 p-3 text-green-700"><Leaf size={23} /></span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#005BB5]">How Compliance Mate can help</p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#071B40]">Stop guessing. Start with a project-specific action plan.</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Discuss your location, feedstock, capacity, investment plan and current challenges with our team. We can identify the information required and explain the support that can be scoped for your project.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={`tel:+91${PHONE_DISPLAY}`} className="inline-flex items-center gap-2 rounded-xl bg-[#005BB5] px-5 py-3 text-sm font-bold text-white hover:bg-[#00488f]"><Phone size={16} /> +91 {PHONE_DISPLAY}</a>
                <a href={FORM_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#80C900] px-5 py-3 text-sm font-extrabold text-[#071B40] hover:bg-lime-300">Register your project <ArrowRight size={16} /></a>
              </div>
            </div>
          </div>
        </div>

        <FAQ items={article.faqs} />

        <section className="my-10 rounded-2xl bg-slate-50 p-5">
          <h2 className="text-lg font-extrabold text-[#071B40]">Official references and further reading</h2>
          <ul className="mt-3 space-y-2 pl-5 text-sm leading-6 text-slate-600">
            <li><a className="font-semibold text-[#005BB5] underline" href="https://gobardhan.gov.in/" target="_blank" rel="noreferrer">Unified GOBARdhan CBG ecosystem portal</a> – registration workflows and scheme information.</li>
            <li><a className="font-semibold text-[#005BB5] underline" href="https://www.mopng.gov.in/en/refining/compressed-bio-gas" target="_blank" rel="noreferrer">Ministry of Petroleum and Natural Gas – Compressed Bio Gas</a> – SATAT background and sector information.</li>
            <li><a className="font-semibold text-[#005BB5] underline" href="https://cpcb.nic.in/" target="_blank" rel="noreferrer">Central Pollution Control Board</a> – environmental guidance and regulatory resources.</li>
          </ul>
          <p className="mt-4 text-xs leading-5 text-slate-500">
            Regulations, schemes, eligibility, prices and approval procedures may change. Always verify current requirements with the competent authority, lender and relevant technical professionals before making an investment or filing an application.
          </p>
        </section>
      </div>
    </>
  );
}

function ArticleListing({ onSelect }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {articles.map((article, index) => (
        <button
          key={article.slug}
          onClick={() => onSelect(article.slug)}
          className="group rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#005BB5]">{article.category}</span>
            <span className="text-xs text-slate-400">{article.readTime}</span>
          </div>
          <h2 className="mt-4 text-xl font-extrabold leading-snug text-[#071B40] group-hover:text-[#005BB5]">{article.title}</h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">{article.excerpt}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[#005BB5]">Read article <ArrowRight size={16} /></span>
        </button>
      ))}
    </div>
  );
}

export default function CBGClientBlogs({ slug = "" }) {
  const [activeSlug, setActiveSlug] = useState(slug);
  const [mobileFormOpen, setMobileFormOpen] = useState(false);
  const activeArticle = articles.find((article) => article.slug === activeSlug);

  return (
    <main className="min-h-screen bg-[#f5f8fc] text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <a href={WEBSITE} className="text-lg font-black tracking-tight text-[#071B40]">
            COMPLIANCE <span className="text-[#005BB5]">MATE</span>
            <span className="mt-0.5 block text-[9px] font-bold tracking-[0.22em] text-slate-400">COMPLIANCE. CLARITY. GROWTH.</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
            <a href={WEBSITE} className="hover:text-[#005BB5]">Home</a>
            <a href={`${WEBSITE}/services`} className="hover:text-[#005BB5]">Services</a>
            <a href={`${WEBSITE}/blogs/biogas`} className="hover:text-[#005BB5]">Biogas blogs</a>
            <a href={`${WEBSITE}/contact`} className="hover:text-[#005BB5]">Contact</a>
          </nav>
          <a href={`tel:+91${PHONE_DISPLAY}`} className="hidden items-center gap-2 rounded-lg bg-[#005BB5] px-4 py-2.5 text-sm font-bold text-white md:inline-flex"><Phone size={15} /> Call us</a>
          <button className="rounded-lg border border-slate-200 p-2 md:hidden" onClick={() => setMobileFormOpen(!mobileFormOpen)} aria-label="Open enquiry form">
            {mobileFormOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {mobileFormOpen && <div className="border-t border-slate-100 p-4 md:hidden"><LeadForm compact /></div>}
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
        {!activeArticle ? (
          <>
            <div className="mb-9 max-w-3xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#005BB5]">Compliance Mate / CBG knowledge centre</p>
              <h1 className="mt-3 text-3xl font-black leading-tight text-[#071B40] md:text-5xl">Build your CBG project with clarity.</h1>
              <p className="mt-4 text-base leading-8 text-slate-600">
                Practical, investor-focused guidance on business entry, feedstock, project economics, approvals and execution.
              </p>
            </div>
            <ArticleListing onSelect={setActiveSlug} />
            <div className="mt-10 rounded-3xl bg-[#071B40] p-7 text-white md:p-10">
              <h2 className="text-2xl font-extrabold">Planning a compressed biogas plant?</h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-blue-100">Tell us about your location, feedstock and project stage. Start with a discussion about the next practical step.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={`tel:+91${PHONE_DISPLAY}`} className="rounded-xl bg-[#80C900] px-5 py-3 text-sm font-extrabold text-[#071B40]">Call +91 {PHONE_DISPLAY}</a>
                <a href={FORM_LINK} target="_blank" rel="noreferrer" className="rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white">Register your project</a>
              </div>
            </div>
          </>
        ) : (
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_350px]">
            <div className="min-w-0">
              <button onClick={() => setActiveSlug("")} className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-[#005BB5] hover:underline">← All CBG articles</button>
              <ArticleBody article={activeArticle} />
            </div>
            <aside className="hidden lg:block">
              <div className="sticky top-6">
                <LeadForm />
                <div className="mt-5 rounded-2xl bg-[#071B40] p-5 text-white">
                  <div className="flex items-center gap-2 text-[#80C900]"><ShieldCheck size={18} /><span className="text-xs font-bold uppercase tracking-[0.15em]">Project support</span></div>
                  <h3 className="mt-3 text-lg font-extrabold">One coordinated project roadmap.</h3>
                  <p className="mt-2 text-sm leading-6 text-blue-100">DPR, feedstock planning, project cost, approvals and execution coordination—scoped to your project requirements.</p>
                </div>
              </div>
            </aside>
            <div className="lg:hidden">
              <LeadForm compact />
            </div>
          </div>
        )}
      </div>

      <footer className="bg-[#071B40] px-4 py-8 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-black tracking-wide">COMPLIANCE MATE</p>
            <p className="mt-1 text-xs text-blue-200">CBG plant setup • DPR • Licensing • Project support</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-semibold">
            <a href={`tel:+91${PHONE_DISPLAY}`} className="hover:text-[#80C900]">+91 {PHONE_DISPLAY}</a>
            <a href={WEBSITE} className="hover:text-[#80C900]">compliancemate.co.in</a>
            <a href={FORM_LINK} target="_blank" rel="noreferrer" className="hover:text-[#80C900]">Register your project</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
