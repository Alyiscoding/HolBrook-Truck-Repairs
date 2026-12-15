import Link from "next/link";
import { serviceLinks } from "../services/service-links";
import { ReviewsSection } from "./reviews";
import { HomeImage, ShopMap, shopDirections } from "./shared";

export function DesktopHome() {
  return (
    <div className="min-h-screen flex-col bg-surface text-on-surface font-body lg:flex hidden" data-home-layout="desktop">
      <header className="sticky top-0 z-40 w-full">
        <div className="bg-surface-dark text-on-surface-dark border-b border-outline-dark">
          <div className="desktop-container py-2.5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-6">
              <span className="inline-flex items-center gap-2 font-body text-body-sm text-on-dark-muted">
                <span className="material-symbols-outlined text-title-md text-on-surface-dark" aria-hidden="true">schedule</span>
                <span>Mon–Sun: 8:00 AM–8:00 PM</span>
              </span>
              <span className="inline-flex items-center gap-2 font-body text-body-sm text-on-dark-muted">
                <span className="material-symbols-outlined text-title-md text-on-surface-dark" aria-hidden="true">location_on</span>
                <span>Interstate-40, Exit#285 • Holbrook, AZ</span>
              </span>
              <span className="inline-flex items-center gap-2 bg-accent text-on-accent px-2.5 py-0.5 rounded-sm font-body text-label-md">
                <span className="inline-block w-2 h-2 rounded-full bg-on-accent" aria-hidden="true"></span>
                <span>24/7 Emergency Roadside Available</span>
              </span>
            </div>
            <a href="tel:+19289850287" className="inline-flex items-center gap-2 font-mono text-mono-md text-on-surface-dark hover:text-on-dark-muted transition-colors duration-state-change tabular-nums">
              <span className="material-symbols-outlined text-title-md text-on-surface-dark" aria-hidden="true">call</span>
              <span>+1 (928) 985-0287</span>
            </a>
          </div>
        </div>
        <div className="bg-surface border-b border-outline">
          <div className="desktop-container py-3 flex items-center justify-between gap-6">
            <a href="#top" className="flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm">
              <HomeImage src="/home/logo.png" alt="Holbrook Truck Repair Inc" className="h-12 w-auto object-contain" />
            </a>
            <nav aria-label="Main navigation" className="flex items-center gap-6">
              <a href="#top" className="font-body text-label-lg text-primary border-b-2 border-accent pb-0.5">
                <span>Home</span>
              </a>
              <Link href="/services" className="font-body text-label-lg text-on-surface-muted hover:text-primary transition-colors duration-state-change">
                <span>Services</span>
              </Link>
              <Link href={serviceLinks["service-roadside"]} className="font-body text-label-lg text-on-surface-muted hover:text-primary transition-colors duration-state-change">
                <span>Roadside Assistance</span>
              </Link>
              <Link href="/about-us" className="font-body text-label-lg text-on-surface-muted hover:text-primary transition-colors duration-state-change">
                <span>About Us</span>
              </Link>
              <Link href="/our-team" className="font-body text-label-lg text-on-surface-muted hover:text-primary transition-colors duration-state-change" prefetch={false}>
                <span>Our Team</span>
              </Link>
              <Link href="/contact" className="font-body text-label-lg text-on-surface-muted hover:text-primary transition-colors duration-state-change">
                <span>Contact</span>
              </Link>
            </nav>
            <a href="tel:+19289850287" className="inline-flex items-center justify-center gap-2 bg-accent text-on-accent hover:bg-accent-hover px-5 py-2.5 rounded font-body text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="relative bg-surface-dark text-on-surface-dark overflow-hidden">
          <HomeImage src="/home/hero.webp" alt="Holbrook Truck Repair service trucks outside the shop" className="absolute inset-0 h-full w-full object-cover object-[center_62%]" />
          <div className="desktop-hero-overlay absolute inset-0" aria-hidden="true"></div>
          <div className="relative desktop-container py-20 lg:py-24 2xl:py-32 2xl:min-h-[min(32vw,56rem)] grid grid-cols-12 gap-6 items-center">
            <div className="col-span-12 lg:col-span-8 flex flex-col items-start gap-5">
              <div className="flex flex-wrap items-center gap-3">
                <span role="status" className="inline-flex items-center gap-2 bg-primary text-on-primary border border-outline-dark px-3 py-1 rounded-sm">
                  <span className="font-body text-label-sm uppercase tracking-wider">HEAVY-DUTY TRUCK &amp; TRAILER REPAIR</span>
                </span>
                <span className="inline-flex items-center gap-2 bg-accent text-on-accent px-3 py-1 rounded-sm">
                  <span className="inline-block w-2 h-2 rounded-full bg-on-accent" aria-hidden="true"></span>
                  <span className="font-body text-label-sm uppercase tracking-wider">24/7 Emergency Roadside</span>
                </span>
              </div>
              <h1 className="font-headline text-display-lg text-on-surface-dark uppercase tracking-tight text-balance">Keeping America&#39;s Trucks on the Road.</h1>
              <p className="font-body text-body-lg text-on-dark-muted max-w-prose text-pretty">Professional truck and trailer repair, tire services, oil &amp; preventative maintenance, and roadside assistance in Holbrook, Arizona. Conveniently located near Interstate-40, Exit#285.</p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a href="tel:+19289850287" className="inline-flex items-center justify-center gap-2 bg-accent text-on-accent hover:bg-accent-hover px-7 py-3.5 rounded font-body text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface-dark">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">call</span>
                  <span>Call Now</span>
                </a>
                <Link href="/services" className="inline-flex items-center justify-center gap-2 bg-surface-dark-elevated text-on-surface-dark border border-outline-dark hover:border-on-surface-dark px-7 py-3.5 rounded font-body text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                  <span>Explore Our Services</span>
                </Link>
              </div>
            </div>
            <div className="col-span-4 bg-surface-dark-elevated border border-outline-dark rounded-md p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-outline-dark pb-3">
                <span className="font-body text-label-md bg-accent text-on-accent px-2.5 py-0.5 rounded-sm uppercase tracking-wider">Quick Dispatch Info</span>
                <span className="material-symbols-outlined text-title-lg text-on-surface-dark" aria-hidden="true">emergency</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-body text-body-sm text-on-dark-muted">Direct Shop &amp; Roadside Line</span>
                <a href="tel:+19289850287" className="font-headline text-headline-md text-on-surface-dark hover:text-on-dark-muted transition-colors tabular-nums">+1 (928) 985-0287</a>
              </div>
              <div className="flex flex-col gap-1 border-t border-outline-dark pt-3">
                <span className="font-body text-body-sm text-on-dark-muted">Facility Location</span>
                <span className="font-body text-title-md text-on-surface-dark">1508 W Joy Nevin Ave, Holbrook, AZ 86025, United States</span>
                <span className="font-mono text-mono-md text-on-dark-muted">Interstate-40, Exit#285</span>
              </div>
              <div className="flex flex-col gap-1 border-t border-outline-dark pt-3">
                <span className="font-body text-body-sm text-on-dark-muted">Regular Shop Hours</span>
                <span className="font-body text-body-md text-on-surface-dark">Mon–Sun: 8:00 AM–8:00 PM</span>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-secondary border-b border-outline">
          <div className="desktop-container py-8 grid grid-cols-4 gap-6 items-stretch">
            <div className="bg-surface border border-outline rounded-md p-5 flex items-start gap-4 h-full">
              <span className="material-symbols-outlined text-headline-sm text-primary shrink-0" aria-hidden="true">emergency</span>
              <div className="flex flex-col gap-1">
                <h2 className="font-body text-title-md text-on-surface">24/7 Emergency Assistance</h2>
                <p className="font-body text-body-sm text-on-surface-muted">Advertised 24/7 roadside breakdown dispatch.</p>
              </div>
            </div>
            <div className="bg-surface border border-outline rounded-md p-5 flex items-start gap-4 h-full">
              <span className="material-symbols-outlined text-headline-sm text-primary shrink-0" aria-hidden="true">signpost</span>
              <div className="flex flex-col gap-1">
                <h2 className="font-body text-title-md text-on-surface">Interstate-40, Exit#285</h2>
                <p className="font-body text-body-sm text-on-surface-muted">Easy access off Interstate 40 in Holbrook, AZ.</p>
              </div>
            </div>
            <div className="bg-surface border border-outline rounded-md p-5 flex items-start gap-4 h-full">
              <span className="material-symbols-outlined text-headline-sm text-primary shrink-0" aria-hidden="true">build</span>
              <div className="flex flex-col gap-1">
                <h2 className="font-body text-title-md text-on-surface">Heavy-Duty Truck &amp; Trailer Repair</h2>
                <p className="font-body text-body-sm text-on-surface-muted">Built for commercial semi-trucks and trailers.</p>
              </div>
            </div>
            <div className="bg-surface border border-outline rounded-md p-5 flex items-start gap-4 h-full">
              <span className="material-symbols-outlined text-headline-sm text-primary shrink-0" aria-hidden="true">calendar_month</span>
              <div className="flex flex-col gap-1">
                <h2 className="font-body text-title-md text-on-surface">Open 7 Days a Week</h2>
                <p className="font-body text-body-sm text-on-surface-muted">Monday–Sunday, 8:00 AM–8:00 PM.</p>
              </div>
            </div>
          </div>
        </section>
        <section id="desktop-about" className="bg-surface py-section-lg">
          <div className="desktop-container grid grid-cols-12 gap-10 items-center">
            <div className="col-span-6">
              <HomeImage src="/home/workshop.webp" alt="Diesel mechanic inspecting a commercial semi-truck inside a heavy-duty truck repair workshop" className="w-full h-96 2xl:h-[30rem] object-cover rounded-md border border-outline" />
            </div>
            <div className="col-span-6 flex flex-col items-start gap-5">
              <span className="inline-flex items-center font-body text-label-md bg-accent-tint text-on-accent-tint px-3 py-1 rounded-sm uppercase tracking-wider">ABOUT HOLBROOK TRUCK REPAIR INC</span>
              <h2 className="font-headline text-headline-lg text-on-surface uppercase tracking-tight text-balance">Your Trusted Truck Repair Shop in Holbrook, Arizona</h2>
              <p className="font-body text-body-md text-on-surface-muted max-w-prose text-pretty">Serving commercial truck drivers, owner-operators, and fleet managers traveling the Interstate 40 corridor, Holbrook Truck Repair Inc focuses on dependable mechanical repairs, preventative maintenance, tire service, and roadside support.</p>
              <p className="font-body text-body-md text-on-surface-muted max-w-prose text-pretty">Whether you need major truck and trailer repair in our bays or battery, oil, and tire assistance to keep your load moving, our team works with clear communication and straightforward service.</p>
              <div className="pt-2">
                <Link href="/about-us" className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-steel-gray px-6 py-3 rounded font-body text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                  <span>Learn More</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section id="desktop-services" className="bg-surface-secondary py-section-lg border-y border-outline">
          <div className="desktop-container flex flex-col gap-10">
            <div className="flex items-end justify-between gap-6">
              <div className="flex flex-col items-start gap-3 max-w-2xl">
                <span className="inline-flex items-center font-body text-label-md bg-accent-tint text-on-accent-tint px-3 py-1 rounded-sm uppercase tracking-wider">CORE REPAIR &amp; MAINTENANCE</span>
                <h2 className="font-headline text-headline-lg text-on-surface uppercase tracking-tight">Five Core Services for Commercial Fleets &amp; Drivers</h2>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">Focused heavy-duty capabilities built around what commercial drivers need most near Interstate-40, Exit#285.</p>
              </div>
              <a href="tel:+19289850287" className="inline-flex items-center gap-2 bg-accent text-on-accent hover:bg-accent-hover px-6 py-3 rounded font-body text-label-lg transition-colors duration-state-change shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
                <span>Call Shop: (928) 985-0287</span>
              </a>
            </div>
            <div className="grid grid-cols-12 gap-6 items-stretch">
              <article className="col-span-6 bg-surface border border-outline rounded-md overflow-hidden flex flex-col justify-between hover:border-primary transition-colors duration-state-change h-full">
                <div>
                  <HomeImage src="/home/truck-repair.webp" alt="Commercial tractor-trailer in the Holbrook service yard" className="w-full h-56 2xl:h-64 object-cover object-[85%_center] border-b border-outline" />
                  <header className="p-6 pb-2">
                    <h3 className="font-body text-title-lg text-on-surface">Major &amp; Minor Truck &amp; Trailer Repair</h3>
                  </header>
                  <div className="px-6 pb-4">
                    <p className="font-body text-body-md text-on-surface-muted">Comprehensive mechanical repairs for heavy-duty tractors and commercial trailers in our Holbrook repair bays.</p>
                  </div>
                </div>
                <footer className="px-6 pb-6 pt-2 flex items-center justify-between gap-4 border-t border-outline mt-2 pt-4">
                  <Link href={serviceLinks["service-major-repair"]} className="inline-flex items-center gap-1.5 font-body text-label-lg text-primary hover:text-primary transition-colors">
                    <span>Learn More</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                  </Link>
                  <a href="tel:+19289850287" className="inline-flex items-center gap-1.5 font-body text-label-md text-on-surface-muted hover:text-on-surface">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
                    <span>Call Now</span>
                  </a>
                </footer>
              </article>
              <article className="col-span-6 bg-surface border border-outline rounded-md overflow-hidden flex flex-col justify-between hover:border-primary transition-colors duration-state-change h-full">
                <div>
                  <HomeImage src="/home/batteries.webp" alt="Heavy-duty commercial truck batteries and electrical components" className="w-full h-56 2xl:h-64 object-cover border-b border-outline" />
                  <header className="p-6 pb-2">
                    <h3 className="font-body text-title-lg text-on-surface">Light Mechanical &amp; Batteries</h3>
                  </header>
                  <div className="px-6 pb-4">
                    <p className="font-body text-body-md text-on-surface-muted">Fast turnaround on light mechanical fixes, commercial battery replacements, starting and charging checks, and minor component swaps.</p>
                  </div>
                </div>
                <footer className="px-6 pb-6 pt-2 flex items-center justify-between gap-4 border-t border-outline mt-2 pt-4">
                  <Link href={serviceLinks["service-light-mech"]} className="inline-flex items-center gap-1.5 font-body text-label-lg text-primary hover:text-primary transition-colors">
                    <span>Learn More</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                  </Link>
                  <a href="tel:+19289850287" className="inline-flex items-center gap-1.5 font-body text-label-md text-on-surface-muted hover:text-on-surface">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
                    <span>Call Now</span>
                  </a>
                </footer>
              </article>
              <article className="col-span-4 bg-surface border border-outline rounded-md overflow-hidden flex flex-col justify-between hover:border-primary transition-colors duration-state-change h-full">
                <div>
                  <HomeImage src="/home/roadside.webp" alt="Holbrook roadside service pickup beside a semi-truck" className="w-full h-48 2xl:h-56 object-cover object-[64%_80%] border-b border-outline" />
                  <header className="p-6 pb-2">
                    <h3 className="font-body text-title-lg text-on-surface">Emergency Roadside Assistance</h3>
                  </header>
                  <div className="px-6 pb-4">
                    <p className="font-body text-body-md text-on-surface-muted">Advertised 24/7 mobile dispatch for stranded drivers along I-40 and surrounding Holbrook routes.</p>
                  </div>
                </div>
                <footer className="px-6 pb-6 pt-2 flex items-center justify-between gap-4 border-t border-outline mt-2 pt-4">
                  <Link href={serviceLinks["service-roadside"]} className="inline-flex items-center gap-1.5 font-body text-label-lg text-primary hover:text-primary transition-colors">
                    <span>Learn More</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                  </Link>
                  <a href="tel:+19289850287" className="inline-flex items-center gap-1.5 font-body text-label-md text-on-surface-muted hover:text-on-surface">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
                    <span>Call Now</span>
                  </a>
                </footer>
              </article>
              <article className="col-span-4 bg-surface border border-outline rounded-md overflow-hidden flex flex-col justify-between hover:border-primary transition-colors duration-state-change h-full">
                <div>
                  <HomeImage src="/home/maintenance.webp" alt="Commercial truck oil change and preventative maintenance service" className="w-full h-48 2xl:h-56 object-cover border-b border-outline" />
                  <header className="p-6 pb-2">
                    <h3 className="font-body text-title-lg text-on-surface">Commercial Truck Oil &amp; PM Services</h3>
                  </header>
                  <div className="px-6 pb-4">
                    <p className="font-body text-body-md text-on-surface-muted">Routine oil changes, filter replacements, fluid checks, and preventative maintenance to avoid costly downtime.</p>
                  </div>
                </div>
                <footer className="px-6 pb-6 pt-2 flex items-center justify-between gap-4 border-t border-outline mt-2 pt-4">
                  <Link href={serviceLinks["service-oil-pm"]} className="inline-flex items-center gap-1.5 font-body text-label-lg text-primary hover:text-primary transition-colors">
                    <span>Learn More</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                  </Link>
                  <a href="tel:+19289850287" className="inline-flex items-center gap-1.5 font-body text-label-md text-on-surface-muted hover:text-on-surface">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
                    <span>Call Now</span>
                  </a>
                </footer>
              </article>
              <article className="col-span-4 bg-surface border border-outline rounded-md overflow-hidden flex flex-col justify-between hover:border-primary transition-colors duration-state-change h-full">
                <div>
                  <HomeImage src="/home/tires.webp" alt="New and used commercial semi-truck tires stacked in service bay" className="w-full h-48 2xl:h-56 object-cover border-b border-outline" />
                  <header className="p-6 pb-2">
                    <h3 className="font-body text-title-lg text-on-surface">New &amp; Used Tires</h3>
                  </header>
                  <div className="px-6 pb-4">
                    <p className="font-body text-body-md text-on-surface-muted">Commercial steer, drive, and trailer tire options — new and used inventory — with mounting and tire service.</p>
                  </div>
                </div>
                <footer className="px-6 pb-6 pt-2 flex items-center justify-between gap-4 border-t border-outline mt-2 pt-4">
                  <Link href={serviceLinks["service-tires"]} className="inline-flex items-center gap-1.5 font-body text-label-lg text-primary hover:text-primary transition-colors">
                    <span>Learn More</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                  </Link>
                  <a href="tel:+19289850287" className="inline-flex items-center gap-1.5 font-body text-label-md text-on-surface-muted hover:text-on-surface">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
                    <span>Call Now</span>
                  </a>
                </footer>
              </article>
            </div>
          </div>
        </section>
        <section id="desktop-roadside" className="bg-surface-dark text-on-surface-dark py-section-lg border-b border-outline-dark">
          <div className="desktop-container grid grid-cols-12 gap-10 items-center">
            <div className="col-span-7 flex flex-col items-start gap-5">
              <span className="inline-flex items-center gap-2 bg-accent text-on-accent px-3 py-1 rounded-sm">
                <span className="inline-block w-2 h-2 rounded-full bg-on-accent" aria-hidden="true"></span>
                <span className="font-body text-label-sm uppercase tracking-wider">24/7 EMERGENCY ROADSIDE DISPATCH</span>
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface-dark uppercase tracking-tight text-balance">Broken Down on I-40? We&#39;re Here to Help.</h2>
              <p className="font-body text-body-lg text-on-dark-muted max-w-prose text-pretty">If your semi-truck or trailer is sidelined near Holbrook or Interstate-40, Exit#285, call our dispatch line directly. Share your highway direction, nearest mile marker or exit, and breakdown details so we can confirm availability and dispatch instructions.</p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a href="tel:+19289850287" className="inline-flex items-center justify-center gap-3 bg-accent text-on-accent hover:bg-accent-hover px-8 py-4 rounded font-body text-title-md transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">call</span>
                  <span className="tabular-nums">Call +1 (928) 985-0287</span>
                </a>
              </div>
            </div>
            <div className="col-span-5">
              <HomeImage src="/home/roadside.webp" alt="Holbrook service pickup beside a semi-truck in the Arizona high desert" className="w-full h-80 2xl:h-96 object-cover object-[64%_80%] rounded-md border border-outline-dark" />
            </div>
          </div>
        </section>
        <section className="bg-surface py-section-lg">
          <div className="desktop-container flex flex-col gap-10">
            <div className="flex flex-col items-start gap-3 max-w-2xl">
              <span className="inline-flex items-center font-body text-label-md bg-accent-tint text-on-accent-tint px-3 py-1 rounded-sm uppercase tracking-wider">WHY DRIVERS CHOOSE US</span>
              <h2 className="font-headline text-headline-lg text-on-surface uppercase tracking-tight">Built Around Commercial Drivers &amp; Fleet Operations</h2>
            </div>
            <div className="grid grid-cols-3 gap-6 items-stretch">
              <div className="bg-surface-secondary border border-outline rounded-md p-6 flex flex-col gap-3 h-full">
                <span className="material-symbols-outlined text-headline-sm text-primary" aria-hidden="true">local_shipping</span>
                <h3 className="font-body text-title-lg text-on-surface">Commercial Truck Repair</h3>
                <p className="font-body text-body-md text-on-surface-muted">Dedicated to Class 8 tractors, heavy-duty rigs, and commercial fleet vehicles.</p>
              </div>
              <div className="bg-surface-secondary border border-outline rounded-md p-6 flex flex-col gap-3 h-full">
                <span className="material-symbols-outlined text-headline-sm text-primary" aria-hidden="true">add_road</span>
                <h3 className="font-body text-title-lg text-on-surface">Convenient Highway Location</h3>
                <p className="font-body text-body-md text-on-surface-muted">Located right off Interstate-40, Exit#285 in Holbrook, Arizona.</p>
              </div>
              <div className="bg-surface-secondary border border-outline rounded-md p-6 flex flex-col gap-3 h-full">
                <span className="material-symbols-outlined text-headline-sm text-primary" aria-hidden="true">rv_hookup</span>
                <h3 className="font-body text-title-lg text-on-surface">Truck &amp; Trailer Service</h3>
                <p className="font-body text-body-md text-on-surface-muted">Mechanical, tire, and PM support for both tractors and commercial trailers.</p>
              </div>
              <div className="bg-surface-secondary border border-outline rounded-md p-6 flex flex-col gap-3 h-full">
                <span className="material-symbols-outlined text-headline-sm text-primary" aria-hidden="true">garage</span>
                <h3 className="font-body text-title-lg text-on-surface">Driver-Focused Facilities</h3>
                <p className="font-body text-body-md text-on-surface-muted">Spacious repair bays and driver-friendly yard access while your rig is serviced.</p>
              </div>
              <div className="bg-surface-secondary border border-outline rounded-md p-6 flex flex-col gap-3 h-full">
                <span className="material-symbols-outlined text-headline-sm text-primary" aria-hidden="true">support_agent</span>
                <h3 className="font-body text-title-lg text-on-surface">Emergency Roadside Support</h3>
                <p className="font-body text-body-md text-on-surface-muted">24/7 emergency roadside phone line for breakdowns along the I-40 corridor.</p>
              </div>
              <div className="bg-surface-secondary border border-outline rounded-md p-6 flex flex-col gap-3 h-full">
                <span className="material-symbols-outlined text-headline-sm text-primary" aria-hidden="true">forum</span>
                <h3 className="font-body text-title-lg text-on-surface">Clear Communication</h3>
                <p className="font-body text-body-md text-on-surface-muted">Straightforward updates from our shop floor so drivers and dispatchers know what to expect.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-secondary py-section-lg border-y border-outline">
          <div className="desktop-container grid grid-cols-12 gap-10 items-center">
            <div className="col-span-6">
              <HomeImage src="/home/yard.webp" alt="Commercial truck repair bays and a parking yard in the Arizona high desert" className="w-full h-96 2xl:h-[30rem] object-cover object-[32%_75%] rounded-md border border-outline" />
            </div>
            <div className="col-span-6 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center font-body text-label-md bg-accent-tint text-on-accent-tint px-3 py-1 rounded-sm uppercase tracking-wider">FACILITIES &amp; DRIVER AMENITIES</span>
              </div>
              <h2 className="font-headline text-headline-lg text-on-surface uppercase tracking-tight">Built for Big Rigs &amp; Long-Haul Drivers</h2>
              <ul className="grid grid-cols-2 gap-4 pt-2">
                <li className="bg-surface border border-outline rounded-md p-4 flex items-center gap-3">
                  <span className="material-symbols-outlined text-title-lg text-primary shrink-0" aria-hidden="true">warehouse</span>
                  <span className="font-body text-body-md text-on-surface">Heavy-Duty Repair Bays</span>
                </li>
                <li className="bg-surface border border-outline rounded-md p-4 flex items-center gap-3">
                  <span className="material-symbols-outlined text-title-lg text-primary shrink-0" aria-hidden="true">local_parking</span>
                  <span className="font-body text-body-md text-on-surface">Truck Parking</span>
                </li>
                <li className="bg-surface border border-outline rounded-md p-4 flex items-center gap-3">
                  <span className="material-symbols-outlined text-title-lg text-primary shrink-0" aria-hidden="true">wc</span>
                  <span className="font-body text-body-md text-on-surface">Driver Restrooms</span>
                </li>
                <li className="bg-surface border border-outline rounded-md p-4 flex items-center gap-3">
                  <span className="material-symbols-outlined text-title-lg text-primary shrink-0" aria-hidden="true">shower</span>
                  <span className="font-body text-body-md text-on-surface">Shower Facilities</span>
                </li>
                <li className="col-span-2 bg-surface border border-outline rounded-md p-4 flex items-center gap-3">
                  <span className="material-symbols-outlined text-title-lg text-primary shrink-0" aria-hidden="true">hotel</span>
                  <span className="font-body text-body-md text-on-surface">24/7 Driver Lounge &amp; Overnight Accommodations</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <ReviewsSection variant="desktop" />
        <section id="desktop-location-contact" className="bg-surface-secondary py-section-lg border-t border-outline">
          <div className="desktop-container grid grid-cols-12 gap-10 items-stretch">
            <div className="col-span-6 bg-surface border border-outline rounded-md p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <span className="inline-flex items-center self-start font-body text-label-md bg-accent-tint text-on-accent-tint px-3 py-1 rounded-sm uppercase tracking-wider">LOCATION &amp; HOURS</span>
                <h2 className="font-headline text-headline-lg text-on-surface uppercase tracking-tight">Find Us Near Interstate-40, Exit#285</h2>
                <dl className="grid grid-cols-1 gap-4 pt-2">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-title-lg text-primary shrink-0" aria-hidden="true">location_on</span>
                    <div>
                      <dt className="font-body text-label-md text-on-surface-muted">Address &amp; Highway Access</dt>
                      <dd className="font-body text-body-md text-on-surface">1508 W Joy Nevin Ave, Holbrook, AZ 86025, United States</dd>
                      <dd className="font-mono text-mono-md text-primary">Interstate-40, Exit#285</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-title-lg text-primary shrink-0" aria-hidden="true">schedule</span>
                    <div>
                      <dt className="font-body text-label-md text-on-surface-muted">Regular Shop Hours &amp; Walk-In Policy</dt>
                      <dd className="font-body text-body-md text-on-surface">Monday–Sunday, 8:00 AM–8:00 PM</dd>
                      <dd className="font-body text-body-sm text-on-surface font-medium">Walk-In Only • First Come, First Served (FCFS)</dd>
                      <dd className="font-body text-body-sm text-on-surface-muted">24/7 Emergency Roadside Assistance</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-title-lg text-primary shrink-0" aria-hidden="true">call</span>
                    <div>
                      <dt className="font-body text-label-md text-on-surface-muted">Phone</dt>
                      <dd className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        <a href="tel:+19289850287" className="font-mono text-title-md text-on-surface hover:text-primary tabular-nums">+1 (928) 985-0287</a>
                        <a href="tel:+19289850283" className="font-mono text-title-md text-on-surface hover:text-primary tabular-nums">+1 (928) 985-0283</a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-title-lg text-primary shrink-0" aria-hidden="true">mail</span>
                    <div>
                      <dt className="font-body text-label-md text-on-surface-muted">Email</dt>
                      <dd className="flex flex-col gap-0.5">
                        <a href="mailto:service@holbrooktruckrepair.com" className="font-body text-body-md text-on-surface hover:text-primary break-all">service@holbrooktruckrepair.com</a>
                        <a href="mailto:petemander@holbrooktruckrepair.com" className="font-body text-body-md text-on-surface hover:text-primary break-all">petemander@holbrooktruckrepair.com</a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a href="tel:+19289850287" className="inline-flex items-center justify-center gap-2 bg-accent text-on-accent hover:bg-accent-hover px-6 py-3 rounded font-body text-label-lg transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
                  <span>Call the Shop</span>
                </a>
                <a href={shopDirections} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-steel-gray px-6 py-3 rounded font-body text-label-lg transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">directions</span>
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
            <ShopMap className="col-span-6 min-h-[360px]" />
          </div>
        </section>
        <section className="bg-surface py-12 xl:py-16 border-t border-outline">
          <div className="desktop-container flex flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center self-start font-body text-label-md bg-accent-tint text-on-accent-tint px-3 py-1 rounded-sm uppercase tracking-wider">PAYMENT OPTIONS</span>
                <h2 className="font-headline text-headline-lg text-on-surface uppercase tracking-tight">Accepted Payment Methods</h2>
                <p className="font-body text-body-md text-on-surface-muted">For your convenience, we accept major credit cards, EFS, Fleet One, COMchecks, Zelle, and cash.</p>
              </div>
            </div>
            <div className="grid grid-cols-6 gap-4 items-stretch">
              <div className="bg-surface-secondary border border-outline rounded-md p-4 flex flex-col items-center justify-center text-center gap-2">
                <span className="material-symbols-outlined text-headline-sm text-primary" aria-hidden="true">credit_card</span>
                <span className="font-body text-label-lg text-on-surface">Major Credit Cards</span>
              </div>
              <div className="bg-surface-secondary border border-outline rounded-md p-4 flex flex-col items-center justify-center text-center gap-2">
                <span className="material-symbols-outlined text-headline-sm text-primary" aria-hidden="true">local_shipping</span>
                <span className="font-body text-label-lg text-on-surface">EFS</span>
              </div>
              <div className="bg-surface-secondary border border-outline rounded-md p-4 flex flex-col items-center justify-center text-center gap-2">
                <span className="material-symbols-outlined text-headline-sm text-primary" aria-hidden="true">credit_score</span>
                <span className="font-body text-label-lg text-on-surface">Fleet One</span>
              </div>
              <div className="bg-surface-secondary border border-outline rounded-md p-4 flex flex-col items-center justify-center text-center gap-2">
                <span className="material-symbols-outlined text-headline-sm text-primary" aria-hidden="true">receipt_long</span>
                <span className="font-body text-label-lg text-on-surface">COMchecks</span>
              </div>
              <div className="bg-surface-secondary border border-outline rounded-md p-4 flex flex-col items-center justify-center text-center gap-2">
                <span className="material-symbols-outlined text-headline-sm text-primary" aria-hidden="true">send_to_mobile</span>
                <span className="font-body text-label-lg text-on-surface">Zelle</span>
              </div>
              <div className="bg-surface-secondary border border-outline rounded-md p-4 flex flex-col items-center justify-center text-center gap-2">
                <span className="material-symbols-outlined text-headline-sm text-primary" aria-hidden="true">payments</span>
                <span className="font-body text-label-lg text-on-surface">Cash</span>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-dark text-on-surface-dark py-section-sm border-t border-outline-dark">
          <div className="desktop-container flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg text-on-surface-dark uppercase tracking-tight">Need Truck Repair? Let&#39;s Get You Back on the Road.</h2>
              <p className="font-body text-body-md text-on-dark-muted">Call our shop or request service near Interstate-40, Exit#285 in Holbrook, Arizona.</p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a href="tel:+19289850287" className="inline-flex items-center justify-center gap-2 bg-accent text-on-accent hover:bg-accent-hover px-7 py-3.5 rounded font-body text-label-lg transition-colors duration-state-change">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
                <span>Call Now</span>
              </a>
              <a href="#desktop-location-contact" className="inline-flex items-center justify-center gap-2 bg-surface-dark-elevated text-on-surface-dark border border-outline-dark hover:border-on-surface-dark px-7 py-3.5 rounded font-body text-label-lg transition-colors duration-state-change">
                <span>Request Service</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-surface-dark text-on-surface-dark border-t border-outline-dark pt-14 pb-10">
        <div className="desktop-container grid grid-cols-12 gap-8 pb-10 border-b border-outline-dark">
          <div className="col-span-4 flex flex-col gap-4">
            <div className="bg-surface rounded-sm p-2 inline-flex w-fit">
              <HomeImage src="/home/logo.png" alt="Holbrook Truck Repair Inc" className="h-10 w-auto object-contain" />
            </div>
            <p className="font-body text-body-sm text-on-dark-muted max-w-xs">Commercial semi-truck and trailer repair facility located near Interstate-40, Exit#285 in Holbrook, Arizona.</p>
            <div className="flex items-center gap-3 pt-1">
              <span aria-label="Facebook (Editable Link)" className="w-9 h-9 rounded-sm bg-surface-dark-elevated border border-outline-dark flex items-center justify-center text-on-dark-muted transition-colors">
                <span className="font-body text-label-sm">FB</span>
              </span>
              <span aria-label="Instagram (Editable Link)" className="w-9 h-9 rounded-sm bg-surface-dark-elevated border border-outline-dark flex items-center justify-center text-on-dark-muted transition-colors">
                <span className="font-body text-label-sm">IG</span>
              </span>
              <span aria-label="TikTok (Editable Link)" className="w-9 h-9 rounded-sm bg-surface-dark-elevated border border-outline-dark flex items-center justify-center text-on-dark-muted transition-colors">
                <span className="font-body text-label-sm">TT</span>
              </span>
            </div>
          </div>
          <div className="col-span-2 flex flex-col gap-3">
            <h3 className="font-body text-label-md text-on-surface-dark uppercase tracking-wider">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <a href="#top" className="font-body text-body-sm text-on-dark-muted hover:text-on-surface-dark">Home</a>
              </li>
              <li>
                <Link href="/services" className="font-body text-body-sm text-on-dark-muted hover:text-on-surface-dark">Services</Link>
              </li>
              <li>
                <Link href={serviceLinks["service-roadside"]} className="font-body text-body-sm text-on-dark-muted hover:text-on-surface-dark">Roadside Assistance</Link>
              </li>
              <li>
                <Link href="/about-us" className="font-body text-body-sm text-on-dark-muted hover:text-on-surface-dark">About Us</Link>
              </li>
              <li>
                <Link href="/our-team" className="font-body text-body-sm text-on-dark-muted hover:text-on-surface-dark" prefetch={false}>Our Team</Link>
              </li>
              <li>
                <Link href="/contact" className="font-body text-body-sm text-on-dark-muted hover:text-on-surface-dark">Contact</Link>
              </li>
            </ul>
          </div>
          <div className="col-span-3 flex flex-col gap-3">
            <h3 className="font-body text-label-md text-on-surface-dark uppercase tracking-wider">Key Repair Services</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <a href="#desktop-services" className="font-body text-body-sm text-on-dark-muted hover:text-on-surface-dark">Major &amp; Minor Truck &amp; Trailer Repair</a>
              </li>
              <li>
                <a href="#desktop-services" className="font-body text-body-sm text-on-dark-muted hover:text-on-surface-dark">Light Mechanical &amp; Batteries</a>
              </li>
              <li>
                <Link href={serviceLinks["service-roadside"]} className="font-body text-body-sm text-on-dark-muted hover:text-on-surface-dark">Emergency Roadside Assistance</Link>
              </li>
              <li>
                <a href="#desktop-services" className="font-body text-body-sm text-on-dark-muted hover:text-on-surface-dark">Commercial Truck Oil &amp; PM Services</a>
              </li>
              <li>
                <a href="#desktop-services" className="font-body text-body-sm text-on-dark-muted hover:text-on-surface-dark">New &amp; Used Tires</a>
              </li>
            </ul>
          </div>
          <div className="col-span-3 flex flex-col gap-3">
            <h3 className="font-body text-label-md text-on-surface-dark uppercase tracking-wider">Shop &amp; Dispatch</h3>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-on-dark-muted">
              <li>1508 W Joy Nevin Ave Holbrook, AZ 86025 United States</li>
              <li>Interstate-40, Exit#285</li>
              <li className="flex flex-wrap gap-x-3 gap-y-1">
                <a href="tel:+19289850287" className="font-mono text-on-surface-dark hover:text-on-dark-muted tabular-nums">+1 (928) 985-0287</a>
                <a href="tel:+19289850283" className="font-mono text-on-surface-dark hover:text-on-dark-muted tabular-nums">+1 (928) 985-0283</a>
              </li>
              <li className="flex flex-col gap-0.5">
                <a href="mailto:service@holbrooktruckrepair.com" className="hover:text-on-surface-dark break-all">service@holbrooktruckrepair.com</a>
                <a href="mailto:petemander@holbrooktruckrepair.com" className="hover:text-on-surface-dark break-all">petemander@holbrooktruckrepair.com</a>
              </li>
              <li>Shop: Mon–Sun, 8:00 AM–8:00 PM</li>
              <li className="bg-accent text-on-accent px-2.5 py-0.5 rounded-sm inline-block w-fit">Emergency Service Available 24/7</li>
            </ul>
          </div>
        </div>
        <div className="desktop-container py-4 border-b border-outline-dark flex flex-wrap items-center justify-between gap-4 font-body text-body-sm text-on-dark-muted">
          <span className="font-body text-label-md text-on-surface-dark uppercase tracking-wider">Accepted Payment Methods</span>
          <span>Major Credit Cards • EFS • Fleet One • COMchecks • Zelle • Cash</span>
        </div>
        <div className="desktop-container pt-6 flex flex-wrap items-center justify-between gap-4 font-body text-body-sm text-on-dark-muted">
          <span>© 2026 Holbrook Truck Repair Inc.</span>
          <div className="flex items-center gap-6">
            <span className="">Privacy Policy</span>
            <span className="">Terms of Use</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
