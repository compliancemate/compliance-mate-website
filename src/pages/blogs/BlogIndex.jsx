// import { useState } from 'react';
// import { ArrowRight, BookOpen, Search, Leaf, ShieldCheck, Factory, ChartNoAxesCombined, ClipboardList } from 'lucide-react';
// import { blogs,categories } from '../../data/blogData';
// const art={finance:ChartNoAxesCombined,factory:Factory,plan:ClipboardList,leaf:Leaf};
// export default function BlogIndex({category}){
//  const [query,setQuery]=useState('');
//  const selected=categories.find(c=>c.slug===category);
//  const available=blogs.filter(b=>!category||b.category===category);
//  const visible=available.filter(b=>(b.title+' '+b.description).toLowerCase().includes(query.trim().toLowerCase()));
//  return <div className="min-h-[70vh] bg-[#f4f8fb] text-dark-blue">
//   <section className="relative isolate overflow-hidden bg-gradient-to-br from-dark-blue to-[#087a80] py-12 text-white sm:py-16"><div className="pointer-events-none absolute -right-16 -top-32 -z-10 size-96 rounded-full border-[45px] border-white/10"/><div className="mx-auto max-w-7xl px-5 sm:px-8"><nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap gap-2 text-xs text-blue-100"><a href="/#home">Home</a><span>/</span><a href="/blogs">Knowledge centre</a>{selected&&<><span>/</span><span>{selected.title}</span></>}</nav><span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-lime-200"><BookOpen size={16}/> COMPLIANCE MATE / INSIGHTS</span><h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{selected?`${selected.title} Blogs`:'Knowledge that moves your business forward.'}</h1><p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100">{selected?.description||'Explore technical, financial and regulatory perspectives to make better decisions for sustainable industrial projects.'}</p></div></section>
//   <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12"><nav aria-label="Blog categories" className="mb-8 flex flex-wrap gap-2">{[{slug:'',title:'All Blogs'},...categories].map(c=><a key={c.slug} href={c.slug?`/blogs/${c.slug}`:'/blogs'} aria-current={(category||'')===c.slug?'page':undefined} className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${(category||'')===c.slug?'border-primary-blue bg-primary-blue text-white':'border-slate-200 bg-white hover:border-primary-blue hover:text-primary-blue'}`}>{c.title}</a>)}</nav>
//   {!category&&<div className="mb-9 grid gap-4 md:grid-cols-2">{categories.map((c,i)=>{const Icon=i?ShieldCheck:Leaf;return <a key={c.slug} href={`/blogs/${c.slug}`} className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-green-300 hover:shadow-lg"><span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-lime-100 to-blue-50 text-emerald-800"><Icon size={25}/></span><div className="flex-1"><h2 className="text-lg font-bold">{c.title}</h2><p className="mt-1 text-sm leading-relaxed text-slate-600">{c.description}</p><span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-primary-blue">Explore category <ArrowRight size={14}/></span></div></a>})}</div>}
//   <div className="mb-5 flex flex-wrap items-center justify-between gap-4"><div><h2 className="text-2xl font-bold tracking-tight">{selected?'Articles':'All published articles'}</h2><p className="mt-1 text-xs text-slate-500">{visible.length} {visible.length===1?'article':'articles'}</p></div><label className="flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 sm:w-80"><Search size={18} className="shrink-0 text-slate-500"/><input aria-label="Search articles" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search articles…" className="min-w-0 flex-1 text-sm outline-none"/></label></div>
//   <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">{visible.map((b,i)=>{const Icon=art[b.icon]||BookOpen;return <article key={b.slug} className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg motion-safe:animate-fade-in"><a href={`/blogs/${b.slug}`} aria-label={`Read ${b.title}`} className={`relative isolate grid h-36 place-items-center overflow-hidden ${i%2?'bg-blue-50 text-primary-blue':'bg-emerald-50 text-emerald-800'}`}><div className="absolute -z-10 size-32 rotate-12 rounded-3xl border border-current opacity-20"/><Icon size={56} strokeWidth={1.4}/><span className="absolute bottom-3 left-4 text-[10px] font-bold tracking-widest">CM / INSIGHTS</span></a><div className="flex flex-1 flex-col p-5"><span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">{categories.find(c=>c.slug===b.category)?.title}</span><h3 className="my-3 text-lg font-bold leading-snug"><a href={`/blogs/${b.slug}`} className="hover:text-primary-blue">{b.title}</a></h3><p className="mb-5 flex-1 text-sm leading-relaxed text-slate-600">{b.description}</p><div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3"><span className="text-xs text-slate-500">{b.readTime}</span><a href={`/blogs/${b.slug}`} className="inline-flex items-center gap-1 text-sm font-bold text-primary-blue">Read article <ArrowRight size={15}/></a></div></div></article>})}</div>
//   {visible.length===0&&<div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center"><BookOpen className="mx-auto mb-4 text-emerald-700" size={36}/><h3 className="text-xl font-bold">{available.length?'No matching articles':'New articles coming soon'}</h3><p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">{available.length?'Try searching for a different topic.':'We are preparing resources for this category. Speak to our team about your specific requirements in the meantime.'}</p>{available.length?<button onClick={()=>setQuery('')} className="mt-4 rounded-lg bg-primary-blue px-4 py-2 text-sm font-bold text-white">Clear search</button>:<a href="/contact" className="mt-4 inline-flex rounded-lg bg-primary-blue px-4 py-2 text-sm font-bold text-white">Contact our team</a>}</div>}
//   </section></div>
// }

import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Search,
  Leaf,
  ShieldCheck,
  Factory,
  ChartNoAxesCombined,
  ClipboardList,
  Recycle,
} from 'lucide-react';
import { blogs, categories } from '../../data/blogData';

import bankLoanCover from '../../assets/biogas/bankLoanAssistanceImage.png';
import machineryCover from '../../assets/biogas/mechinaryAndSetupImage.png';
import planningCover from '../../assets/biogas/planningAndFeasiblityImage.png';
import subsidiesCover from '../../assets/biogas/subsidiesAndIncentivesImage.png';

// used oil blog covers
import usedOilSetupCover from '../../assets/usedoil/usedOilRecyclingSetupImage.png';
import usedOilComplianceCover from '../../assets/usedoil/usedOilComplianceCertificationImage.png';
import usedOilMarketCover from '../../assets/usedoil/usedOilRecyclingMarketImage.png';
const articleIcons = {
  finance: ChartNoAxesCombined,
  factory: Factory,
  plan: ClipboardList,
  leaf: Leaf,
};

const biogasCovers = {
  'compressed-biogas-plant-bank-loan-assistance': bankLoanCover,
  'compressed-biogas-plant-machinery-setup': machineryCover,
  'compressed-biogas-project-planning-and-feasibility': planningCover,
  'compressed-biogas-subsidies-and-incentives': subsidiesCover,
};

// used oil covers

const usedOilCovers = {
  'used-oil-recycling-plant-setup': usedOilSetupCover,
  'used-oil-recycling-compliance-certification': usedOilComplianceCover,
  'used-oil-recycling-market-analysis': usedOilMarketCover,
};

function normalizeCategory(slug) {
  return slug === 'usedoil' ? 'used-oil' : slug;
}

export default function BlogIndex({ category: requestedCategory }) {
  const category = normalizeCategory(requestedCategory);
  const [query, setQuery] = useState('');
  const selected = categories.find((item) => normalizeCategory(item.slug) === category);
  const available = blogs.filter((blog) => !category || normalizeCategory(blog.category) === category);
  const searchTerm = query.trim().toLowerCase();
  const visible = available.filter((blog) =>
    `${blog.title} ${blog.description}`.toLowerCase().includes(searchTerm),
  );

  return (
    <div className="min-h-[70vh] bg-[#f4f8fb] text-dark-blue">
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-dark-blue to-[#087a80] py-12 text-white sm:py-16">
        <div className="pointer-events-none absolute -right-16 -top-32 -z-10 size-96 rounded-full border-[45px] border-white/10" />

        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap gap-2 text-xs text-blue-100"
          >
            <a href="/#home">Home</a>
            <span>/</span>
            <a href="/blogs">Knowledge centre</a>
            {selected && (
              <>
                <span>/</span>
                <span>{selected.title}</span>
              </>
            )}
          </nav>

          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-lime-200">
            <BookOpen size={16} /> COMPLIANCE MATE / INSIGHTS
          </span>

          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {selected
              ? `${selected.title} Blogs`
              : 'Knowledge that moves your business forward.'}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100">
            {selected?.description ||
              'Explore technical, financial and regulatory perspectives to make better decisions for sustainable industrial projects.'}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
        <nav aria-label="Blog categories" className="mb-8 flex flex-wrap gap-2">
          {[{ slug: '', title: 'All Blogs' }, ...categories].map((item) => {
            const isCurrent = (category || '') === normalizeCategory(item.slug);

            return (
              <a
                key={item.slug}
                href={item.slug ? `/blogs/${normalizeCategory(item.slug)}` : '/blogs'}
                aria-current={isCurrent ? 'page' : undefined}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${isCurrent
                  ? 'border-primary-blue bg-primary-blue text-white'
                  : 'border-slate-200 bg-white hover:border-primary-blue hover:text-primary-blue'
                  }`}
              >
                {item.title}
              </a>
            );
          })}
        </nav>

        {!category && (
          <div className="mb-9 grid gap-4 md:grid-cols-2">
            {categories.map((item, index) => {
              const Icon = normalizeCategory(item.slug) === 'used-oil' ? Recycle : index ? ShieldCheck : Leaf;
              return (
                <a
                  key={item.slug}
                  href={`/blogs/${normalizeCategory(item.slug)}`}
                  className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-green-300 hover:shadow-lg"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-lime-100 to-blue-50 text-emerald-800">
                    <Icon size={25} />
                  </span>
                  <div className="flex-1">
                    <h2 className="text-lg font-bold">{item.title}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-primary-blue">
                      Explore category <ArrowRight size={14} />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        )}

        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              {selected ? 'Articles' : 'All published articles'}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {visible.length} {visible.length === 1 ? 'article' : 'articles'}
            </p>
          </div>

          <label className="flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 sm:w-80">
            <Search size={18} className="shrink-0 text-slate-500" />
            <input
              aria-label="Search articles"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles…"
              className="min-w-0 flex-1 text-sm outline-none"
            />
          </label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {visible.map((blog, index) => {
            const Icon = articleIcons[blog.icon] || BookOpen;
            const assignedCover =
              normalizeCategory(blog.category) === 'used-oil'
                ? usedOilCovers[blog.slug.replace(/-india$/, '')] ?? blog.coverImage
                : blog.coverImage;
            const isBiogasCover = Object.values(biogasCovers).includes(assignedCover);

            const coverImage =
              blog.category === 'biogas'
                ? biogasCovers[blog.slug] || assignedCover
                : isBiogasCover
                  ? undefined
                  : assignedCover;

            const articleUrl = `/blogs/${blog.slug}`;
            const categoryTitle = categories.find(
              (item) => normalizeCategory(item.slug) === normalizeCategory(blog.category),
            )?.title;
            const placeholderColor = index % 2
              ? 'bg-blue-50 text-primary-blue'
              : 'bg-emerald-50 text-emerald-800';


            return (
              <article
                key={blog.slug}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg motion-safe:animate-fade-in"
              >
                <a
                  href={articleUrl}
                  aria-label={`Read ${blog.title}`}
                  className={`relative isolate grid aspect-video w-full place-items-center overflow-hidden ${coverImage ? 'bg-slate-950' : placeholderColor
                    }`}
                >
                  {coverImage ? (
                    <img
                      src={coverImage}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-contain"
                    />
                  ) : (
                    <>
                      <div className="absolute -z-10 size-32 rotate-12 rounded-3xl border border-current opacity-20" />
                      <Icon size={56} strokeWidth={1.4} />
                      <span className="absolute bottom-3 left-4 text-[10px] font-bold tracking-widest">
                        CM / INSIGHTS
                      </span>
                    </>
                  )}
                </a>

                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                    {categoryTitle}
                  </span>
                  <h3 className="my-3 text-lg font-bold leading-snug">
                    <a href={articleUrl} className="hover:text-primary-blue">
                      {blog.title}
                    </a>
                  </h3>
                  <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-600">
                    {blog.description}
                  </p>
                  <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <span className="text-xs text-slate-500">{blog.readTime}</span>
                    <a
                      href={articleUrl}
                      className="inline-flex items-center gap-1 text-sm font-bold text-primary-blue"
                    >
                      Read article <ArrowRight size={15} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {visible.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <BookOpen className="mx-auto mb-4 text-emerald-700" size={36} />
            <h3 className="text-xl font-bold">
              {available.length ? 'No matching articles' : 'New articles coming soon'}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
              {available.length
                ? 'Try searching for a different topic.'
                : 'We are preparing resources for this category. Speak to our team about your specific requirements in the meantime.'}
            </p>
            {available.length ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 rounded-lg bg-primary-blue px-4 py-2 text-sm font-bold text-white"
              >
                Clear search
              </button>
            ) : (
              <a
                href="/contact"
                className="mt-4 inline-flex rounded-lg bg-primary-blue px-4 py-2 text-sm font-bold text-white"
              >
                Contact our team
              </a>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
