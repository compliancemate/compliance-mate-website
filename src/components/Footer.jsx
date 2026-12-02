<<<<<<< HEAD
import { FaInstagram,FaYoutube,FaFacebookF,FaLinkedinIn,FaTwitter,FaGoogle,FaWhatsapp,FaPhoneAlt,FaEnvelope,FaMapMarkerAlt } from 'react-icons/fa';
import { Leaf,ArrowRight,ArrowUp } from 'lucide-react';
const PHONE='9773870268', EMAIL='info@compliancemate.co.in';
const ADDRESS='H 161, Office, BSI Business Park, 09, Sector 63 Rd, H Block, Sector 63, Noida, Uttar Pradesh 201301';
const MAP_URL='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(ADDRESS);
const WHATSAPP_URL=`https://wa.me/91${PHONE}?text=`+encodeURIComponent('Hello Compliance Mate, I would like to enquire about your services.');
const SOCIAL_URLS={instagram:'https://www.instagram.com/compliancemate.co.in/?hl=en',youtube:'',facebook:'https://www.facebook.com/profile.php?id=61596865203828',linkedin:'www.linkedin.com/in/compliance-mate-408449452',twitter:' https://x.com/Compliancemate_'};
const socials=[['Instagram',FaInstagram,SOCIAL_URLS.instagram],['YouTube',FaYoutube,SOCIAL_URLS.youtube],['Facebook',FaFacebookF,SOCIAL_URLS.facebook],['LinkedIn',FaLinkedinIn,SOCIAL_URLS.linkedin],['X',FaTwitter,SOCIAL_URLS.twitter],['Google Maps',FaGoogle,MAP_URL],['WhatsApp',FaWhatsapp,WHATSAPP_URL]];
const quick=[['Home','/#home'],['About Us','/about'],['Services','/#services'],['Industries','/industries'],['Blogs','/blogs'],['Contact Us','/contact']];
const services=[['CBG & Biogas Plant Setup','/services/biogas'],['Licensing & Certification','/services/licensing-certification'],['EPR Compliance','/services/licensing-certification/extended-producer-responsibility'],['DPR & Feasibility Reports','/services/dpr-feasibility'],['Recycling Plant Consultancy','/services/recycling-consultancy'],['Bank Loan Assistance','/services/bank-loan-assistance']];
const heading='mb-3 border-l-[3px] border-primary-green pl-2 text-base font-bold text-white';
const list='grid gap-2 text-sm text-blue-100';
const linkClass='inline-flex items-center gap-2 transition hover:text-lime-300 before:size-1.5 before:shrink-0 before:rounded-full before:bg-lime-300 before:content-[\'\']';
export default function Footer({logoSrc}){return <footer className="relative isolate overflow-hidden bg-gradient-to-br from-[#071a36] via-dark-blue to-[#073e50] text-blue-100">
  <div className="h-[3px] bg-gradient-to-r from-primary-blue via-teal-500 to-primary-green"/>
  <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 py-5"><div className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl border border-lime-300/30 bg-lime-300/10 text-lime-300"><Leaf size={23}/></span><div><h2 className="text-lg font-bold leading-tight text-white">Ready to build a sustainable business?</h2><p className="mt-1 text-xs text-blue-100">Practical guidance for your next project.</p></div></div><div className="flex flex-wrap gap-2"><a href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-lime-300 px-4 py-2.5 text-sm font-bold text-dark-blue transition hover:bg-lime-200">Talk to an Expert <ArrowRight size={16}/></a><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/10"><FaWhatsapp/> WhatsApp</a></div></div>
    <div className="grid gap-x-7 gap-y-6 py-6 sm:grid-cols-2 lg:grid-cols-[1.2fr_.7fr_1.05fr_1.2fr]">
      <div><a href="/#home" className="flex items-center gap-3">{logoSrc&&<span className="flex h-14 w-24 shrink-0 items-center rounded-lg bg-white p-1"><img src={logoSrc} alt="Compliance Mate" className="h-full w-full object-contain"/></span>}<span><strong className="block text-base font-bold text-white">Compliance Mate</strong><small className="text-[11px] text-lime-300">Compliance. Clarity. Growth.</small></span></a><p className="my-3 max-w-xs text-sm leading-relaxed">Your partner for environmental licensing, CBG plant setup, recycling consultancy and bankable project reports.</p><div className="flex flex-wrap gap-2">{socials.filter(x=>x[2]).map(([name,Icon,url])=><a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name} title={name} className="grid size-8 place-items-center rounded-lg border border-white/20 text-blue-100 transition hover:-translate-y-0.5 hover:bg-lime-300 hover:text-dark-blue"><Icon size={15}/></a>)}</div></div>
      <div><h3 className={heading}>Explore</h3><ul className={list}>{quick.map(([name,href])=><li key={name}><a className={linkClass} href={href}>{name}</a></li>)}</ul></div>
      <div><h3 className={heading}>Our Services</h3><ul className={list}>{services.map(([name,href])=><li key={name}><a className={linkClass} href={href}>{name}</a></li>)}</ul></div>
      <div className="min-w-0"><h3 className={heading}>Let's Connect</h3><div className="grid gap-3 text-sm">{[[FaPhoneAlt,`tel:+91${PHONE}`,`+91 ${PHONE}`],[FaEnvelope,`mailto:${EMAIL}`,EMAIL],[FaMapMarkerAlt,MAP_URL,ADDRESS]].map(([Icon,href,label])=><a key={href} href={href} {...(href===MAP_URL?{target:'_blank',rel:'noopener noreferrer'}:{})} className="flex items-start gap-2 leading-relaxed transition hover:text-lime-300"><span className="grid size-7 shrink-0 place-items-center rounded-md bg-white/10 text-lime-300"><Icon size={14}/></span><span className="min-w-0 break-words">{label}{href===MAP_URL&&<span className="mt-1 block text-xs font-bold text-lime-300">Get directions ↗</span>}</span></a>)}</div></div>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 py-3 text-xs text-blue-100"><p>© {new Date().getFullYear()} Compliance Mate. All rights reserved.</p><div className="flex flex-wrap items-center gap-4"><a href="/about">About us</a><a href="/contact">Contact</a><a href="/blogs">Insights</a><button onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})} type="button" className="inline-flex items-center gap-1 font-bold text-lime-300">Back to top <ArrowUp size={13}/></button></div></div>
  </div>
</footer>}
=======
import {
  FaInstagram,
  FaYoutube,
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaGoogle,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { Leaf, ArrowRight, ArrowUp } from "lucide-react";
const PHONE = "9773870268",
  EMAIL = "info@compliancemate.co.in";
const ADDRESS =
  "H 161, Office, BSI Business Park, 09, Sector 63 Rd, H Block, Sector 63, Noida, Uttar Pradesh 201301";
const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(ADDRESS);
const WHATSAPP_URL =
  `https://wa.me/91${PHONE}?text=` +
  encodeURIComponent(
    "Hello Compliance Mate, I would like to enquire about your services.",
  );
const SOCIAL_URLS = {
  instagram: "",
  youtube: "",
  facebook: "",
  linkedin: "",
  twitter: "",
};
const socials = [
  ["Instagram", FaInstagram, SOCIAL_URLS.instagram],
  ["YouTube", FaYoutube, SOCIAL_URLS.youtube],
  ["Facebook", FaFacebookF, SOCIAL_URLS.facebook],
  ["LinkedIn", FaLinkedinIn, SOCIAL_URLS.linkedin],
  ["X", FaTwitter, SOCIAL_URLS.twitter],
  ["Google Maps", FaGoogle, MAP_URL],
  ["WhatsApp", FaWhatsapp, WHATSAPP_URL],
];
const quick = [
  ["Home", "/#home"],
  ["About Us", "/about"],
  ["Services", "/#services"],
  ["Industries", "/industries"],
  ["Blogs", "/blogs"],
  ["Contact Us", "/contact"],
];
const services = [
  ["CBG & Biogas Plant Setup", "/services/biogas"],
  ["Licensing & Certification", "/services/licensing-certification"],
  [
    "EPR Compliance",
    "/services/licensing-certification/extended-producer-responsibility",
  ],
  ["DPR & Feasibility Reports", "/services/dpr-feasibility"],
  ["Recycling Plant Consultancy", "/services/recycling-consultancy"],
  ["Bank Loan Assistance", "/services/bank-loan-assistance"],
];
const heading =
  "mb-3 border-l-[3px] border-primary-green pl-2 text-base font-bold text-white";
const list = "grid gap-2 text-sm text-blue-100";
const linkClass =
  "inline-flex items-center gap-2 transition hover:text-lime-300 before:size-1.5 before:shrink-0 before:rounded-full before:bg-lime-300 before:content-['']";
export default function Footer({ logoSrc }) {
  return (
    <footer className="relative isolate overflow-hidden bg-gradient-to-br from-[#071a36] via-dark-blue to-[#073e50] text-blue-100">
      <div className="h-[3px] bg-gradient-to-r from-primary-blue via-teal-500 to-primary-green" />
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 py-5">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-lime-300/30 bg-lime-300/10 text-lime-300">
              <Leaf size={23} />
            </span>
            <div>
              <h2 className="text-lg font-bold leading-tight text-white">
                Ready to build a sustainable business?
              </h2>
              <p className="mt-1 text-xs text-blue-100">
                Practical guidance for your next project.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-lime-300 px-4 py-2.5 text-sm font-bold text-dark-blue transition hover:bg-lime-200"
            >
              Talk to an Expert <ArrowRight size={16} />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-4 py-2.5 text-sm font-bold text-white hover:bg-white/10"
            >
              <FaWhatsapp /> WhatsApp
            </a>
          </div>
        </div>
        <div className="grid gap-x-7 gap-y-6 py-6 sm:grid-cols-2 lg:grid-cols-[1.2fr_.7fr_1.05fr_1.2fr]">
          <div>
            <a href="/#home" className="flex items-center gap-3">
              {logoSrc && (
                <span className="flex h-14 w-24 shrink-0 items-center rounded-lg bg-white p-1">
                  <img
                    src={logoSrc}
                    alt="Compliance Mate"
                    className="h-full w-full object-contain"
                  />
                </span>
              )}
              <span>
                <strong className="block text-base font-bold text-white">
                  Compliance Mate
                </strong>
                <small className="text-[11px] text-lime-300">
                  Compliance. Clarity. Growth.
                </small>
              </span>
            </a>
            <p className="my-3 max-w-xs text-sm leading-relaxed">
              Your partner for environmental licensing, CBG plant setup,
              recycling consultancy and bankable project reports.
            </p>
            <div className="flex flex-wrap gap-2">
              {socials
                .filter((x) => x[2])
                .map(([name, Icon, url]) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    title={name}
                    className="grid size-8 place-items-center rounded-lg border border-white/20 text-blue-100 transition hover:-translate-y-0.5 hover:bg-lime-300 hover:text-dark-blue"
                  >
                    <Icon size={15} />
                  </a>
                ))}
            </div>
          </div>
          <div>
            <h3 className={heading}>Explore</h3>
            <ul className={list}>
              {quick.map(([name, href]) => (
                <li key={name}>
                  <a className={linkClass} href={href}>
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={heading}>Our Services</h3>
            <ul className={list}>
              {services.map(([name, href]) => (
                <li key={name}>
                  <a className={linkClass} href={href}>
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <h3 className={heading}>Let's Connect</h3>
            <div className="grid gap-3 text-sm">
              {[
                [FaPhoneAlt, `tel:+91${PHONE}`, `+91 ${PHONE}`],
                [FaEnvelope, `mailto:${EMAIL}`, EMAIL],
                [FaMapMarkerAlt, MAP_URL, ADDRESS],
              ].map(([Icon, href, label]) => (
                <a
                  key={href}
                  href={href}
                  {...(href === MAP_URL
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex items-start gap-2 leading-relaxed transition hover:text-lime-300"
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-md bg-white/10 text-lime-300">
                    <Icon size={14} />
                  </span>
                  <span className="min-w-0 break-words">
                    {label}
                    {href === MAP_URL && (
                      <span className="mt-1 block text-xs font-bold text-lime-300">
                        Get directions ↗
                      </span>
                    )}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 py-3 text-xs text-blue-100">
          <p>
            © {new Date().getFullYear()} Compliance Mate. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/about">About us</a>
            <a href="/contact">Contact</a>
            <a href="/blogs">Insights</a>
            <button
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)",
                  ).matches
                    ? "instant"
                    : "smooth",
                })
              }
              type="button"
              className="inline-flex items-center gap-1 font-bold text-lime-300"
            >
              Back to top <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
>>>>>>> c151e94 (added usedoil section in navbar)
