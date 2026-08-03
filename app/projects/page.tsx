import {Header,Footer} from "@/components/portfolio";
import {projects} from "@/data/portfolio";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
export const metadata={title:"Projects"};
export default function ProjectsPage(){return <><Header/><main className="section min-h-screen pt-40"><p className="eyebrow">Selected work</p><h1 className="section-title">Built to sense, respond, and improve.</h1><div className="mt-12 grid gap-5 md:grid-cols-2">{projects.map(p=><article className="glass rounded-3xl p-7" key={p.slug}><p className="font-mono text-xs text-mint">CASE STUDY</p><h2 className="mt-4 font-display text-2xl">{p.title}</h2><p className="mt-3 leading-7 text-slate-300">{p.summary}</p><div className="mt-6 flex flex-wrap gap-2">{p.stack.map(s=><span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300" key={s}>{s}</span>)}</div><Link href={"/projects/"+p.slug} className="mt-8 inline-flex items-center gap-2 text-sm text-cyan">Read case study <ArrowUpRight size={16}/></Link></article>)}</div></main><Footer/></>}
