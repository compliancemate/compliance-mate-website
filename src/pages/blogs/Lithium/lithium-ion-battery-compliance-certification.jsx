import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import StickyContactForm from "../../../components/stickyForm";
import logo from "../../../assets/Logo.png";

// Framer Motion Animation Variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

const checklistItems = [
  {
    title: "State CTE/CTO requirements reviewed",
    description: "Pollution control board consent to establish and operate.",
  },
  {
    title: "Relevant BMS protection tests reviewed",
    description:
      "Overcharge, short circuit, and thermal cut-offs strictly calibrated.",
  },
  {
    title: "Applicable product testing planned",
    description:
      "Samples submitted to an accredited lab for BIS and AIS testing.",
  },
  {
    title: "CPCB EPR applicability and registration checked",
    description:
      "Registered as a Producer under Battery Waste Management Rules 2022.",
  },
];

const roadmap = [
  {
    number: "1",
    title: "Factory Setup: CTE & CTO",
    description: (
      <>
        Where applicable, obtain <strong>Consent to Establish (CTE)</strong>
        before construction or installation and <strong>Consent to Operate (CTO)</strong>
        before operations from the State Pollution Control Board. Requirements
        depend on the activity and local classification.
      </>
    ),
    tag: "State Level",
    tagClass: "bg-slate-100 text-slate-700",
  },
  {
    number: "2",
    title: "Cell & Pack Safety: BIS IS 16046",
    description: (
      <>
        The core standard (IS 16046:2018 / IEC 62133). Involves rigorous NABL
        lab testing for short circuits, thermal abuse, and crushing.{" "}
        <strong>Applicability depends on the product category and current BIS notifications.</strong>
      </>
    ),
    tag: "National / BIS",
    tagClass: "bg-blue-50 text-blue-700",
  },
  {
    number: "3",
    title: "EV Specific: AIS 156 Phase 2",
    description: (
      <>
        For eligible electric-vehicle applications, applicable AIS standards and
        type-approval requirements must be evaluated. Focuses heavily on smart BMS communication, thermal
        propagation, and water resistance (IP67).
      </>
    ),
    tag: "ARAI / ICAT",
    tagClass: "bg-emerald-50 text-emerald-700",
    featured: true,
  },
  {
    number: "4",
    title: "Transportation: UN 38.3",
    description: (
      <>
        Lithium batteries are classified as Class 9 Dangerous Goods. UN 38.3 testing is an important transport requirement for many lithium
        battery shipments; check the applicable mode-specific rules.
      </>
    ),
    tag: "International",
    tagClass: "bg-slate-100 text-slate-700",
  },
  {
    number: "5",
    title: "Sustainability: EPR Registration",
    description: (
      <>
        Under the Battery Waste Management Rules, applicable producers must
        register on the CPCB portal and meet EPR obligations according to their
        role and the current rules.
      </>
    ),
    tag: "CPCB Portal",
    tagClass: "bg-amber-50 text-amber-700",
  },
];

const faqItems = [
  {
    question: "How long does BIS IS 16046 certification take?",
    answer: (
      <>
        Timelines depend on the product category, laboratory scheduling,
        documentation and test outcomes. Without pre-compliance checks,
        rework or repeat testing may extend the process. Compliance Mate can help
        review requirements and prepare documentation before submission.
      </>
    ),
  },
  {
    question: "Can Compliance Mate help if our plant was sealed by the CPCB?",
    answer: (
      <>
        We can review the situation. If your plant was shut down due to BWM Rules 2022
        non-compliance (lack of EPR registration or unmet recycling targets),
        Compliance Mate can help assess the reasons for the order, organize
        corrective action documents, and guide you through the applicable
        procedures with the relevant authorities. Reopening depends on regulatory approval.
      </>
    ),
  },
  {
    question: "Is AIS 156 Phase 2 mandatory for all batteries?",
    answer: (
      <>
        No. AIS 156 is relevant to certain electric two- and three-wheeler
        applications, while other EV categories may use different standards.
        Solar ESS, medical devices and consumer electronics can also have
        different requirements. Compliance Mate can help map the applicable approvals.
      </>
    ),
  },
  {
    question: "Why do batteries fail the lab tests?",
    answer: (
      <>
        Common issues include poorly calibrated BMS protections, inadequate
        welding and excessive contact resistance, or unsuitable casing materials.
        Pre-compliance design reviews can help identify these risks before testing.
      </>
    ),
  },
];

function ArrowDownIcon({ open }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={`h-5 w-5 transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
    </svg>
  );
}

const LithiumIonBatteryComplianceCertification = () => {
  const [openFaq, setOpenFaq] = useState(null);
  const [checked, setChecked] = useState(
    checklistItems.map(() => false)
  );

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Lithium-Ion Battery Compliance & Certification Guide | Compliance Mate";
    const meta = document.querySelector('meta[name="description"]');
    const previousDescription = meta?.getAttribute('content');
    if (meta) meta.setAttribute('content', 'Compliance Mate guide to lithium-ion battery manufacturing compliance in India: CTE, CTO, BIS IS 16046, EV battery standards, UN 38.3 and CPCB EPR.');
    return () => {
      document.title = previousTitle;
      if (meta && previousDescription !== null) meta.setAttribute('content', previousDescription);
    };
  }, []);


  const readyCount = useMemo(
    () => checked.filter(Boolean).length,
    [checked]
  );
  const percentage = Math.round(
    (readyCount / checklistItems.length) * 100
  );

  const toggleChecklist = (index) => {
    setChecked((current) =>
      current.map((value, itemIndex) =>
        itemIndex === index ? !value : value
      )
    );
  };

  return (
    <>

      <div className="min-h-screen bg-[#f8fafc] text-[#071B40] font-sans pb-12 overflow-x-hidden">
        {/* Two-Column Layout Container (same as buy-selling blog) */}
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:flex lg:gap-6 lg:items-start lg:px-8">
          <main className="min-w-0 flex-1">
            {/* HERO */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="hero relative overflow-hidden bg-gradient-to-br from-[#00265E] via-[#005BB5] to-[#006400] text-white rounded-3xl mb-8 px-5 py-10 sm:px-8 md:px-12 md:py-16 shadow-xl"
            >
              <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />

              <div className="relative z-10 max-w-4xl mx-auto">
                <img src={logo} alt="Compliance Mate" className="mb-6 h-auto w-36 max-w-full rounded-xl bg-white/95 p-2 sm:w-48" />
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="inline-block mb-6 rounded-full bg-white/15 px-5 py-2 text-xs font-bold uppercase tracking-widest"
                >
                  Updated for 2026 Regulations
                </motion.span>

                <motion.h1
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="text-3xl md:text-5xl font-bold leading-tight mb-6"
                >
                  Lithium-Ion Manufacturing:
                  <br />
                  The Master Blueprint for Compliance & Certification
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="text-lg md:text-xl leading-relaxed opacity-95"
                >
                  Requirements vary by product and use case. Discover how Compliance Mate helps
                  you assess BIS IS 16046, EV battery standards, factory approvals
                  and Battery Waste Management Rules before launching your plant.
                </motion.p>
              </div>
            </motion.section>

            {/* Main Content Column */}
            <div className="min-w-0 space-y-8 md:space-y-12 px-0">
              {/* REALITY CHECK */}
              <motion.section
                id="reality"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={staggerContainer}
                className="bg-white border border-gray-200 rounded-3xl p-5 sm:p-6 md:p-10 shadow-sm"
              >
                <motion.h2 variants={fadeIn} className="text-2xl md:text-3xl font-bold mb-6">
                  The Reality Check: Why Licenses are Non-Negotiable
                </motion.h2>

                <motion.p variants={fadeIn} className="text-[#334155] mb-8 leading-relaxed">
                  The Lithium-ion market is exploding, but regulatory bodies
                  (BIS, CPCB, MoRTH) have tightened the noose on substandard
                  manufacturers. Producing highly volatile energy storage units
                  without strict adherence to safety and environmental
                  standards leads to immediate plant sealing, massive fines,
                  and brand destruction.
                </motion.p>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-5">
                    {[
                      [
                        "Safety & Thermal Runaway",
                        "Uncertified packs can pose fire risks. Check applicable product safety and EV type-approval requirements, including BMS protection and thermal propagation testing.",
                      ],
                      [
                        "Legal Market Access (BIS)",
                        "Applicable products covered by mandatory quality control orders must meet the relevant BIS requirements before sale or import.",
                      ],
                      [
                        "CPCB Penalties & BWM 2022",
                        "Noncompliance with applicable EPR requirements may lead to enforcement actions and environmental compensation.",
                      ],
                    ].map(([title, copy]) => (
                      <motion.div key={title} variants={fadeIn} className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600 text-sm font-bold">
                          !
                        </div>
                        <div>
                          <h4 className="font-semibold text-[#1f2937]">{title}</h4>
                          <p className="mt-1 text-sm text-[#64748b] leading-relaxed">{copy}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <motion.div variants={scaleUp} className="relative overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 p-6">
                    <p className="font-bold text-lg text-[#1f2937]">Did You Know?</p>
                    <div className="mt-4 text-2xl font-black text-[#80C900]">Technical readiness matters</div>
                    <p className="mt-2 text-sm text-[#64748b] leading-relaxed">
                      Early-stage product tests can reveal design, thermal management and
                      BMS configuration issues that need corrective action.
                    </p>
                    <div className="mt-5 rounded-r-xl border-l-4 border-blue-500 bg-blue-50 px-4 py-3">
                      <p className="text-sm font-medium text-blue-900">
                        Retesting may add cost and time. Plan pre-compliance checks and sample validation early.
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.section>

              {/* ROADMAP */}
              <motion.section
                id="roadmap"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={staggerContainer}
                className="bg-white border border-gray-200 rounded-3xl p-5 sm:p-6 md:p-10 shadow-sm"
              >
                <motion.div variants={fadeIn} className="mb-10">
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
                    Step-by-Step Guide
                  </span>
                  <h2 className="mt-2 text-2xl md:text-3xl font-bold">
                    The Complete Certification Roadmap
                  </h2>
                  <p className="mt-3 text-[#64748b] leading-relaxed">
                    From raw factory floors to legally selling high-capacity EV
                    packs, here are common approvals and tests to assess.
                  </p>
                </motion.div>

                <div className="grid gap-6 md:grid-cols-2">
                  {roadmap.map((item) => (
                    <motion.article
                      key={item.number}
                      variants={fadeIn}
                      whileHover={{ y: -3 }}
                      className={`rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition ${
                        item.featured ? "border-t-4 border-t-emerald-500" : ""
                      }`}
                    >
                      <div
                        className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl text-lg font-bold text-white ${
                          item.featured ? "bg-emerald-600" : "bg-slate-800"
                        }`}
                      >
                        {item.number}
                      </div>
                      <h3 className="text-lg font-bold text-[#1f2937]">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748b]">
                        {item.description}
                      </p>
                      <span
                        className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${item.tagClass}`}
                      >
                        {item.tag}
                      </span>
                    </motion.article>
                  ))}
                </div>
              </motion.section>

              {/* ADVANTAGE */}
              <motion.section
                id="advantage"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={staggerContainer}
                className="bg-slate-900 text-white rounded-3xl p-5 sm:p-6 md:p-10 shadow-sm overflow-hidden relative"
              >
                <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_20%_20%,white_1px,transparent_1px)] [background-size:28px_28px]" />
                
                <div className="relative z-10">
                  <motion.div variants={fadeIn} className="text-center mb-10">
                    <h2 className="text-2xl md:text-3xl font-bold">The Compliance Mate Advantage</h2>
                    <p className="mt-3 text-white/70 max-w-2xl mx-auto">
                      Why trusting consultants who only push paper will bankrupt
                      you, and how a technical assessment can improve your preparation
                      for certification.
                    </p>
                  </motion.div>

                  <div className="grid gap-6 lg:grid-cols-2">
                    <motion.div variants={fadeIn} className="rounded-2xl border border-red-400/20 bg-white/5 p-6">
                      <h3 className="flex items-center gap-2 text-xl font-bold text-red-300 mb-5">
                        <span>×</span> The &quot;Average Consultant&quot; Approach
                      </h3>
                      <div className="space-y-5">
                        {[
                          [
                            "Paperwork Only",
                            "They file forms without auditing your technical specs. When the battery reaches the NABL lab, it fails the overcharge test due to poor BMS logic.",
                          ],
                          [
                            "Hidden Timelines & Costs",
                            "Quote low initially, but charge extra every time the lab fails your battery. Months pass without legal market access.",
                          ],
                          [
                            "Ignorant of EPR",
                            "They ignore BWM 2022 rules, leaving you vulnerable to sudden CPCB raids and heavy environmental compensation fines.",
                          ],
                        ].map(([title, copy]) => (
                          <div key={title} className="flex gap-3">
                            <span className="text-red-300 font-bold">✗</span>
                            <div>
                              <h4 className="font-semibold text-white/90">{title}</h4>
                              <p className="mt-1 text-sm text-white/60 leading-relaxed">{copy}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>

                    <motion.div variants={fadeIn} className="rounded-2xl bg-white p-6 text-[#1f2937] relative overflow-hidden">
                      <div className="absolute right-0 top-0 h-full w-1 bg-emerald-500" />
                      <h3 className="flex items-center gap-2 text-xl font-bold mb-5">
                        <span className="text-emerald-600">✓</span> The Compliance Mate Blueprint
                      </h3>
                      <div className="space-y-5">
                        {[
                          [
                            "Pre-Compliance Engineering Audit",
                            "Our engineers audit your BMS logic, thermal packing, and laser welding specs before sending samples to the lab. We help identify potential issues before testing.",
                          ],
                          [
                            "Coordinated Certification Planning",
                            "We help plan testing, collect required documentation, and coordinate with relevant labs and agencies. Approvals and timelines depend on product conformity and authority review.",
                          ],
                          [
                            "Turnkey BWM 2022 Management",
                            "We support CPCB portal documentation and help plan ongoing compliance obligations, including EPR reporting where applicable.",
                          ],
                        ].map(([title, copy]) => (
                          <div key={title} className="flex gap-3">
                            <span className="text-emerald-600 font-bold">✓</span>
                            <div>
                              <h4 className="font-semibold">{title}</h4>
                              <p className="mt-1 text-sm text-[#64748b] leading-relaxed">{copy}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.section>

              {/* CHECKLIST */}
              <motion.section
                id="checklist"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeIn}
                className="bg-white border border-gray-200 rounded-3xl p-5 sm:p-6 md:p-10 shadow-sm"
              >
                <div className="text-center mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold">Compliance Readiness Checker</h2>
                  <p className="mt-2 text-sm text-[#64748b]">
                    Use this preliminary planning checklist; it does not certify legal readiness.
                  </p>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <p className="mt-3 text-center text-sm font-bold text-[#1f2937]">
                  {percentage}% of planning items reviewed
                </p>

                <div className="mt-8 space-y-3">
                  {checklistItems.map((item, index) => (
                    <label
                      key={item.title}
                      className="flex cursor-pointer items-start gap-4 rounded-2xl border border-gray-200 p-4 transition hover:bg-gray-50"
                    >
                      <input
                        type="checkbox"
                        checked={checked[index]}
                        onChange={() => toggleChecklist(index)}
                        className="mt-1 h-5 w-5 shrink-0 accent-emerald-600"
                      />
                      <span>
                        <span className="block font-semibold text-[#1f2937]">{item.title}</span>
                        <span className="mt-1 block text-xs text-[#64748b] leading-relaxed">
                          {item.description}
                        </span>
                      </span>
                    </label>
                  ))}
                </div>

                {percentage > 0 && (
                  <div
                    className={`mt-7 rounded-xl px-4 py-4 text-center text-sm font-semibold ${
                      percentage < 50
                        ? "bg-red-50 text-red-700"
                        : percentage < 100
                        ? "bg-amber-50 text-amber-700"
                        : "bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    {percentage < 50
                      ? "Your checklist is incomplete. Verify applicable approvals before beginning operations."
                      : percentage < 100
                      ? "Almost there. A single missing license can halt production. Let us help you cross the finish line."
                      : "All checklist items marked. Confirm actual compliance with the relevant authorities before operating."}
                  </div>
                )}
              </motion.section>

              {/* FAQ */}
              <motion.section
                id="faq"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={staggerContainer}
                className="bg-white border border-gray-200 rounded-3xl p-5 sm:p-6 md:p-10 shadow-sm"
              >
                <motion.h2 variants={fadeIn} className="text-2xl md:text-3xl font-bold text-center mb-8">
                  Frequently Asked Questions
                </motion.h2>

                <div className="space-y-3">
                  {faqItems.map((item, index) => {
                    const isOpen = openFaq === index;
                    return (
                      <motion.div
                        key={item.question}
                        variants={fadeIn}
                        className="overflow-hidden rounded-2xl border border-gray-200"
                      >
                        <button
                          type="button"
                          className="flex w-full items-center justify-between gap-4 bg-gray-50 px-5 py-4 text-left font-semibold text-[#1f2937] transition hover:bg-gray-100"
                          onClick={() =>
                            setOpenFaq((current) =>
                              current === index ? null : index
                            )
                          }
                          aria-expanded={isOpen}
                        >
                          <span>{item.question}</span>
                          <ArrowDownIcon open={isOpen} />
                        </button>

                        {isOpen && (
                          <div className="border-t border-gray-200 bg-white px-5 py-4 text-sm leading-relaxed text-[#64748b]">
                            {item.answer}
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </motion.section>

              {/* FINAL CTA */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                className="bg-gradient-to-br from-[#00265E] to-[#005BB5] text-white rounded-3xl p-10 md:p-14 text-center shadow-lg"
              >
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Stop Guessing. Start Scaling Legally.
                </h2>
                <p className="text-lg opacity-90 max-w-2xl mx-auto mb-8">
                  Whether you are setting up a new line or need to rescue a
                  struggling plant, our engineering and compliance teams
                  support your project planning and compliance process.
                </p>
                <a
                  href="mailto:info@compliancemate.co.in"
                  className="inline-flex rounded-xl bg-emerald-500 px-8 py-4 font-semibold text-white transition hover:bg-emerald-600"
                >
                  Consult the Certification Experts
                </a>
              </motion.div>
            </div>
          </main>

          {/* ── STICKY SIDEBAR (same as reference blog) ── */}
          <aside
            className="hidden xl:block w-[280px] flex-shrink-0 self-start"
            style={{ position: "sticky", top: "7rem" }}
          >
            <StickyContactForm sticky={false} />
          </aside>
        </div>
      </div>
    </>
  );
};

export default LithiumIonBatteryComplianceCertification;