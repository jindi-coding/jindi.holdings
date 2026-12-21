"use client";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [["Home","/"],["About Us","/about"],["Our Businesses","/businesses"],["Innovation","/innovation"],["News & Insights","/insights"],["Contact Us","/contact"]];
export function Header() {
  const [open,setOpen]=useState(false); const path=usePathname();
  return <header className="site-header"><div className="nav-wrap"><Link href="/" aria-label="Jindi Holdings home"><Image src="/jindi-horizontal.svg" alt="Jindi Holdings" width={184} height={53} priority /></Link><nav className={open?"nav open":"nav"} aria-label="Primary navigation">{links.map(([label,href])=><Link key={href} href={href} className={path===href?"active":""} onClick={()=>setOpen(false)}>{label}</Link>)}<Link className="button button-small" href="/contact?type=partnership" onClick={()=>setOpen(false)}>Partner With Us <ArrowUpRight size={15}/></Link></nav><button className="menu-button" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></div></header>
}
