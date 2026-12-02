import { useEffect, useRef, useState, useId } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Leaf,
  ShieldCheck,
  BookOpen,
  FileText,
  Recycle,
  
} from "lucide-react";

const links = [
  ["Home", "/#home"],
  ["About Us", "/about"],
  ["Services", "/#services", "services"],
  ["Industries", "/industries"],
  ["Blogs", "/blogs", "blogs"],
  ["Contact Us", "/contact"],
];
const menus = {
<<<<<<< HEAD
  services: [ ['CBG & Biogas Plant Setup','/services/biogas',Leaf], ['Licensing & Certification','/services/licensing-certification',ShieldCheck], ['EPR Compliance','/services/licensing-certification/extended-producer-responsibility',FileText], ['DPR & Project Feasibility','/services/dpr-feasibility',FileText], ['All Services','/#services',ArrowUpRight] ],
  blogs: [ ['All Blogs','/blogs',BookOpen], ['Biogas','/blogs/biogas',Leaf], ['License & Certification','/blogs/licensing-certification',ShieldCheck],  ['Lithium', '/blogs/lithium', FileText],
 ],
};

export default function Navbar({logoSrc, currentPath = '/', currentAnchor = ''}) {
  const [open,setOpen]=useState(null); const [mobile,setMobile]=useState(false); const root=useRef(null); const id=useId();
  const close=()=>{setOpen(null);setMobile(false)};
  useEffect(()=>{const outside=e=>{if(!root.current?.contains(e.target))close()};const key=e=>{if(e.key==='Escape')close()};document.addEventListener('pointerdown',outside);document.addEventListener('keydown',key);return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',key)}},[]);
  useEffect(()=>{setOpen(null);setMobile(false)},[currentPath,currentAnchor]);
  const active=href=>href==='/#home'?currentPath==='/'&&(!currentAnchor||currentAnchor==='home'):href==='/#services'?currentAnchor==='services'||currentPath.startsWith('/services/'):href==='/blogs'?currentPath.startsWith('/blogs'):currentPath===href;
  const itemClass=href=>`flex min-h-10 items-center rounded-lg px-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-primary-blue ${active(href)?'bg-blue-50 text-primary-blue':'text-dark-blue hover:bg-slate-50 hover:text-primary-blue'}`;
  const panel=kind=><div className="grid gap-1 p-2"><p className="px-3 py-2 text-[10px] font-extrabold tracking-widest text-emerald-800">{kind==='blogs'?'KNOWLEDGE & INSIGHTS':'OUR EXPERTISE'}</p>{menus[kind].map(([label,href,Icon])=><a key={href} href={href} onClick={close} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-dark-blue transition hover:bg-blue-50 hover:text-primary-blue"><Icon size={18} className="shrink-0 text-emerald-700"/>{label}<ArrowUpRight size={13} className="ml-auto shrink-0 text-slate-400"/></a>)}</div>;
  return <header ref={root} className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-lg">
    <div className="h-[3px] bg-gradient-to-r from-primary-blue via-teal-500 to-primary-green"/>
    <div className="mx-auto flex h-[64px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-7 lg:px-10">
      <a href="/#home" onClick={close} aria-label="Compliance Mate home" className="flex h-[54px] w-[132px] shrink-0 items-center overflow-hidden sm:w-[160px]">{logoSrc?<img src={logoSrc} alt="Compliance Mate" width="160" height="54" className="block h-full w-full object-contain object-left"/>:<span className="font-extrabold text-dark-blue">Compliance Mate</span>}</a>
      {/* <a href="/blogs/lithium-ion-manufacturing-master-blueprint" className="hidden items-center gap-2 rounded-lg bg-gradient-to-r from-primary-blue to-[#087a80] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:shadow-md sm:flex">  Read Lithium Manufacturing Blog <ArrowUpRight size={16}/></a> */}
      <nav aria-label="Main navigation" className="hidden items-center gap-1 xl:flex">{links.map(([name,href,kind])=><div key={name} className="relative flex items-center" onMouseEnter={()=>{if(kind)setOpen(kind);else setOpen(null)}} onMouseLeave={()=>setOpen(null)}><a href={href} className={itemClass(href)} aria-current={active(href)?'page':undefined} onClick={close}>{name}</a>{kind&&<><button type="button" aria-label={`Toggle ${name} menu`} aria-expanded={open===kind} onClick={()=>setOpen(kind)} className="grid size-8 place-items-center rounded-md text-dark-blue hover:bg-blue-50"><ChevronDown size={15} className={`transition-transform ${open===kind?'rotate-180':''}`}/></button>{open===kind&&<div className="absolute left-0 top-full w-[300px] pt-2"><div className="rounded-xl border border-slate-200 bg-white shadow-xl motion-safe:animate-fade-in">{panel(kind)}</div></div>}</>}</div>)}</nav>
      <div className="flex shrink-0 items-center gap-2"><a href="/contact" onClick={close} className="hidden items-center gap-2 rounded-lg bg-gradient-to-r from-primary-blue to-[#087a80] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:shadow-md sm:flex">Get Consultation <ArrowUpRight size={16}/></a><button type="button" onClick={()=>{setMobile(v=>!v);setOpen(null)}} aria-label={mobile?'Close navigation':'Open navigation'} aria-expanded={mobile} aria-controls={id} className="grid size-10 place-items-center rounded-lg border border-slate-200 text-dark-blue xl:hidden">{mobile?<X size={22}/>:<Menu size={22}/>}</button></div>
=======
  services: [
    ["CBG & Biogas Plant Setup", "/services/biogas", Leaf],
    [
      "Used Oil Recycling Plant Setup",
      "/services/used-oil-recycling",
      Recycle,
    ],

    [
      "Licensing & Certification",
      "/services/licensing-certification",
      ShieldCheck,
    ],
    [
      "EPR Compliance",
      "/services/licensing-certification/extended-producer-responsibility",
      FileText,
    ],
    ["DPR & Project Feasibility", "/services/dpr-feasibility", FileText],
    ["All Services", "/#services", ArrowUpRight],
  ],
  blogs: [
    ["All Blogs", "/blogs", BookOpen],
    ["Biogas", "/blogs/biogas", Leaf],
    ["License & Certification", "/blogs/licensing-certification", ShieldCheck],
  ],
};
export default function Navbar({
  logoSrc,
  currentPath = "/",
  currentAnchor = "",
}) {
  const [open, setOpen] = useState(null);
  const [mobile, setMobile] = useState(false);
  const root = useRef(null);
  const id = useId();
  const close = () => {
    setOpen(null);
    setMobile(false);
  };
  useEffect(() => {
    const outside = (e) => {
      if (!root.current?.contains(e.target)) close();
    };
    const key = (e) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [currentPath, currentAnchor]);
  const active = (href) =>
    href === "/#home"
      ? currentPath === "/" && (!currentAnchor || currentAnchor === "home")
      : href === "/#services"
        ? currentAnchor === "services" || currentPath.startsWith("/services/")
        : href === "/blogs"
          ? currentPath.startsWith("/blogs")
          : currentPath === href;
  const itemClass = (href) =>
    `flex min-h-10 items-center rounded-lg px-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-primary-blue ${active(href) ? "bg-blue-50 text-primary-blue" : "text-dark-blue hover:bg-slate-50 hover:text-primary-blue"}`;
  const panel = (kind) => (
    <div className="grid gap-1 p-2">
      <p className="px-3 py-2 text-[10px] font-extrabold tracking-widest text-emerald-800">
        {kind === "blogs" ? "KNOWLEDGE & INSIGHTS" : "OUR EXPERTISE"}
      </p>
      {menus[kind].map(([label, href, Icon]) => (
        <a
          key={href}
          href={href}
          onClick={close}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-dark-blue transition hover:bg-blue-50 hover:text-primary-blue"
        >
          <Icon size={18} className="shrink-0 text-emerald-700" />
          {label}
          <ArrowUpRight size={13} className="ml-auto shrink-0 text-slate-400" />
        </a>
      ))}
>>>>>>> c151e94 (added usedoil section in navbar)
    </div>
  );
  return (
    <header
      ref={root}
      className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-lg"
    >
      <div className="h-[3px] bg-gradient-to-r from-primary-blue via-teal-500 to-primary-green" />
      <div className="mx-auto flex h-[64px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-7 lg:px-10">
        <a
          href="/#home"
          onClick={close}
          aria-label="Compliance Mate home"
          className="flex h-[54px] w-[132px] shrink-0 items-center overflow-hidden sm:w-[160px]"
        >
          {logoSrc ? (
            <img
              src={logoSrc}
              alt="Compliance Mate"
              width="160"
              height="54"
              className="block h-full w-full object-contain object-left"
            />
          ) : (
            <span className="font-extrabold text-dark-blue">
              Compliance Mate
            </span>
          )}
        </a>
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 xl:flex"
        >
          {links.map(([name, href, kind]) => (
            <div
              key={name}
              className="relative flex items-center"
              onMouseEnter={() => {
                if (kind) setOpen(kind);
                else setOpen(null);
              }}
              onMouseLeave={() => setOpen(null)}
            >
              <a
                href={href}
                className={itemClass(href)}
                aria-current={active(href) ? "page" : undefined}
                onClick={close}
              >
                {name}
              </a>
              {kind && (
                <>
                  <button
                    type="button"
                    aria-label={`Toggle ${name} menu`}
                    aria-expanded={open === kind}
                    onClick={() => setOpen(kind)}
                    className="grid size-8 place-items-center rounded-md text-dark-blue hover:bg-blue-50"
                  >
                    <ChevronDown
                      size={15}
                      className={`transition-transform ${open === kind ? "rotate-180" : ""}`}
                    />
                  </button>
                  {open === kind && (
                    <div className="absolute left-0 top-full w-[300px] pt-2">
                      <div className="rounded-xl border border-slate-200 bg-white shadow-xl motion-safe:animate-fade-in">
                        {panel(kind)}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="/contact"
            onClick={close}
            className="hidden items-center gap-2 rounded-lg bg-gradient-to-r from-primary-blue to-[#087a80] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:shadow-md sm:flex"
          >
            Get Consultation <ArrowUpRight size={16} />
          </a>
          <button
            type="button"
            onClick={() => {
              setMobile((v) => !v);
              setOpen(null);
            }}
            aria-label={mobile ? "Close navigation" : "Open navigation"}
            aria-expanded={mobile}
            aria-controls={id}
            className="grid size-10 place-items-center rounded-lg border border-slate-200 text-dark-blue xl:hidden"
          >
            {mobile ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {mobile && (
        <nav
          id={id}
          aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-67px)] overflow-y-auto border-t border-slate-100 bg-white px-4 py-3 xl:hidden"
        >
          {links.map(([name, href, kind]) => (
            <div key={name}>
              <div className="flex items-center">
                <a
                  href={href}
                  className={`${itemClass(href)} flex-1`}
                  onClick={close}
                >
                  {name}
                </a>
                {kind && (
                  <button
                    type="button"
                    onClick={() => setOpen((v) => (v === kind ? null : kind))}
                    aria-label={`Toggle ${name} menu`}
                    aria-expanded={open === kind}
                    className="grid size-10 place-items-center text-dark-blue"
                  >
                    <ChevronDown size={17} />
                  </button>
                )}
              </div>
              {kind && open === kind && (
                <div className="ml-3 border-l-2 border-primary-green/40">
                  {panel(kind)}
                </div>
              )}
            </div>
          ))}
          <a
            href="/contact"
            onClick={close}
            className="mt-3 flex justify-center rounded-lg bg-primary-blue px-4 py-3 text-sm font-bold text-white"
          >
            Book consultation
          </a>
        </nav>
      )}
    </header>
  );
}
