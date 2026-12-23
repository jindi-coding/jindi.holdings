import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, BriefcaseBusiness, CarFront, FileCheck2, Fingerprint, MapPin, Search, ShieldCheck, Star, UserCheck } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import "./vettly.css";

const verificationSteps = [
  { icon: Fingerprint, title: "Prove your identity", copy: "Submit an ID and live selfie so Vettly can confirm the profile belongs to you." },
  { icon: BriefcaseBusiness, title: "Show what you do", copy: "Choose occupations and build a capability profile around your skills and experience." },
  { icon: FileCheck2, title: "Add your papers", copy: "Upload the licences, certificates and supporting documents required for your work." },
  { icon: UserCheck, title: "Become discoverable", copy: "After review, your verified trust profile can appear in relevant employer searches." },
];

const occupations = ["Drivers", "Electricians", "Plumbers", "Mechanics", "Domestic workers", "Care workers", "Hospitality", "Warehouse workers"];

export const metadata = {
  title: "Vettly — Verified Workforce Marketplace",
  description: "Vettly helps South African workers prove their credentials once and helps employers find and hire verified people.",
};

export default function Vettly() {
  return <main id="main" className="vettly-page">
    <section className="vettly-hero">
      <div className="vettly-hero-copy">
        <Eyebrow>Jindi portfolio / 02</Eyebrow>
        <Image className="vettly-hero-logo" src="/brands/vettly/logo-reversed.svg" alt="Vettly" width={453} height={142} priority />
        <h1>Prove it once. <span>Get hired.</span></h1>
        <p>Vettly is a verified workforce marketplace where workers build reusable trust profiles and employers find people whose identity, documents and work credentials have already been checked.</p>
        <div className="vettly-hero-actions"><Link className="button vettly-primary" href="#workers">I’m looking for work <ArrowRight size={18} /></Link><Link className="vettly-text-link" href="#employers">I’m hiring <ArrowRight size={18} /></Link></div>
      </div>
      <div className="vettly-hero-portrait">
        <Image src="/vettly/worker.jpg" alt="A worker smiling at the camera" width={1200} height={1800} priority />
        <div className="vettly-verified-card"><BadgeCheck /><div><strong>Identity checked</strong><span>Trust profile ready</span></div></div>
      </div>
    </section>

    <section className="section vettly-overview">
      <div><Eyebrow>The platform</Eyebrow><h2>Verified people. Better hiring decisions.</h2></div>
      <div><p className="lead">Vettly replaces repeated paperwork with one profile that carries verified evidence.</p><p>Workers prove who they are, what they can do and which documents support it. Employers search by occupation, location and the checks that matter—then send clear job offers with the terms attached.</p></div>
    </section>

    <section className="vettly-worker-journey" id="workers">
      <div className="vettly-section-heading"><div><Eyebrow>For workers</Eyebrow><h2>Stop proving yourself from scratch.</h2></div><p>Build your profile once, complete the checks relevant to your work, and become visible to employers looking for people like you.</p></div>
      <div className="vettly-step-grid">{verificationSteps.map(({ icon: Icon, title, copy }, index) => <article key={title}><span>0{index + 1}</span><Icon aria-hidden="true" /><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </section>

    <section className="vettly-employer" id="employers">
      <div className="vettly-employer-image"><Image src="/vettly/employer.jpg" alt="A small business owner working at a laptop in her studio" width={1800} height={1013} /></div>
      <div className="vettly-employer-copy"><Eyebrow>For employers</Eyebrow><h2>Meet people whose papers were checked before you called.</h2><p>Search verified worker profiles by occupation and area. Each profile shows which checks were completed, the supporting evidence and when time-sensitive credentials expire.</p><ul><li><Search /> Search and filter verified talent</li><li><ShieldCheck /> Review clear trust evidence</li><li><BriefcaseBusiness /> Send an offer with rate, hours and worksite</li><li><Star /> Build accountability through two-way ratings</li></ul></div>
    </section>

    <section className="vettly-trust">
      <div className="vettly-trust-copy"><Eyebrow>Trust, made visible</Eyebrow><h2>Checks shaped around the work.</h2><p>Identity and selfie verification form the foundation. Vettly then adds occupation-specific evidence—from trade certificates to driving documents—so employers can see what has actually been checked.</p><div className="vettly-checks"><span><Fingerprint /> ID & selfie</span><span><FileCheck2 /> Certifications</span><span><MapPin /> Proof of address</span><span><CarFront /> Driving & vehicle documents</span></div></div>
      <div className="vettly-trust-image"><Image src="/vettly/electrician.jpg" alt="An electrician in a hard hat working on a wall box" width={1800} height={1202} /><div className="vettly-evidence"><small>Verification evidence</small><strong>Electrician</strong><span><BadgeCheck /> Identity verified</span><span><BadgeCheck /> Certificate reviewed</span></div></div>
    </section>

    <section className="vettly-occupations"><Eyebrow>Across the workforce</Eyebrow><div className="vettly-occupation-header"><h2>Built for practical work.</h2><p>Vettly supports transport, technical, domestic, care, hospitality and operational roles across South Africa.</p></div><div className="vettly-occupation-list">{occupations.map((occupation, index) => <div key={occupation}><span>0{index + 1}</span><h3>{occupation}</h3></div>)}</div></section>

    <section className="vettly-hire-flow"><div className="vettly-hire-image"><Image src="/vettly/hire.jpg" alt="Two people shaking hands after agreeing a job" width={1800} height={1013} /></div><div><Eyebrow>From search to agreement</Eyebrow><h2>The job starts with clear terms.</h2><p>Employers can unlock contact details and send structured hire requests. The rate, working hours, location and role requirements travel with the offer, giving both sides a clearer starting point.</p></div></section>

    <section className="vettly-final"><div><Eyebrow>Verified hiring</Eyebrow><h2>Proof that travels with you.</h2><p>Vettly gives workers a reusable way to show they are ready—and employers a more informed way to hire.</p></div><Link className="button vettly-light" href="/contact?type=partnership">Connect with Jindi <ArrowRight size={18} /></Link></section>
  </main>;
}
