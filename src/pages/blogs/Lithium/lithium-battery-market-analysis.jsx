import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import logo from "../../../assets/Logo.png";
import StickyContactForm from '../../../components/stickyForm';

// Framer Motion Variants for Fade In & Motion Effects
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
};


// Self-contained charts: no CDN script, global canvas IDs or Chart.js installation required.
// Data reproduces the source article's illustrative planning scenario.
function CollectionStrengthChart() {
  const points = [
    { label: 'Mobile batteries', value: 9.2 },
    { label: 'E-rickshaw batteries', value: 7.8 },
    { label: 'Car batteries', value: 8.5 },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-5" role="img" aria-label="Illustrative collection strength score out of ten">
      {points.map(({ label, value }) => (
        <div key={label}>
          <div className="mb-2 flex items-center justify-between gap-2 text-xs font-medium text-slate-700 sm:text-sm"><span>{label}</span><span>{value}/10</span></div>
          <div className="h-4 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-[#005BB5]" style={{ width: `${value * 10}%` }} /></div>
        </div>
      ))}
    </div>
  );
}

function SourceMixChart() {
  const segments = [
    { name: 'Repair shops', share: 30, color: '#005BB5' },
    { name: 'Fleet operators', share: 24, color: '#80C900' },
    { name: 'Service centres', share: 22, color: '#FF9800' },
    { name: 'Charging points', share: 12, color: '#7c3aed' },
    { name: 'Dealerships', share: 12, color: '#0d9488' },
  ];
  let running = 0;
  const gradient = segments.map(({ share, color }) => {
    const start = running;
    running += share;
    return `${color} ${start}% ${running}%`;
  }).join(', ');
  return (
    <div className="flex h-full flex-col items-center justify-center gap-5" role="img" aria-label="Illustrative source mix: repair shops 30 percent, fleets 24 percent, service centres 22 percent, charging points and dealerships 12 percent each">
      <div className="relative h-40 w-40 shrink-0 rounded-full sm:h-48 sm:w-48" style={{ background: `conic-gradient(${gradient})` }}>
        <div className="absolute inset-[27%] flex items-center justify-center rounded-full bg-slate-50 text-center text-xs font-bold text-[#00265E]">Source mix</div>
      </div>
      <div className="grid w-full grid-cols-1 gap-x-3 gap-y-2 sm:grid-cols-2">
        {segments.map(({ name, share, color }) => (
          <div key={name} className="flex items-center gap-2 text-xs text-slate-600"><span className="h-3 w-3 shrink-0 rounded-sm" style={{ backgroundColor: color }} />{name} ({share}%)</div>
        ))}
      </div>
    </div>
  );
}

function FutureRoadmapChart() {
  const data = [2, 5, 7, 10];
  const x = (i) => 35 + i * 100;
  const y = (v) => 182 - v * 15;
  return (
    <svg viewBox="0 0 360 220" className="h-full w-full" role="img" aria-label="Illustrative EV readiness progression: current 2, phase one 5, phase two 7 and phase three 10 out of ten">
      {[0, 2, 4, 6, 8, 10].map(v => <g key={v}><line x1="35" y1={y(v)} x2="338" y2={y(v)} stroke="#dbe4ee" strokeDasharray="4 5"/><text x="7" y={y(v)+4} fontSize="11" fill="#64748b">{v}</text></g>)}
      <path d={`M ${data.map((v,i) => `${x(i)} ${y(v)}`).join(' L ')}`} fill="none" stroke="#006400" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {data.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="5" fill="#80C900" stroke="#006400" strokeWidth="2" />)}
      {['Now','Phase 1','Phase 2','Phase 3'].map((label,i) => <text key={label} x={x(i)} y="207" fontSize="11" textAnchor="middle" fill="#475569">{label}</text>)}
    </svg>
  );
}

const LithiumBatteryMarketAnalysis = () => {
  useEffect(() => {
    const oldTitle = document.title;
    document.title = 'Lithium Battery Recycling Market Analysis India | Compliance Mate';
    let description = document.querySelector('meta[name="description"]');
    const created = !description;
    if (!description) {
      description = document.createElement('meta');
      description.setAttribute('name', 'description');
      document.head.appendChild(description);
    }
    const oldDescription = description.getAttribute('content');
    description.setAttribute('content', 'Compliance Mate market analysis of mobile, e-rickshaw and car battery collection, recycling supply chains and EV readiness in India.');
    return () => {
      document.title = oldTitle;
      if (created) description.remove();
      else if (oldDescription === null) description.removeAttribute('content');
      else description.setAttribute('content', oldDescription);
    };
  }, []);

  return (
    <>

    <div className="min-h-screen w-full overflow-x-hidden bg-[#f5f9ff] text-[#071B40] font-sans">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 md:py-10 lg:px-8">

        

        {/* Two-Column Layout Wrapper */}
        <div className="flex min-w-0 flex-col gap-8 xl:flex-row xl:items-start">
          <main className="min-w-0 flex-1">
            {/* HERO */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <a href="/blogs" className="text-sm font-semibold text-[#005BB5] hover:text-[#006400]">← All Blogs</a>
              <span className="rounded-full bg-[#80C900]/20 px-3 py-1 text-xs font-bold text-[#006400]">LITHIUM / MARKET ANALYSIS</span>
            </div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="hero bg-gradient-to-br from-[#e9f4ff] via-white to-[#e9f7dd] border border-[#80C900]/40 rounded-3xl p-5 sm:p-7 md:p-10 mb-8 shadow-sm"
        >
          <img src={logo} alt="Compliance Mate" className="mb-5 h-auto w-36 max-w-full rounded-xl bg-white/90 p-2 shadow-sm sm:w-44" />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="badge inline-block bg-slate-100 border border-slate-200 text-slate-800 px-4 py-2 rounded-full text-xs md:text-sm font-medium mb-6 max-w-full break-words text-center"
          >
            Recycling Market View | Present Batteries First
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-2xl md:text-5xl font-bold font-sans text-slate-900 leading-tight mb-6 break-words"
          >
            Lithium Battery Recycling Market Analysis: Mobile, E-Rickshaw and Car Battery Collection
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-slate-600 text-sm md:text-lg max-w-3xl leading-relaxed"
          >
            A practical battery recycling project begins with assessing available collection streams, including mobile batteries, e-rickshaw packs and vehicle batteries. Verify chemistry and volumes locally before designing processing capacity.
          </motion.p>
        </motion.div>
          
          {/* Main Content Column */}
          <div className="min-w-0 space-y-8 md:space-y-12">

            {/* Current Market Overview */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeIn}
              className="card bg-gradient-to-br from-slate-100 via-white to-emerald-50/50 bg-white text-[#071B40] border border-slate-200 rounded-3xl p-5 md:p-10 shadow-sm"
            >
              <h2 className="text-xl md:text-3xl font-bold font-sans text-slate-900 mb-6 break-words">What This Market Looks Like Today</h2>
              <p className="text-slate-600 text-sm md:text-base mb-6">
                The present battery market is driven by everyday use, repeated replacement cycles, and easy collection from local repair and service networks.
              </p>
              <p className="text-slate-600 text-sm md:text-base">
                A smart plant builds a mix of small-volume, medium-volume, and structured replacement batteries to stay active throughout the year.
              </p>

              <motion.div 
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 mt-10"
              >
                {[
                  { num: "3", label: "Current battery streams" },
                  { num: "1", label: "Collection network plan" },
                  { num: "2", label: "Market phases: present and future" },
                  { num: "100%", label: "Focus on practical feedstock" }
                ].map((stat, i) => (
                  <motion.div 
                    key={i} 
                    variants={scaleUp}
                    whileHover={{ y: -4 }}
                    className="bg-slate-50 border border-slate-200 rounded-2xl p-4 md:p-6 text-center flex flex-col justify-center min-w-0 shadow-sm"
                  >
                    <div className="text-xl md:text-2xl font-bold text-slate-900 mb-2 truncate">{stat.num}</div>
                    <div className="text-xs md:text-sm text-slate-600 break-words">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* ==================== RESPONSIVE DASHBOARD SECTION ==================== */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeIn}
              className="card bg-white text-[#071B40] border border-slate-200 rounded-3xl p-5 md:p-10 shadow-sm"
            >
              <h2 className="text-xl md:text-3xl font-bold font-sans text-slate-900 mb-4 text-center md:text-left break-words">Quick Visual Dashboard</h2>
              <p className="text-slate-600 mb-8 text-sm md:text-base text-center md:text-left">Illustrative planning scores and example collection-source distribution, not measured Indian market statistics. Replace with field survey data before relying on the charts.</p>

              <div className="space-y-12">
                {/* Present Collection Strength */}
                <div className="min-w-0">
                  <h3 className="text-base md:text-xl font-semibold text-slate-900 mb-4 text-center md:text-left break-words whitespace-normal">Present Collection Strength</h3>
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 md:p-6 shadow-sm">
                    <div className="h-64 md:h-72 relative w-full">
                      <CollectionStrengthChart />
                    </div>
                  </div>
                </div>

                {/* Collection Source Mix */}
                <div className="min-w-0">
                  <h3 className="text-base md:text-xl font-semibold text-slate-900 mb-4 text-center md:text-left break-words whitespace-normal">Collection Source Mix</h3>
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 md:p-6 shadow-sm">
                    <div className="flex justify-center">
                      <div className="w-full max-w-[280px] sm:max-w-[340px] h-80 relative">
                        <SourceMixChart />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Future Readiness Roadmap */}
                <div className="min-w-0">
                  <h3 className="text-base md:text-xl font-semibold text-slate-900 mb-4 text-center md:text-left break-words whitespace-normal">Future Readiness Roadmap</h3>
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 md:p-6 shadow-sm">
                    <div className="h-52 md:h-64 relative w-full">
                      <FutureRoadmapChart />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* ==================== MARKET PROFILE - RESPONSIVE BARS ==================== */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeIn}
              className="card bg-white text-[#071B40] border border-slate-200 rounded-3xl p-5 md:p-10 shadow-sm"
            >
              <h2 className="text-xl md:text-3xl font-bold font-sans text-slate-900 mb-6 break-words">Illustrative Market Profile of Three Battery Streams</h2>
              
              <p className="mb-5 text-xs text-slate-500">Percentages below illustrate a planning scenario; they are not verified collection statistics.</p>
              <div className="space-y-8">
                {[
                  { name: "Mobile batteries", strength: "92%", color: "from-[#005BB5] to-[#80C900]" },
                  { name: "E-rickshaw batteries", strength: "78%", color: "from-[#80C900] to-[#FF9800]" },
                  { name: "Car batteries", strength: "84%", color: "from-[#005BB5] to-[#80C900]" }
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-3 text-sm md:text-base text-slate-700">
                      <span className="font-medium">{item.name}</span>
                      <span className="font-semibold text-slate-900">{item.strength}</span>
                    </div>
                    <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: item.strength }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.2, ease: "easeOut" }}
                        className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ==================== DATABASE TABLE 1 - RESPONSIVE ==================== */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeIn}
              className="card bg-white text-[#071B40] border border-slate-200 rounded-3xl p-5 md:p-10 shadow-sm"
            >
              <h2 className="text-xl md:text-3xl font-bold font-sans text-slate-900 mb-6 break-words">Database: Present Battery Segments</h2>
              
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[600px] text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="text-left p-4 font-semibold text-slate-900">Battery type</th>
                      <th className="text-left p-4 font-semibold text-slate-900">Main source</th>
                      <th className="text-left p-4 font-semibold text-slate-900">Collection cycle</th>
                      <th className="text-left p-4 font-semibold text-slate-900">Business priority</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700 divide-y divide-slate-200">
                    <tr className="bg-white">
                      <td className="p-4 font-medium text-slate-900">Mobile batteries</td>
                      <td className="p-4">Consumers, repair shops</td>
                      <td className="p-4">Small packs, frequent</td>
                      <td className="p-4"><span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold border border-emerald-200">Very High</span></td>
                    </tr>
                    <tr className="bg-white">
                      <td className="p-4 font-medium text-slate-900">E-rickshaw batteries</td>
                      <td className="p-4">Fleet operators, charging points</td>
                      <td className="p-4">Regular replacement cycle</td>
                      <td className="p-4"><span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold border border-emerald-200">Very High</span></td>
                    </tr>
                    <tr className="bg-white">
                      <td className="p-4 font-medium text-slate-900">Car batteries</td>
                      <td className="p-4">Garages, service stations</td>
                      <td className="p-4">Structured replacement cycle</td>
                      <td className="p-4"><span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold border border-emerald-200">Very High</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* Mobile, E-Rickshaw Details */}
            <div className="grid gap-8">
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeIn}
                className="card bg-white text-[#071B40] border border-slate-200 rounded-3xl p-5 md:p-10 shadow-sm"
              >
                <h2 className="text-xl md:text-3xl font-bold font-sans text-slate-900 mb-6 break-words">Mobile Batteries: The Small but Steady Stream</h2>
                <p className="text-slate-600 text-sm md:text-base mb-6">
                  Mobile batteries come in small units, but they are available in large numbers. They help the plant build a dependable collection pipeline.
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-sm md:text-base space-y-1 text-slate-700">
                  <div><strong className="text-slate-900">Best collection source:</strong> Repair shops</div>
                  <div><strong className="text-slate-900">Planning value:</strong> Steady volume</div>
                </div>
              </motion.div>

              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeIn}
                className="card bg-white text-[#071B40] border border-slate-200 rounded-3xl p-5 md:p-10 shadow-sm"
              >
                <h2 className="text-xl md:text-3xl font-bold font-sans text-slate-900 mb-6 break-words">E-Rickshaw Batteries: The City Market Opportunity</h2>
                <p className="text-slate-600 text-sm md:text-base mb-6">
                  E-rickshaw batteries are a strong recycling source because they follow city transport movement and create repeated replacement cycles.
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-sm md:text-base space-y-1 text-slate-700">
                  <div><strong className="text-slate-900">Best collection source:</strong> Fleet operators</div>
                  <div><strong className="text-slate-900">Planning value:</strong> Repeatable source</div>
                </div>
              </motion.div>
            </div>

            {/* Car Batteries + Positioning */}
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeIn}
                className="card bg-white text-[#071B40] border border-slate-200 rounded-3xl p-5 md:p-10 shadow-sm"
              >
                <h2 className="text-xl md:text-3xl font-bold font-sans text-slate-900 mb-6 break-words">Car Batteries: The Structured Channel</h2>
                <p className="text-slate-600 text-sm md:text-base">
                  Car batteries are one of the cleanest sources to organize because they move through service stations, garages, and dealerships.
                </p>
              </motion.div>
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeIn}
                className="card bg-white text-[#071B40] border border-slate-200 rounded-3xl p-5 md:p-10 shadow-sm"
              >
                <h2 className="text-xl md:text-3xl font-bold font-sans text-slate-900 mb-6 break-words">How the Plant Should Position Itself</h2>
                <ul className="space-y-3 text-slate-700 text-sm md:text-base">
                  <li>• Focus on mobile, e-rickshaw, and car batteries first</li>
                  <li>• Build direct tie-ups with repair shops and fleet operators</li>
                  <li>• Use today’s market to prepare systems for EV batteries tomorrow</li>
                </ul>
              </motion.div>
            </div>

            {/* Case Study + Future Plan */}
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeIn}
                className="card bg-white text-[#071B40] border border-slate-200 rounded-3xl p-5 md:p-10 shadow-sm"
              >
                <h2 className="text-xl md:text-3xl font-bold font-sans text-slate-900 mb-6 break-words">Case Study: City Collection Network</h2>
                <p className="text-slate-600 text-sm md:text-base">
                  A practical recycling model connects mobile repair shops, e-rickshaw charging points, and car service centres in the same region.
                </p>
              </motion.div>
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeIn}
                className="card bg-white text-[#071B40] border border-slate-200 rounded-3xl p-5 md:p-10 shadow-sm"
              >
                <h2 className="text-xl md:text-3xl font-bold font-sans text-slate-900 mb-6 break-words">Future Plan: EV Battery Readiness</h2>
                <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    { phase: "Phase 1", title: "Build present collection base" },
                    { phase: "Phase 2", title: "Upgrade safety systems" },
                    { phase: "Phase 3", title: "Enter EV battery recycling" }
                  ].map((item, i) => (
                    <motion.div key={i} variants={scaleUp} whileHover={{ y: -3 }} className="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-center flex flex-col justify-between min-w-0 shadow-sm">
                      <div className="text-xs font-semibold text-slate-900">{item.phase}</div>
                      <div className="text-[11px] md:text-xs text-slate-600 font-medium mt-2 leading-tight break-words">{item.title}</div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </div>

            {/* ==================== DATABASE TABLE 2 - RESPONSIVE ==================== */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeIn}
              className="card bg-white text-[#071B40] border border-slate-200 rounded-3xl p-5 md:p-10 shadow-sm"
            >
              <h2 className="text-xl md:text-3xl font-bold font-sans text-slate-900 mb-6 break-words">Quick Database: Market Action Plan</h2>
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[550px] text-xs md:text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="text-left p-4 font-semibold text-slate-900">Focus area</th>
                      <th className="text-left p-4 font-semibold text-slate-900">Current action</th>
                      <th className="text-left p-4 font-semibold text-slate-900">Future benefit</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700 divide-y divide-slate-200">
                    <tr className="bg-white"><td className="p-4 font-medium text-slate-900">Mobile batteries</td><td className="p-4">Build shop-level collection</td><td className="p-4">Stable daily feedstock</td></tr>
                    <tr className="bg-white"><td className="p-4 font-medium text-slate-900">E-rickshaw batteries</td><td className="p-4">Sign fleet tie-ups</td><td className="p-4">Recurring bulk returns</td></tr>
                    <tr className="bg-white"><td className="p-4 font-medium text-slate-900">Car batteries</td><td className="p-4">Link garages</td><td className="p-4">Structured inflow</td></tr>
                    <tr className="bg-white"><td className="p-4 font-medium text-slate-900">EV readiness</td><td className="p-4">Plan safety & logistics</td><td className="p-4">Future growth capacity</td></tr>
                  </tbody>
                </table>
              </div>
            </motion.div>

            <section className="rounded-3xl bg-gradient-to-r from-[#00265E] to-[#005BB5] p-6 text-center text-white shadow-sm sm:p-10">
              <h2 className="text-2xl font-extrabold sm:text-3xl">Plan Your Battery Recycling Project</h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/90 sm:text-base">Compliance Mate supports project feasibility studies, bankable DPR preparation, environmental approvals, and battery recycling plant planning.</p>
              <a href="/contact" className="mt-6 inline-flex rounded-xl bg-[#80C900] px-6 py-3 font-bold text-[#00265E] transition hover:bg-white">Discuss Your Project</a>
            </section>
            {/* Conclusion */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              whileHover={{ scale: 1.01 }}
              className="card bg-gradient-to-br from-slate-50 via-white to-emerald-50/40 border border-slate-200 rounded-3xl p-5 md:p-10 text-center shadow-sm"
            >
              <h2 className="text-xl md:text-3xl font-bold font-sans text-slate-900 mb-6 break-words">Conclusion</h2>
              <p className="text-slate-600 text-sm md:text-base max-w-3xl mx-auto leading-relaxed">
                A viable battery recycling strategy starts with verifying local waste-battery availability, chemistry and lawful collection channels. Collection of mobile, e-rickshaw and vehicle batteries can inform future EV-battery capabilities, but different chemistries require suitable handling and recycling routes.
              </p>
            </motion.div>

          </div>
          </main>

          {/* ── STICKY SIDEBAR ── */}
          <aside className="hidden xl:block w-[280px] min-w-0 shrink-0 self-start" style={{ position: "sticky", top: "7rem" }}>
            <StickyContactForm sticky={false} />
          </aside>

        </div>
      </div>
    </div>
    </>
  );
};

export default LithiumBatteryMarketAnalysis;