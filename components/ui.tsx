import Link from "next/link"; import { ArrowRight } from "lucide-react";
export function Eyebrow({children}: {children:React.ReactNode}){return <p className="eyebrow">{children}</p>}
export function PageHero({eyebrow,title,copy}:{eyebrow:string,title:string,copy:string}){return <section className="page-hero"><div className="container"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{copy}</p></div></section>}
export function CTA(){return <section className="cta"><div><Eyebrow>Partnership</Eyebrow><h2>Let&apos;s build something meaningful together.</h2></div><Link className="button button-light" href="/contact?type=partnership">Partner With Us <ArrowRight size={18}/></Link></section>}
export function EmptyState({title,copy}:{title:string,copy:string}){return <div className="empty-state"><span>JH</span><h2>{title}</h2><p>{copy}</p></div>}
