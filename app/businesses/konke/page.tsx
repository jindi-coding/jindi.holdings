import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, BriefcaseBusiness, CalendarCheck, MapPin, MessageSquareText, Search, ShoppingBag, Store, Zap } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import "./konke.css";

const customerActions = [
  { icon: CalendarCheck, title: "Book a service", copy: "Find a local provider and arrange a service in a few simple steps." },
  { icon: MessageSquareText, title: "Request a quote", copy: "Share what you need and connect with a business that can help." },
  { icon: Zap, title: "Get urgent help", copy: "Use the call-out option when the job cannot wait." },
  { icon: ShoppingBag, title: "Shop local", copy: "Discover products from South African businesses in one marketplace." },
];

export const metadata = {
  title: "Konke — Local Services & Online Marketplace",
  description: "Discover Konke, the South African marketplace connecting customers with local service providers and shops.",
};

export default function Konke() {
  return (
    <main id="main" className="konke-page">
      <section className="konke-hero">
        <div className="konke-hero-copy">
          <Eyebrow>Jindi portfolio / 01</Eyebrow>
          <Image className="konke-brand-logo" src="/brands/konke/logo.svg" alt="Konke" width={600} height={156} priority />
          <h1>Everything local, <span>all in one place.</span></h1>
          <p>Konke connects people with trusted local professionals and shops—making it easier to book a service, request a quote, get urgent help, or buy from a business nearby.</p>
          <div className="actions">
            <Link className="button konke-primary" href="https://konke.shop" target="_blank" rel="noreferrer">Explore Konke <ArrowUpRight size={18} /></Link>
            <Link className="konke-text-link" href="#experience">See the experience <ArrowRight size={17} /></Link>
          </div>
        </div>
        <div className="konke-hero-visual" aria-hidden="true">
          <div className="konke-orbit konke-orbit-one" /><div className="konke-orbit konke-orbit-two" />
          <div className="konke-symbol"><Image src="/brands/konke/symbol-white.svg" alt="" width={154} height={156} /></div>
          <div className="konke-location-card"><MapPin size={18} /><span>Built for local discovery</span></div>
        </div>
      </section>

      <section className="section konke-intro">
        <div><Eyebrow>The idea</Eyebrow><h2>Local commerce should feel simple.</h2></div>
        <div>
          <p className="lead">Konke brings local services and products into a single, easy-to-search destination.</p>
          <p>Customers can discover businesses around them and choose the way they want to transact. For businesses, Konke creates a visible digital storefront where their services or products can be found by new customers.</p>
        </div>
      </section>

      <section className="konke-actions-section">
        <div className="konke-section-heading">
          <div><Eyebrow>One marketplace, more possibilities</Eyebrow><h2>Start with what you need.</h2></div>
          <p>From planned appointments to urgent call-outs, Konke supports the different ways local business happens.</p>
        </div>
        <div className="konke-action-grid">
          {customerActions.map(({ icon: Icon, title, copy }, index) => (
            <article key={title}><span className="konke-action-number">0{index + 1}</span><Icon aria-hidden="true" /><h3>{title}</h3><p>{copy}</p></article>
          ))}
        </div>
      </section>

      <section className="konke-showcase" id="experience">
        <div className="konke-showcase-copy">
          <Eyebrow>Platform experience</Eyebrow><h2>Designed around the way people search.</h2>
          <p>Search by need and location, browse popular categories, and move directly into the right action—booking, quoting, calling out, or shopping.</p>
          <ul>
            <li><Search size={18} /> Search by need</li><li><MapPin size={18} /> Discover nearby businesses</li><li><BadgeCheck size={18} /> Browse clear service and shop profiles</li>
          </ul>
          <Link className="konke-text-link" href="https://konke.shop" target="_blank" rel="noreferrer">Open the live marketplace <ArrowUpRight size={17} /></Link>
        </div>
        <div className="konke-screens">
          <figure className="konke-desktop-shot">
            <div className="browser-bar"><i /><i /><i /><span>konke.shop</span></div>
            <Image src="/konke/konke-marketplace.png" alt="Konke marketplace homepage showing search, booking, quote, call-out and shopping options" width={1440} height={1000} priority />
          </figure>
          <figure className="konke-mobile-shot"><div className="phone-speaker" /><Image src="/konke/konke-mobile.png" alt="Konke marketplace mobile homepage" width={430} height={860} /></figure>
        </div>
      </section>

      <section className="konke-audiences">
        <article>
          <div className="konke-audience-icon"><Store /></div><Eyebrow>For customers</Eyebrow><h2>Find the right local business, faster.</h2>
          <p>Discover nearby providers and shops, compare what they offer, and choose the right way to get started.</p>
          <Link className="konke-text-link" href="https://konke.shop" target="_blank" rel="noreferrer">Find a business <ArrowUpRight size={17} /></Link>
        </article>
        <article>
          <div className="konke-audience-icon"><BriefcaseBusiness /></div><Eyebrow>For businesses</Eyebrow><h2>Put your business where customers are looking.</h2>
          <p>List your services or products, strengthen your digital presence, and open another route to local customers.</p>
          <Link className="konke-text-link" href="https://konke.shop" target="_blank" rel="noreferrer">List your business <ArrowUpRight size={17} /></Link>
        </article>
      </section>

      <section className="konke-final-cta">
        <div><Eyebrow>Discover local</Eyebrow><h2>What do you need today?</h2><p>Search trusted local professionals and shops on Konke.</p></div>
        <Link className="button konke-light-button" href="https://konke.shop" target="_blank" rel="noreferrer">Visit konke.shop <ArrowUpRight size={18} /></Link>
      </section>
    </main>
  );
}
