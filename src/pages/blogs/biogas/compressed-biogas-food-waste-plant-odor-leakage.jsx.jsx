import React from "react";
import StickyContactForm from "../../../components/stickyForm";

// Standalone JSX blog. React 19 hoists title/meta/link into document.head.
// On older React versions, use the site's existing head/SEO manager with the exported metadata.
export const blogMetadata = {
  title: "Food Waste Biogas Plant Odor & Leakage Prevention | Compliance Mate",
  description: "Prevent odor, methane leaks and slurry leakage in food waste biogas plants. Learn practical CBG design, safety, compliance and restart planning in India.",
  slug: "food-waste-biogas-plant-odor-leakage",
  canonical: "https://www.compliancemate.co.in/blogs/food-waste-biogas-plant-odor-leakage",
};
const headline = "How Do I Prevent Odor and Leakage Issues in a Food Waste Biogas Plant?";
const schema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline,
  description: blogMetadata.description,
  mainEntityOfPage: blogMetadata.canonical,
  author: { "@type": "Organization", name: "Compliance Mate", url: "https://www.compliancemate.co.in/" },
  publisher: { "@type": "Organization", name: "Compliance Mate" },
  inLanguage: "en-IN",
};
const references = [
  ["US EPA AgSTAR – Anaerobic Digester/Biogas System Operator Guidebook", "https://www.epa.gov/agstar/anaerobic-digesterbiogas-system-operator-guidebook"],
  ["UK Environment Agency – Biological waste treatment: emissions control", "https://www.gov.uk/guidance/biological-waste-treatment-appropriate-measures-for-permitted-facilities/11-emissions-control"],
  ["UK Environment Agency – Digestate and other outputs", "https://www.gov.uk/guidance/biological-waste-treatment-appropriate-measures-for-permitted-facilities/9-outputs"],
  ["OSHA – Hydrogen sulfide exposure evaluation and control", "https://www.osha.gov/hydrogen-sulfide/evaluating-controlling-exposure"],
  ["Central Pollution Control Board – Environmental Guidelines for CBG/Bio-CNG Plants (March 2022, in compiled guidelines)", "https://cpcb.nic.in/uploads/Categorization_Environmental_26102023.pdf"],
  ["PESO – Gas Cylinders Rules, 2016 (consult current amendments and applicable requirements)", "https://www.peso.gov.in/web/sites/default/files/2019-12/GCR_2016%20%281%29.pdf"],
];
const controls = [
  { area: "Waste reception", risk: "Decomposing food and spills", action: "Enclosed receiving area, scheduled deliveries and cleaning" },
  { area: "Pretreatment and feeding", risk: "Open hoppers and odorous air", action: "Containment, suitable extraction and air treatment" },
  { area: "Digestion", risk: "Seal failure and unstable biology", action: "Engineered containment and process monitoring" },
  { area: "Gas handling", risk: "Methane and hydrogen sulfide release", action: "Detection, inspection and verified repairs" },
  { area: "Digestate and wastewater", risk: "Residual gas, leachate and overflow", action: "Covered or enclosed handling and contained drainage" },
];
const faqs = [
  ["Do all food waste biogas plants smell bad?", "No. Raw food waste can create strong odors, but proper reception, containment, treatment and housekeeping can substantially reduce nuisance. An absolute zero-odor guarantee is not realistic."],
  ["Why does my plant smell like rotten eggs?", "Hydrogen sulfide (H2S) may be present in raw biogas or decomposing organic materials. The smell alone cannot establish the source or safety. Treat a suspected gas release as an emergency and rely on trained personnel and monitoring."],
  ["Can methane leakage be detected by smell?", "No. Methane itself is odorless. Use suitable calibrated gas detectors and a qualified leak detection programme; do not rely on odor."],
  ["How can I control food waste plant odors during summer or monsoon?", "Plan for rapid waste processing, enclosed reception, reliable odor extraction, protected storage, adequate drainage and contingency storage. Review the controls before seasonal changes and avoid letting untreated waste accumulate."],
  ["Can a biofilter remove all biogas odors?", "No. Biofilters can help treat suitably characterised extracted air, but their performance depends on design and maintenance. Sulfur loads or other contaminants may need additional treatment. They are not a substitute for gas-tight containment."],
  ["How do I prevent slurry leakage and leachate problems?", "Design impermeable receiving and storage areas, compatible tanks and pipework, contained drainage, secondary containment and overflow monitoring. Inspect structures and arrange professional repairs."],
  ["How much does odor control cost in a commercial CBG plant?", "It depends on waste throughput and composition, enclosure size, airflow requirements, emission loading, treatment technology and existing infrastructure. Compare installed cost and ongoing electricity, media, water, service and monitoring expenses."],
  ["Which government approvals are required for a food waste CBG plant?", "The approval list varies by location, feedstock, scale and gas handling arrangements. Review applicable pollution control, local, land, waste management, fire and compressed gas requirements with the authorities before procurement."],
  ["How much food waste is needed to produce one tonne of CBG?", "There is no universal conversion factor. Determine the feedstock's moisture, volatile solids, methane potential, conversion efficiency and upgrading recovery using representative testing and an engineering mass balance."],
  ["Can I start a food waste biogas business without previous experience?", "Yes, provided you develop a realistic project plan, secure dependable feedstock and offtake, retain technical expertise and arrange qualified operating personnel."],
  ["Is a commercial CBG plant profitable?", "It can be commercially viable when gas output, supply costs, operating expenses, uptime and offtake terms support the investment. Model cash flow and lower-production scenarios instead of depending on assumed guaranteed returns."],
  ["Can Compliance Mate help restart a plant with repeated odor complaints or leakage?", "Contact us to discuss an assessment of the site's process, existing assets, monitoring records, environmental controls, permissions and restart economics. Active gas emergencies must be handled immediately by the site's emergency response team."],
  ["How long does Compliance Mate take to start a CBG plant?", "A schedule must be based on the site, approvals, procurement, construction and biological start-up. Our aim is to reduce preventable delays through coordinated planning, not to promise a universal deadline."],
  ["Can Compliance Mate assist with EPC and PMC for a new plant?", "We can discuss a project-specific scope for feasibility, engineering coordination, project management, execution and commissioning support. Responsibilities and exclusions should be agreed in writing."],
];
const styles = `
.cm-food-waste-blog *{box-sizing:border-box}
.cm-food-waste-blog{margin:0;background:#f5f9fd;color:#24352e;font:17px/1.75 system-ui,sans-serif;width:100%;min-width:0}
.cm-food-waste-blog .cmfo-layout{width:100%;max-width:1440px;margin:auto;padding:clamp(16px,2.5vw,40px) clamp(16px,2vw,24px);display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,350px);gap:clamp(24px,2vw,32px);align-items:start}
.cm-food-waste-blog .cmfo-article{width:100%;min-width:0;max-width:none;overflow-wrap:anywhere}
.cm-food-waste-blog .cmfo-hero{display:block;width:100%;background:linear-gradient(135deg,#071B40,#003d79 55%,#005BB5);color:#fff;border-radius:24px;padding:clamp(24px,3vw,48px);margin:0 0 32px}
.cm-food-waste-blog .cmfo-hero h1{margin:16px 0 20px;font-size:clamp(30px,3.4vw,55px);font-weight:800;letter-spacing:-.025em;line-height:1.18;color:#fff}
.cm-food-waste-blog .cmfo-hero p{margin:0 0 14px;color:#fff;line-height:1.65;font-size:clamp(16px,1.2vw,20px)}
.cm-food-waste-blog .cmfo-hero .cmfo-kicker{font-size:13px;font-weight:750;letter-spacing:.13em;text-transform:uppercase;color:#fff}
.cm-food-waste-blog .cmfo-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
.cm-food-waste-blog .cmfo-actions a{display:inline-flex;align-items:center;justify-content:center;padding:12px 20px;border-radius:12px;text-decoration:none;font-size:15px;font-weight:750;line-height:1.5}
.cm-food-waste-blog .cmfo-actions .cmfo-call{background:#80C900;color:#071B40}
.cm-food-waste-blog .cmfo-actions .cmfo-register{color:#fff;border:1px solid rgba(255,255,255,.4)}
.cm-food-waste-blog .cmfo-actions .cmfo-register:hover{background:rgba(255,255,255,.1)}
.cm-food-waste-blog .cmfo-body{min-width:0;overflow-wrap:anywhere;padding:0 0 24px}
.cm-food-waste-blog .cmfo-body>section:first-child>h2{margin-top:0}
.cm-food-waste-blog .cmfo-sidebar{position:sticky;top:96px;align-self:start;min-width:0;width:100%;scroll-margin-top:112px}
.cm-food-waste-blog > footer{width:100%;max-width:1440px;margin:auto;padding:clamp(18px,4vw,48px);overflow-wrap:anywhere}
@media(max-width:1023px){.cm-food-waste-blog .cmfo-layout{grid-template-columns:minmax(0,1fr)}.cm-food-waste-blog .cmfo-sidebar{position:static;max-width:390px;margin:0 auto}}
@media(max-width:640px){.cm-food-waste-blog .cmfo-hero{padding:24px 20px;border-radius:20px}.cm-food-waste-blog .cmfo-actions a{width:100%}}
.cm-food-waste-blog .cmfo-body h2{font-size:clamp(23px,3vw,31px);line-height:1.3;margin-top:1.8em;color:#164d37}
.cm-food-waste-blog .cmfo-body h3{font-size:clamp(19px,2.3vw,23px);line-height:1.4}
.cm-food-waste-blog .cmfo-body a,.cm-food-waste-blog > footer a{color:#12613f;overflow-wrap:anywhere}
.cm-food-waste-blog a:focus-visible,.cm-food-waste-blog summary:focus-visible{outline:3px solid #167449;outline-offset:4px}
.cm-food-waste-blog .cmfo-body figure{margin:24px 0}
.cm-food-waste-blog .cmfo-body figcaption{font-size:14px;color:#47594e;margin-top:8px}
.cm-food-waste-blog .cm-process{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:12px;list-style:none;padding:0;margin:0}
.cm-food-waste-blog .cm-process li{background:#f0f7f3;border:1px solid #c9ded0;border-radius:10px;padding:16px}
.cm-food-waste-blog .cm-process strong{display:block;color:#164d37}
.cm-food-waste-blog .cm-warning{background:#fff4dc;border-left:4px solid #b57925;padding:16px 20px;margin:24px 0;border-radius:4px}
.cm-food-waste-blog .cm-warning p{margin:8px 0}
.cm-food-waste-blog .cm-cta{background:#eaf5ed;padding:clamp(16px,4vw,32px);border-radius:12px}
.cm-food-waste-blog .cm-cta h2{margin-top:0}
.cm-food-waste-blog .cmfo-body a.cm-button{display:inline-block;background:#17643d;color:white;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:700}
.cm-food-waste-blog footer{border-top:1px solid #ccd9d0}
.cm-food-waste-blog > footer nav{display:flex;flex-wrap:wrap;gap:12px 20px}
.cm-food-waste-blog .cmfo-body details{border-bottom:1px solid #d8e3dc;padding:14px 0}
.cm-food-waste-blog .cmfo-body summary{font-weight:650;cursor:pointer}
.cm-food-waste-blog .cmfo-body li+li{margin-top:6px}
.cm-food-waste-blog .cm-process li+li{margin-top:0}
@media(max-width:480px){.cm-food-waste-blog{font-size:16px}.cm-food-waste-blog .cmfo-body a.cm-button{width:100%;text-align:center}}
`;
export default function FoodWasteBiogasPlantOdorLeakage() {
  return (
    <>
      <title>{blogMetadata.title}</title>
      <meta name="description" content={blogMetadata.description} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={blogMetadata.canonical} />
      <meta property="og:type" content="article" />
      <meta property="og:title" content={headline} />
      <meta property="og:description" content={blogMetadata.description} />
      <meta property="og:url" content={blogMetadata.canonical} />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
      <style>{styles}</style>
      <div className="cm-food-waste-blog">
        <div className="cmfo-layout">
          <article className="cmfo-article">
            <header className="cmfo-hero" style={{ background: "linear-gradient(135deg, #071B40, #003d79 55%, #005BB5)", color: "#fff" }}>
              <p className="cmfo-kicker">Compliance Mate | CBG Engineering &amp; Business Guide</p>
              <h1 style={{ color: "#fff" }}>{headline}</h1>
              <p>Imagine that your food waste biogas plant is ready to generate revenue, but instead of focusing on gas production you are dealing with complaints from neighbours, wet patches around tanks and unexplained gas losses. These problems can affect your relationship with the community, the safety of your workforce and the economics of your project.</p>
              <p>The good news is that many odor and leakage problems can be reduced through the right plant design and disciplined operations. Whether you are installing a new compressed biogas (CBG) plant in India or trying to revive an existing project, plan for odor control and leakage prevention from the beginning rather than treating them as an afterthought.</p>
              <div className="cmfo-actions">
                <a className="cmfo-call" href="tel:+919773870268">Call Compliance Mate</a>
                <a className="cmfo-register" href="#cbg-project-enquiry">Register your project →</a>
              </div>
            </header>
            <div className="cmfo-body">
            <section>
              <h2>Why do food waste biogas plants develop odor and leakage issues?</h2>
              <p>Food waste degrades rapidly, particularly in warm conditions. Acids, sulfur compounds and other volatile substances released during decomposition may cause offensive odors. Raw biogas may contain hydrogen sulfide (H2S), while digestate handling can release ammonia and residual gas. Methane itself has no smell, so an odor-free area is not necessarily safe.</p>
              <p>Leakage can mean either escaping biogas from equipment or escaping liquid such as slurry, digestate and leachate from tanks, pipes or drainage. Both require attention, but they are different problems and must be assessed using appropriate methods.</p>
              <figure>
                <ol className="cm-process" aria-label="Food waste biogas plant odor control and leakage prevention by process area">
                  {controls.map(({area,risk,action}) => <li key={area}><strong>{area}</strong><span>{risk}</span><p>{action}</p></li>)}
                </ol>
                <figcaption>Food waste CBG plant control points: follow the material and gas throughout the facility to identify where emissions originate.</figcaption>
              </figure>
              <aside className="cm-warning" aria-label="Important gas safety information">
                <strong>Suspect an active biogas leak?</strong>
                <p>Move away from the affected area, alert the site's emergency response team and contact emergency services from a safe location as appropriate. Avoid ignition sources and operating electrical equipment in the suspected area. Do not enter tanks, pits or enclosed areas to investigate or rescue someone. Only qualified emergency responders should manage the incident and authorise re-entry.</p>
                <p>Never rely on the smell of H2S: exposure can disable the ability to smell it. <a href={references[3][1]}>See OSHA hydrogen sulfide guidance.</a></p>
              </aside>
            </section>
            <section>
              <h2>How to prevent odor in a food waste biogas plant</h2>
              <h3>1. Start controlling odors at the food waste receiving area</h3>
              <p>Coordinate collection and delivery so that untreated organic waste spends as little unnecessary time as possible on site. Use suitably enclosed receiving and processing areas, covered containers and prompt spill removal. Screen packaging, plastics and other unwanted materials. Separate clean rainwater from contaminated runoff and arrange controlled washwater collection.</p>
              <h3>2. Capture and treat odorous air</h3>
              <p>An engineered ventilation and extraction system can contain emissions at receiving bays, sorting areas, hoppers and digestate processing stations. Where appropriate, an enclosure may be designed to keep contaminated air from escaping, with exhaust directed to a suitable treatment system. Biofilters, chemical scrubbers and activated carbon may be options, depending on the air composition, volume and treatment objective.</p>
              <p>The right solution needs qualified design, suitable hazardous-area protection, commissioning and maintenance. A fragrance spray or an ordinary fan is not a substitute for source control. Extracted air treatment and raw biogas purification are distinct systems. <a href={references[1][1]}>Read the Environment Agency emissions-control guidance.</a></p>
              <h3>3. Maintain stable anaerobic digestion</h3>
              <p>Sudden changes in food waste composition or loading can upset the microorganisms responsible for gas production. Fats, salty materials and readily fermentable food waste require particular assessment. Track feedstock quality, temperature, pH, alkalinity, volatile fatty acids, gas composition and output against plant-specific operating limits. Have qualified process personnel investigate abnormal trends before they become a production problem.</p>
              <h3>4. Manage digestate and wastewater properly</h3>
              <p>Digested material can still produce residual gas and objectionable smells. Design digestate storage, separation and treatment for the actual volume and emission risk. Use compatible covered or enclosed systems, appropriate gas collection or air treatment and contained, impermeable handling areas. Arrange a lawful pathway for digestate reuse or disposal and plan for equipment downtime. <a href={references[2][1]}>See the Environment Agency digestate guidance.</a></p>
              <h3>5. Keep an odor management plan</h3>
              <p>Record complaints, location, weather, operating conditions and follow-up actions. Conduct risk-assessed boundary odor checks and investigate recurring patterns. Include responsibility for cleaning, extraction maintenance, waste backlog management and communication with neighbours. CPCB's March 2022 CBG guidelines also address monitoring odor nuisance near the boundary; check applicable current consent conditions with your state board.</p>
            </section>
            <section>
              <h2>How to prevent biogas leakage, methane emissions and slurry leakage</h2>
              <h3>Design gas-tight systems from the beginning</h3>
              <p>Specify compatible pipework, seals, membranes, valves and equipment suited to gas composition, temperature and pressure. Raw biogas can be corrosive in the presence of moisture and sulfur compounds. Have the engineering team address condensate management, gas storage, pressure protection and safe handling of excess gas. Never disable safety valves or ventilation to stop an odor complaint.</p>
              <h3>Commission and maintain leak detection systems</h3>
              <p>Require qualified personnel to perform appropriate integrity testing before commissioning and following relevant repairs. A risk-based leak detection and repair programme should include joints, valve connections, covers, compressor interfaces and upgrading equipment. Use calibrated, suitable instruments, document findings and confirm repairs through retesting. Gas detectors and alarms should be selected, located, tested and maintained according to the site hazard assessment and equipment specifications.</p>
              <p>Track gas production, storage, upgrading recovery and dispatch figures to flag unexplained losses, while accounting for measurement uncertainty. A gas balance is a useful diagnostic tool, not proof that the facility is leak-free. See the <a href={references[0][1]}>EPA AgSTAR operator guidebook</a> for engineering and maintenance context.</p>
              <h3>Prevent leaks from slurry lines, tanks and drainage</h3>
              <p>Use suitably designed liquid containment, tank construction, compatible waterproofing and pipe supports. Include secondary containment where appropriate, level monitoring and an engineered contingency plan for overflow or equipment failure. Inspect for deterioration, damaged seals and wet areas; arrange professional repair and investigate contamination rather than repeatedly covering a spill.</p>
              <h3>Protect workers during inspection and maintenance</h3>
              <p>Provide trained operators, hazardous gas monitoring, safe isolation procedures, appropriate protective equipment and emergency arrangements. Work on digesters, enclosed process equipment and pressurised gas systems requires authorised specialists. Never enter a confined space without a formal authorised system of work and rescue capability.</p>
            </section>
            <section>
              <h2>Benefits of investing in odor and leakage prevention</h2>
              <ul>
                <li><strong>Protect gas revenue:</strong> reducing avoidable methane losses can improve the amount of usable fuel available for sale.</li>
                <li><strong>Reduce avoidable maintenance costs:</strong> early detection can prevent some small defects from developing into costly failures.</li>
                <li><strong>Improve operational reliability:</strong> appropriate containment, monitoring and maintenance can reduce preventable downtime.</li>
                <li><strong>Support community confidence:</strong> managing nuisance and responding to complaints helps maintain better relationships.</li>
                <li><strong>Support environmental compliance:</strong> written inspection records, emissions control and contained drainage support the site's obligations.</li>
                <li><strong>Protect environmental value:</strong> limiting methane emissions helps preserve the potential climate benefits of converting food waste into fuel.</li>
              </ul>
              <h2>Common pitfalls that waste time and money</h2>
              <ul>
                <li>Building an open waste reception area and trying to add odor treatment after complaints.</li>
                <li>Selecting a biofilter or scrubber without measuring or estimating the relevant emission load.</li>
                <li>Assuming no smell means no gas leak, or attempting unqualified leak repairs.</li>
                <li>Purchasing machinery without matching the plant to variable food waste composition.</li>
                <li>Ignoring stormwater, contaminated drainage and digestate storage capacity.</li>
                <li>Omitting monitoring, media replacement, operator training and other recurring odor-control costs from the financial model.</li>
                <li>Leaving statutory compliance until civil construction is complete.</li>
              </ul>
              <p>Ask for an odor control philosophy, equipment scope, gas handling design, monitoring plan, maintenance budget and approval roadmap before committing to major expenditure. These are practical investment protections, not optional cosmetic improvements.</p>
            </section>
            <section>
              <h2>How Compliance Mate helps you start a food waste CBG plant from scratch</h2>
              <p>If you are new to the industry, you should not have to coordinate every technical vendor and approval independently. Compliance Mate can help bring the project into one planned sequence, beginning with an understanding of your feedstock, site, investment goals and proposed gas market.</p>
              <ol>
                <li><strong>Feasibility:</strong> assess food waste availability, suitable plant capacity, preliminary yield, site constraints and commercial assumptions.</li>
                <li><strong>Engineering coordination:</strong> review layouts, interfaces and provision for odor extraction, spill containment, gas safety and maintenance.</li>
                <li><strong>Procurement planning:</strong> compare technical offers, scope boundaries, cost estimates and acceptance criteria.</li>
                <li><strong>Compliance planning:</strong> establish applicable permissions and documentation responsibilities early.</li>
                <li><strong>Execution and commissioning:</strong> structure project management, quality checks, readiness reviews and operator-support requirements within the agreed EPC or PMC scope.</li>
              </ol>
              <h3>How we aim to reduce unnecessary start-up delays</h3>
              <p>Delays frequently arise when engineering, vendor selection, civil works and approvals are managed in isolation. We aim to identify dependencies early, coordinate activities in parallel where permitted, and make outstanding decisions visible. This helps reduce preventable rework and idle investment. Actual timelines depend on site readiness, vendors, statutory authorities and client decisions; neither approvals nor commissioning dates can be guaranteed.</p>
              <h2>Restart a stalled compressed biogas plant or enter CBG from another industry</h2>
              <p>If you already own a food waste biogas plant with poor gas production, repeated odor complaints or a prolonged shutdown, the first question is not which new equipment to buy. It is what caused the problem. We can help define a structured assessment of available records, process bottlenecks, equipment integrity, environmental controls, permits, feedstock contracts and restart economics. Any active safety issue must be resolved by qualified personnel before restart work proceeds.</p>
              <p>For industrialists and entrepreneurs moving into the renewable energy sector, we can help translate the opportunity into a practical business roadmap. Existing land or equipment can be considered only after verifying its technical and regulatory suitability. The objective is to invest in what the CBG project actually needs, not to duplicate usable assets unnecessarily.</p>
              <h2>Compliance support for food waste biogas and Bio-CNG plants in India</h2>
              <p>Depending on the location and proposed activities, a facility may require pollution control consents, applicable waste handling permissions, local and land-use approvals, fire and electrical clearances, and PESO-related requirements for relevant compressed gas operations. The exact list and timing must be verified for the project and current rules.</p>
              <p>Compliance Mate can help organise an approval register, identify required information, coordinate documentation and track dependencies. Raising approval issues before key procurement decisions can save avoidable rework. Final decisions remain with the relevant authorities. Our role and deliverables should be clearly defined in the project proposal.</p>
              <h2>Why should clients trust Compliance Mate?</h2>
              <p>For a CBG business, trust must come from clarity, technically justified decisions and accountable execution. We encourage clients to request an itemised scope of work, realistic cost assumptions, responsibility matrix, milestones and documented acceptance criteria. Rather than relying on promises about a quick start or guaranteed profits, compare proposals based on evidence, delivery scope, lifecycle costs and post-commissioning support.</p>
              <p>Our proposed approach brings feasibility, engineering, compliance and execution planning together, so that important issues such as odor and leakage are considered before construction rather than discovered after it. Contact us to discuss the services and responsibilities appropriate to your specific facility.</p>
            </section>
            <section>
              <h2>Frequently asked questions about food waste biogas and CBG plants</h2>
              {faqs.map(([question, answer]) => <details key={question} open><summary>{question}</summary><p>{answer}</p></details>)}
            </section>
            <section>
              <h2>Technical and regulatory references</h2>
              <p>These resources support the technical discussion. Overseas guidance is useful for engineering practice, not a statement of Indian legal requirements. Consult current Indian regulations, the relevant state pollution control board and project-qualified engineers for site-specific obligations.</p>
              <ul>{references.map(([label,url]) => <li key={url}><a href={url}>{label}</a></li>)}</ul>
            </section>
            <section className="cm-cta">
              <h2>Start or restart your compressed biogas business with Compliance Mate</h2>
              <p>Planning a commercial food waste biogas plant, facing odor complaints or trying to revive a stalled CBG facility? Share your plant location, planned capacity, feedstock type and current project stage. Let us discuss a suitable roadmap for your investment.</p>
              <p><strong>We welcome you if you want to do business with us and get in touch with us</strong></p>
              <a className="cm-button" href="https://wa.me/919773870268">Discuss your CBG project on WhatsApp</a>
              <p>+91 97738 70268</p>
            </section>
            </div>
          </article>
          <aside id="cbg-project-enquiry" className="cmfo-sidebar w-full min-w-0 self-start">
            <StickyContactForm sticky={false} />
          </aside>
        </div>
        <footer>
          <strong>Compliance Mate</strong>
          <p>Compressed biogas project consultancy, EPC and PMC coordination, and compliance support.</p>
          <nav aria-label="Social media and contact links">
            <a href="https://www.compliancemate.co.in/">Website</a>
            <a href="https://wa.me/919773870268">WhatsApp</a>
            <a href="https://www.instagram.com/reel/DhQWhkKqWqL/?utm_source=ig_web_copy_link&amp;fqnt=MzRlODBiNWFlZA==&amp;avpt=MzRlODBiNWFlZA==">Instagram</a>
            <a href="https://www.facebook.com/reel/3098870080459471">Facebook</a>
            <a href="https://x.com/Compliancemate_/status/2135402725479452987">X</a>
            <a href="https://www.linkedin.com/in/compliance-mate-408449452/">LinkedIn</a>
            <a href="https://www.linkedin.com/feed/update/urn:li:activity:7541168972256382976/">Latest video on LinkedIn</a>
          </nav>
        </footer>
      </div>
    </>
  );
}

