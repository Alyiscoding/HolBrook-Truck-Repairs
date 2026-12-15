import Link from "next/link";
import { serviceLinks } from "./service-links";
import { HomeImage } from "../home/shared";
import { MobileDispatchStrip } from "../home/mobile-chrome";
import { HomeMenu, HomeMenuDrawer, HomeMenuToggle } from "../home/menu";

export function ServicesHeader({ current = "services" }: { current?: "services" | "roadside" | "about" | "team" | "contact" }) {
  return (
    <>
      <header className="sticky top-0 z-40 w-full hidden lg:block">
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
            <Link href="/" className="flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm">
              <HomeImage src="/home/logo.png" alt="Holbrook Truck Repair Inc" className="h-12 w-auto object-contain" />
            </Link>
            <nav aria-label="Main navigation" className="flex items-center gap-6">
              <Link href="/" className="font-body text-label-lg text-on-surface-muted hover:text-primary transition-colors duration-state-change">
                <span>Home</span>
              </Link>
              <Link href="/services" className={current !== "services" ? "font-body text-label-lg text-on-surface-muted hover:text-primary" : "font-body text-label-lg text-primary border-b-2 border-accent pb-0.5"}>
                <span>Services</span>
              </Link>
              <Link href={serviceLinks["service-roadside"]} aria-current={current === "roadside" ? "page" : undefined} className={current === "roadside" ? "font-body text-label-lg text-primary border-b-2 border-accent pb-0.5" : "font-body text-label-lg text-on-surface-muted hover:text-primary transition-colors duration-state-change"}>
                <span>Roadside Assistance</span>
              </Link>
              <Link href="/about-us" aria-current={current === "about" ? "page" : undefined} className={current === "about" ? "font-body text-label-lg text-primary border-b-2 border-accent pb-0.5" : "font-body text-label-lg text-on-surface-muted hover:text-primary transition-colors duration-state-change"}>
                <span>About Us</span>
              </Link>
              <Link href="/our-team" aria-current={current === "team" ? "page" : undefined} className={current === "team" ? "font-body text-label-lg text-primary border-b-2 border-accent pb-0.5" : "font-body text-label-lg text-on-surface-muted hover:text-primary transition-colors duration-state-change"}>
                <span>Our Team</span>
              </Link>
              <Link href="/contact" aria-current={current === "contact" ? "page" : undefined} className={current === "contact" ? "font-body text-label-lg text-primary border-b-2 border-accent pb-0.5" : "font-body text-label-lg text-on-surface-muted hover:text-primary transition-colors duration-state-change"}>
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
      <HomeMenu className="sticky top-0 z-40 w-full hidden md:block lg:hidden" id="services-tablet-nav-drawer">
        <div className="bg-surface-dark text-on-surface-dark border-b border-outline-dark px-6 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 font-body text-label-sm bg-accent text-on-accent px-2.5 py-0.5 rounded-sm">
              <span className="inline-block w-2 h-2 rounded-full bg-on-accent" aria-hidden="true"></span>
              <span>24/7 Emergency Roadside</span>
            </span>
            <span className="font-body text-body-sm text-on-dark-muted">Interstate-40, Exit#285 • Walk-In / FCFS</span>
          </div>
          <a href="tel:+19289850287" className="font-mono text-mono-md text-on-surface-dark tabular-nums">+1 (928) 985-0287</a>
        </div>
        <div className="bg-surface border-b border-outline px-6 py-3 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center shrink-0">
            <HomeImage src="/home/logo.png" alt="Holbrook Truck Repair Inc" className="h-11 w-auto object-contain" />
          </Link>
          <div className="flex items-center gap-3">
            <a href="tel:+19289850287" className="inline-flex items-center justify-center gap-2 bg-accent text-on-accent hover:bg-accent-hover px-4 py-2 rounded font-body text-label-md">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
              <span>Call Now</span>
            </a>
            <HomeMenuToggle className="inline-flex items-center justify-center w-11 h-11 rounded border border-outline bg-surface text-on-surface hover:bg-surface-secondary transition-colors" />
          </div>
        </div>
        <HomeMenuDrawer aria-label="Tablet navigation" className="bg-surface border-b border-outline px-6 py-4 grid-cols-3 gap-2">
          <Link href="/" className="py-2.5 px-3 rounded-sm font-body text-label-lg text-on-surface-muted hover:text-primary">Home</Link>
          <Link href="/services" className={current !== "services" ? "py-2.5 px-3 rounded-sm font-body text-label-lg text-on-surface-muted hover:text-primary" : "py-2.5 px-3 rounded-sm bg-surface-secondary font-body text-label-lg text-primary"}>Services</Link>
          <Link href={serviceLinks["service-roadside"]} aria-current={current === "roadside" ? "page" : undefined} className={current === "roadside" ? "py-2.5 px-3 rounded-sm bg-surface-secondary font-body text-label-lg text-primary" : "py-2.5 px-3 rounded-sm font-body text-label-lg text-on-surface-muted hover:text-primary"}>Roadside Assistance</Link>
          <Link href="/about-us" aria-current={current === "about" ? "page" : undefined} className={current === "about" ? "py-2.5 px-3 rounded-sm bg-surface-secondary font-body text-label-lg text-primary" : "py-2.5 px-3 rounded-sm font-body text-label-lg text-on-surface-muted hover:text-primary"}>About Us</Link>
          <Link href="/our-team" aria-current={current === "team" ? "page" : undefined} className={current === "team" ? "py-2.5 px-3 rounded-sm bg-surface-secondary font-body text-label-lg text-primary" : "py-2.5 px-3 rounded-sm font-body text-label-lg text-on-surface-muted hover:text-primary"}>Our Team</Link>
          <Link href="/contact" aria-current={current === "contact" ? "page" : undefined} className={current === "contact" ? "py-2.5 px-3 rounded-sm bg-surface-secondary font-body text-label-lg text-primary" : "py-2.5 px-3 rounded-sm font-body text-label-lg text-on-surface-muted hover:text-primary"}>Contact</Link>
        </HomeMenuDrawer>
      </HomeMenu>
      <HomeMenu className="sticky top-0 z-40 w-full md:hidden" id="services-mobile-nav-drawer">
        <MobileDispatchStrip />
        <div className="bg-surface border-b border-outline px-4 py-2.5 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm">
            <HomeImage src="/home/logo.png" alt="Holbrook Truck Repair Inc" className="h-10 w-auto object-contain" />
          </Link>
          <HomeMenuToggle className="inline-flex items-center justify-center w-11 h-11 rounded border border-outline bg-surface text-on-surface hover:bg-surface-secondary transition-colors duration-state-change" />
        </div>
        <HomeMenuDrawer aria-label="Mobile navigation" className="bg-surface border-b border-outline px-4 py-4 flex-col gap-2">
          <Link href="/" className="py-2.5 px-3 rounded-sm font-body text-label-lg text-on-surface-muted hover:bg-surface-secondary">Home</Link>
          <Link href="/services" className={current !== "services" ? "py-2.5 px-3 rounded-sm font-body text-label-lg text-on-surface-muted hover:text-primary" : "py-2.5 px-3 rounded-sm bg-surface-secondary font-body text-label-lg text-primary"}>Services</Link>
          <Link href={serviceLinks["service-roadside"]} aria-current={current === "roadside" ? "page" : undefined} className={current === "roadside" ? "py-2.5 px-3 rounded-sm bg-surface-secondary font-body text-label-lg text-primary" : "py-2.5 px-3 rounded-sm font-body text-label-lg text-on-surface-muted hover:bg-surface-secondary"}>Roadside Assistance</Link>
          <Link href="/about-us" aria-current={current === "about" ? "page" : undefined} className={current === "about" ? "py-2.5 px-3 rounded-sm bg-surface-secondary font-body text-label-lg text-primary" : "py-2.5 px-3 rounded-sm font-body text-label-lg text-on-surface-muted hover:bg-surface-secondary"}>About Us</Link>
          <Link href="/our-team" aria-current={current === "team" ? "page" : undefined} className={current === "team" ? "py-2.5 px-3 rounded-sm bg-surface-secondary font-body text-label-lg text-primary" : "py-2.5 px-3 rounded-sm font-body text-label-lg text-on-surface-muted hover:bg-surface-secondary"}>Our Team</Link>
          <Link href="/contact" aria-current={current === "contact" ? "page" : undefined} className={current === "contact" ? "py-2.5 px-3 rounded-sm bg-surface-secondary font-body text-label-lg text-primary" : "py-2.5 px-3 rounded-sm font-body text-label-lg text-on-surface-muted hover:bg-surface-secondary"}>Contact</Link>
          <div className="pt-2 border-t border-outline mt-1 flex flex-col gap-1 text-body-sm text-on-surface-muted">
            <span>Shop Hours: Mon–Sun, 8:00 AM–8:00 PM</span>
            <span>1508 W Joy Nevin Ave Holbrook, AZ 86025 United States</span>
          </div>
        </HomeMenuDrawer>
      </HomeMenu>
    </>
  );
}

export function ServicesHero() {
  return (
    <>
      <section className="bg-surface-dark text-on-surface-dark border-b border-outline-dark py-14 hidden lg:block">
        <div className="desktop-container flex flex-col gap-5">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-body text-body-sm text-on-dark-muted">
            <Link href="/" className="hover:text-on-surface-dark transition-colors">Home</Link>
            <span className="material-symbols-outlined text-body-sm text-on-dark-muted" aria-hidden="true">chevron_right</span>
            <span className="text-on-surface-dark font-semibold" aria-current="page">Services</span>
          </nav>
          <div className="grid grid-cols-12 gap-8 items-end">
            <div className="col-span-8 flex flex-col items-start gap-3">
              <span className="inline-flex items-center gap-2 bg-primary text-on-primary border border-outline-dark px-3 py-1 rounded-sm">
                <span className="font-body text-label-sm uppercase tracking-wider">HOLBROOK, ARIZONA • INTERSTATE-40, EXIT#285</span>
              </span>
              <h1 className="font-headline text-display-lg text-on-surface-dark uppercase tracking-tight">Commercial Truck &amp; Trailer Services</h1>
              <p className="font-body text-body-lg text-on-dark-muted max-w-prose text-pretty">Five core repair, maintenance, tire, and emergency roadside services built for commercial semi-trucks, owner-operators, and fleet vehicles operating along Interstate 40.</p>
            </div>
            <div className="col-span-4 flex justify-end">
              <a href="tel:+19289850287" className="inline-flex items-center justify-center gap-2 bg-accent text-on-accent hover:bg-accent-hover px-6 py-3.5 rounded font-body text-label-lg transition-colors duration-state-change">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
                <span>Call Shop: (928) 985-0287</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-surface-dark text-on-surface-dark border-b border-outline-dark px-6 py-12 flex flex-col gap-4 hidden md:flex lg:hidden">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-body text-body-sm text-on-dark-muted">
          <Link href="/">Home</Link>
          <span className="material-symbols-outlined text-body-sm" aria-hidden="true">chevron_right</span>
          <span className="text-on-surface-dark font-medium" aria-current="page">Services</span>
        </nav>
        <span className="inline-flex items-center self-start bg-primary text-on-primary border border-outline-dark px-3 py-1 rounded-sm font-body text-label-sm uppercase tracking-wider">HOLBROOK, ARIZONA • INTERSTATE-40, EXIT#285</span>
        <h1 className="font-headline text-headline-lg text-on-surface-dark uppercase tracking-tight">Commercial Truck &amp; Trailer Services</h1>
        <p className="font-body text-body-md text-on-dark-muted max-w-prose">Five core repair, maintenance, tire, and emergency roadside services built for commercial semi-trucks, owner-operators, and fleet vehicles operating along Interstate 40.</p>
        <div className="pt-1">
          <a href="tel:+19289850287" className="inline-flex items-center justify-center gap-2 bg-accent text-on-accent hover:bg-accent-hover px-6 py-3 rounded font-body text-label-lg">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
            <span>Call Shop: (928) 985-0287</span>
          </a>
        </div>
      </section>
      <section className="bg-surface-dark text-on-surface-dark border-b border-outline-dark px-4 py-10 flex flex-col gap-4 md:hidden">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-body text-body-sm text-on-dark-muted">
          <Link href="/" className="hover:text-on-surface-dark">Home</Link>
          <span className="material-symbols-outlined text-body-sm" aria-hidden="true">chevron_right</span>
          <span className="text-on-surface-dark font-semibold" aria-current="page">Services</span>
        </nav>
        <h1 className="font-headline text-display-lg-mobile text-on-surface-dark uppercase tracking-tight">Commercial Truck &amp; Trailer Services</h1>
        <p className="font-body text-body-md text-on-dark-muted text-pretty">Five core repair, maintenance, tire, and emergency roadside services built for commercial trucks and trailers along Interstate 40.</p>
        <a href="tel:+19289850287" className="w-full inline-flex items-center justify-center gap-2 bg-accent text-on-accent px-5 py-3.5 rounded font-body text-label-lg">
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
          <span>Call Shop: (928) 985-0287</span>
        </a>
      </section>
    </>
  );
}

export function ServicesJumpLinks() {
  return (
    <>
      <section className="bg-surface-secondary border-b border-outline hidden lg:block">
        <div className="desktop-container py-4 flex flex-wrap items-center justify-between gap-3">
          <span className="font-body text-label-md text-on-surface-muted uppercase tracking-wider">Core Services:</span>
          <div className="flex flex-wrap items-center gap-3">
            <a href="#service-major-repair" className="bg-surface border border-outline hover:border-primary px-3.5 py-1.5 rounded-sm font-body text-label-md text-on-surface transition-colors">1. Major &amp; Minor Repair</a>
            <a href="#service-light-mech" className="bg-surface border border-outline hover:border-primary px-3.5 py-1.5 rounded-sm font-body text-label-md text-on-surface transition-colors">2. Light Mechanical &amp; Batteries</a>
            <a href="#service-roadside" className="bg-surface border border-outline hover:border-primary px-3.5 py-1.5 rounded-sm font-body text-label-md text-on-surface transition-colors">3. Emergency Roadside</a>
            <a href="#service-oil-pm" className="bg-surface border border-outline hover:border-primary px-3.5 py-1.5 rounded-sm font-body text-label-md text-on-surface transition-colors">4. Oil &amp; PM Services</a>
            <a href="#service-tires" className="bg-surface border border-outline hover:border-primary px-3.5 py-1.5 rounded-sm font-body text-label-md text-on-surface transition-colors">5. New &amp; Used Tires</a>
          </div>
        </div>
      </section>
      <section className="bg-surface-secondary border-b border-outline px-6 py-4 flex flex-wrap items-center gap-2 hidden md:flex lg:hidden">
        <span className="font-body text-label-sm text-on-surface-muted uppercase tracking-wider mr-1">Core Services:</span>
        <a href="#service-major-repair" className="bg-surface border border-outline hover:border-primary px-3 py-1.5 rounded-sm font-body text-label-sm text-on-surface">1. Major &amp; Minor Repair</a>
        <a href="#service-light-mech" className="bg-surface border border-outline hover:border-primary px-3 py-1.5 rounded-sm font-body text-label-sm text-on-surface">2. Light Mechanical</a>
        <a href="#service-roadside" className="bg-surface border border-outline hover:border-primary px-3 py-1.5 rounded-sm font-body text-label-sm text-on-surface">3. Roadside</a>
        <a href="#service-oil-pm" className="bg-surface border border-outline hover:border-primary px-3 py-1.5 rounded-sm font-body text-label-sm text-on-surface">4. Oil &amp; PM</a>
        <a href="#service-tires" className="bg-surface border border-outline hover:border-primary px-3 py-1.5 rounded-sm font-body text-label-sm text-on-surface">5. New &amp; Used Tires</a>
      </section>
      <section className="bg-surface-secondary border-b border-outline px-4 py-4 flex flex-col gap-2 md:hidden">
        <span className="font-body text-label-sm text-on-surface-muted uppercase tracking-wider">Jump to Service</span>
        <div className="flex flex-wrap gap-2">
          <a href="#service-major-repair" className="bg-surface border border-outline px-3 py-1.5 rounded-sm font-body text-label-sm text-on-surface">1. Truck &amp; Trailer</a>
          <a href="#service-light-mech" className="bg-surface border border-outline px-3 py-1.5 rounded-sm font-body text-label-sm text-on-surface">2. Light Mech &amp; Batteries</a>
          <a href="#service-roadside" className="bg-surface border border-outline px-3 py-1.5 rounded-sm font-body text-label-sm text-on-surface">3. Roadside</a>
          <a href="#service-oil-pm" className="bg-surface border border-outline px-3 py-1.5 rounded-sm font-body text-label-sm text-on-surface">4. Oil &amp; PM</a>
          <a href="#service-tires" className="bg-surface border border-outline px-3 py-1.5 rounded-sm font-body text-label-sm text-on-surface">5. Tires</a>
        </div>
      </section>
    </>
  );
}

export function ServicesDispatch() {
  return (
    <>
      <section className="bg-surface-dark text-on-surface-dark py-16 border-y border-outline-dark hidden lg:block">
        <div className="desktop-container flex flex-wrap items-center justify-between gap-8">
          <div className="flex flex-col items-start gap-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-accent text-on-accent px-3 py-1 rounded-sm">
              <span className="inline-block w-2 h-2 rounded-full bg-on-accent" aria-hidden="true"></span>
              <span className="font-body text-label-sm uppercase tracking-wider">24/7 ROADSIDE ASSISTANCE</span>
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface-dark uppercase tracking-tight">Broken Down on I-40? Call Dispatch Directly.</h2>
            <p className="font-body text-body-md text-on-dark-muted">For emergency roadside assistance near Holbrook or Interstate-40, Exit#285, phone calls are the fastest way to reach our team and confirm dispatch availability.</p>
          </div>
          <a href="tel:+19289850287" className="inline-flex items-center justify-center gap-3 bg-accent text-on-accent hover:bg-accent-hover px-8 py-4 rounded font-body text-title-md transition-colors">
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">call</span>
            <span className="tabular-nums">Call +1 (928) 985-0287</span>
          </a>
        </div>
      </section>
      <section className="bg-surface-dark text-on-surface-dark px-4 py-10 flex flex-col gap-4 md:hidden">
        <span className="inline-flex items-center self-start gap-2 bg-accent text-on-accent px-3 py-1 rounded-sm">
          <span className="inline-block w-2 h-2 rounded-full bg-on-accent" aria-hidden="true"></span>
          <span className="font-body text-label-sm uppercase">24/7 ROADSIDE</span>
        </span>
        <h2 className="font-headline text-headline-lg-mobile text-on-surface-dark uppercase tracking-tight">Broken Down on I-40? Call Dispatch Directly.</h2>
        <p className="font-body text-body-sm text-on-dark-muted">Phone calls are the fastest way to confirm emergency roadside availability near Holbrook and Interstate-40, Exit#285.</p>
        <a href="tel:+19289850287" className="w-full inline-flex items-center justify-center gap-2 bg-accent text-on-accent py-3.5 rounded font-body text-title-md">
          <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">call</span>
          <span className="tabular-nums">Call +1 (928) 985-0287</span>
        </a>
      </section>
    </>
  );
}

export function ServicesPayment() {
  return (
    <>
      <section className="bg-surface py-10 border-b border-outline hidden lg:block">
        <div className="desktop-container flex flex-col gap-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center self-start font-body text-label-sm bg-accent-tint text-on-accent-tint px-3 py-1 rounded-sm uppercase tracking-wider">PAYMENT OPTIONS</span>
              <h2 className="font-headline text-headline-md text-on-surface uppercase tracking-tight">Accepted Payment Methods</h2>
            </div>
            <p className="font-body text-body-sm text-on-surface-muted">For your convenience, we accept major credit cards, EFS, Fleet One, COMchecks, Zelle, and cash.</p>
          </div>
          <div className="grid grid-cols-6 gap-4">
            <div className="bg-surface-secondary border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">credit_card</span>
              <span className="font-body text-label-md text-on-surface">Major Credit Cards</span>
            </div>
            <div className="bg-surface-secondary border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">local_shipping</span>
              <span className="font-body text-label-md text-on-surface">EFS</span>
            </div>
            <div className="bg-surface-secondary border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">credit_score</span>
              <span className="font-body text-label-md text-on-surface">Fleet One</span>
            </div>
            <div className="bg-surface-secondary border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">receipt_long</span>
              <span className="font-body text-label-md text-on-surface">COMchecks</span>
            </div>
            <div className="bg-surface-secondary border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">send_to_mobile</span>
              <span className="font-body text-label-md text-on-surface">Zelle</span>
            </div>
            <div className="bg-surface-secondary border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">payments</span>
              <span className="font-body text-label-md text-on-surface">Cash</span>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-surface px-6 py-10 border-t border-outline flex flex-col gap-4 hidden md:flex lg:hidden">
        <div className="flex flex-col gap-1">
          <span className="inline-flex items-center self-start font-body text-label-sm bg-accent-tint text-on-accent-tint px-3 py-1 rounded-sm uppercase tracking-wider">PAYMENT OPTIONS</span>
          <h2 className="font-headline text-headline-md text-on-surface uppercase tracking-tight">Accepted Payment Methods</h2>
          <p className="font-body text-body-sm text-on-surface-muted">For your convenience, we accept major credit cards, EFS, Fleet One, COMchecks, Zelle, and cash.</p>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-surface-secondary border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
            <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">credit_card</span>
            <span className="font-body text-label-md text-on-surface">Major Credit Cards</span>
          </div>
          <div className="bg-surface-secondary border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
            <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">local_shipping</span>
            <span className="font-body text-label-md text-on-surface">EFS</span>
          </div>
          <div className="bg-surface-secondary border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
            <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">credit_score</span>
            <span className="font-body text-label-md text-on-surface">Fleet One</span>
          </div>
          <div className="bg-surface-secondary border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
            <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">receipt_long</span>
            <span className="font-body text-label-md text-on-surface">COMchecks</span>
          </div>
          <div className="bg-surface-secondary border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
            <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">send_to_mobile</span>
            <span className="font-body text-label-md text-on-surface">Zelle</span>
          </div>
          <div className="bg-surface-secondary border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
            <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">payments</span>
            <span className="font-body text-label-md text-on-surface">Cash</span>
          </div>
        </div>
      </section>
      <section className="bg-surface border-t border-outline px-4 py-10 flex flex-col gap-4 md:hidden">
        <span className="inline-flex items-center self-start font-body text-label-sm bg-accent-tint text-on-accent-tint px-3 py-1 rounded-sm uppercase tracking-wider">PAYMENT OPTIONS</span>
        <h2 className="font-headline text-headline-lg-mobile text-on-surface uppercase tracking-tight">Accepted Payment Methods</h2>
        <p className="font-body text-body-sm text-on-surface-muted">For your convenience, we accept major credit cards, EFS, Fleet One, COMchecks, Zelle, and cash.</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-surface-secondary border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
            <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">credit_card</span>
            <span className="font-body text-label-md text-on-surface">Major Credit Cards</span>
          </div>
          <div className="bg-surface-secondary border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
            <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">local_shipping</span>
            <span className="font-body text-label-md text-on-surface">EFS</span>
          </div>
          <div className="bg-surface-secondary border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
            <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">credit_score</span>
            <span className="font-body text-label-md text-on-surface">Fleet One</span>
          </div>
          <div className="bg-surface-secondary border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
            <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">receipt_long</span>
            <span className="font-body text-label-md text-on-surface">COMchecks</span>
          </div>
          <div className="bg-surface-secondary border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
            <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">send_to_mobile</span>
            <span className="font-body text-label-md text-on-surface">Zelle</span>
          </div>
          <div className="bg-surface-secondary border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
            <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">payments</span>
            <span className="font-body text-label-md text-on-surface">Cash</span>
          </div>
        </div>
      </section>
    </>
  );
}

export function ServicesFaq() {
  return (
    <>
      <section className="bg-surface-secondary py-section-lg border-b border-outline hidden lg:block">
        <div className="desktop-container grid grid-cols-12 gap-10">
          <div className="col-span-4 flex flex-col gap-3">
            <span className="inline-flex items-center self-start font-body text-label-md bg-accent-tint text-on-accent-tint px-3 py-1 rounded-sm uppercase tracking-wider">FAQ</span>
            <h2 className="font-headline text-headline-lg text-on-surface uppercase tracking-tight">Frequently Asked Questions</h2>
            <p className="font-body text-body-md text-on-surface-muted">Quick answers about our shop hours, I-40 location, tire inventory, and roadside dispatch.</p>
          </div>
          <div className="col-span-8 flex flex-col gap-3">
            <details className="bg-surface border border-outline rounded-md p-5 group" open>
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-body text-title-md text-on-surface">
                <span>Where are you located off Interstate 40?</span>
                <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">expand_more</span>
              </summary>
              <p className="font-body text-body-md text-on-surface-muted pt-3 mt-3 border-t border-outline">Our facility is located at 1508 W Joy Nevin Ave Holbrook, AZ 86025 United States, conveniently accessible from Interstate-40, Exit#285.</p>
            </details>
            <details className="bg-surface border border-outline rounded-md p-5 group">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-body text-title-md text-on-surface">
                <span>What are your regular shop hours vs. roadside hours?</span>
                <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">expand_more</span>
              </summary>
              <p className="font-body text-body-md text-on-surface-muted pt-3 mt-3 border-t border-outline">Regular shop hours are Monday through Sunday, 8:00 AM to 8:00 PM. Emergency roadside assistance is advertised as available 24/7 by calling +1 (928) 985-0287 or +1 (928) 985-0283.</p>
            </details>
            <details className="bg-surface border border-outline rounded-md p-5 group">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-body text-title-md text-on-surface">
                <span>Do you carry both new and used commercial truck tires?</span>
                <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">expand_more</span>
              </summary>
              <p className="font-body text-body-md text-on-surface-muted pt-3 mt-3 border-t border-outline">Yes, we offer both new and used commercial tires. Because tire sizes and inventory vary daily, please call +1 (928) 985-0287 to confirm availability for your specific steer, drive, or trailer size.</p>
            </details>
            <details className="bg-surface border border-outline rounded-md p-5 group">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-body text-title-md text-on-surface">
                <span>Do I need an appointment for repairs or an oil &amp; PM service?</span>
                <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">expand_more</span>
              </summary>
              <p className="font-body text-body-md text-on-surface-muted pt-3 mt-3 border-t border-outline">No appointment is needed—our shop operates on a walk-in, First Come, First Served (FCFS) basis. Call +1 (928) 985-0287 or email service@holbrooktruckrepair.com with your truck or trailer details before arriving.</p>
            </details>
          </div>
        </div>
      </section>
      <section className="bg-surface-secondary px-6 py-12 border-t border-outline flex flex-col gap-6 hidden md:flex lg:hidden">
        <div className="flex flex-col gap-2">
          <span className="inline-flex items-center self-start font-body text-label-sm bg-accent-tint text-on-accent-tint px-3 py-1 rounded-sm uppercase tracking-wider">FAQ</span>
          <h2 className="font-headline text-headline-md text-on-surface uppercase tracking-tight">Frequently Asked Questions</h2>
        </div>
        <div className="flex flex-col gap-3">
          <details className="bg-surface border border-outline rounded-md p-4" open>
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-body text-title-md text-on-surface">
              <span>Where are you located off Interstate 40?</span>
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">expand_more</span>
            </summary>
            <p className="font-body text-body-sm text-on-surface-muted pt-3 mt-3 border-t border-outline">Our facility is located at 1508 W Joy Nevin Ave Holbrook, AZ 86025 United States, conveniently accessible from Interstate-40, Exit#285.</p>
          </details>
          <details className="bg-surface border border-outline rounded-md p-4">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-body text-title-md text-on-surface">
              <span>What are your regular shop hours vs. roadside hours?</span>
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">expand_more</span>
            </summary>
            <p className="font-body text-body-sm text-on-surface-muted pt-3 mt-3 border-t border-outline">Regular shop hours are Monday through Sunday, 8:00 AM to 8:00 PM. Emergency roadside assistance is advertised as available 24/7 by calling +1 (928) 985-0287 or +1 (928) 985-0283.</p>
          </details>
          <details className="bg-surface border border-outline rounded-md p-4">
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-body text-title-md text-on-surface">
              <span>Do I need an appointment for repairs or an oil &amp; PM service?</span>
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">expand_more</span>
            </summary>
            <p className="font-body text-body-sm text-on-surface-muted pt-3 mt-3 border-t border-outline">No appointment is needed—our shop operates on a walk-in, First Come, First Served (FCFS) basis.</p>
          </details>
        </div>
      </section>
      <section className="bg-surface-secondary border-t border-outline px-4 py-10 flex flex-col gap-4 md:hidden">
        <h2 className="font-headline text-headline-lg-mobile text-on-surface uppercase tracking-tight">Frequently Asked Questions</h2>
        <details className="bg-surface border border-outline rounded-md p-4" open>
          <summary className="flex items-center justify-between gap-3 cursor-pointer list-none font-body text-title-md text-on-surface">
            <span>Where are you located off I-40?</span>
            <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">expand_more</span>
          </summary>
          <p className="font-body text-body-sm text-on-surface-muted pt-3 mt-3 border-t border-outline">1508 W Joy Nevin Ave Holbrook, AZ 86025 United States, right off Interstate-40, Exit#285.</p>
        </details>
        <details className="bg-surface border border-outline rounded-md p-4">
          <summary className="flex items-center justify-between gap-3 cursor-pointer list-none font-body text-title-md text-on-surface">
            <span>What are your shop and roadside hours?</span>
            <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">expand_more</span>
          </summary>
          <p className="font-body text-body-sm text-on-surface-muted pt-3 mt-3 border-t border-outline">Shop hours are Monday–Sunday, 8:00 AM–8:00 PM. Emergency roadside assistance is advertised 24/7 by phone.</p>
        </details>
        <details className="bg-surface border border-outline rounded-md p-4">
          <summary className="flex items-center justify-between gap-3 cursor-pointer list-none font-body text-title-md text-on-surface">
            <span>Do you stock new and used truck tires?</span>
            <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">expand_more</span>
          </summary>
          <p className="font-body text-body-sm text-on-surface-muted pt-3 mt-3 border-t border-outline">Yes. Call +1 (928) 985-0287 to check current stock for your steer, drive, or trailer tire size.</p>
        </details>
      </section>
    </>
  );
}

export function ServicesFooter() {
  return (
    <>
      <footer className="bg-surface-dark text-on-surface-dark border-t border-outline-dark pt-14 pb-10 hidden lg:block">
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
                <Link href="/" className="font-body text-body-sm text-on-dark-muted hover:text-on-surface-dark">Home</Link>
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
                <Link href={serviceLinks["service-major-repair"]} className="font-body text-body-sm text-on-dark-muted hover:text-on-surface-dark">Major &amp; Minor Truck &amp; Trailer Repair</Link>
              </li>
              <li>
                <Link href={serviceLinks["service-light-mech"]} className="font-body text-body-sm text-on-dark-muted hover:text-on-surface-dark">Light Mechanical &amp; Batteries</Link>
              </li>
              <li>
                <Link href={serviceLinks["service-roadside"]} className="font-body text-body-sm text-on-dark-muted hover:text-on-surface-dark">Emergency Roadside Assistance</Link>
              </li>
              <li>
                <Link href={serviceLinks["service-oil-pm"]} className="font-body text-body-sm text-on-dark-muted hover:text-on-surface-dark">Commercial Truck Oil &amp; PM Services</Link>
              </li>
              <li>
                <Link href={serviceLinks["service-tires"]} className="font-body text-body-sm text-on-dark-muted hover:text-on-surface-dark">New &amp; Used Tires</Link>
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
      <footer className="bg-surface-dark text-on-surface-dark border-t border-outline-dark px-6 pt-10 pb-8 flex flex-col gap-5 hidden md:flex lg:hidden">
        <div className="grid grid-cols-3 gap-6 pb-6 border-b border-outline-dark">
          <div className="flex flex-col gap-3">
            <div className="bg-surface rounded-sm p-2 inline-flex w-fit">
              <HomeImage src="/home/logo.png" alt="Holbrook Truck Repair Inc" className="h-9 w-auto object-contain" />
            </div>
            <p className="font-body text-body-sm text-on-dark-muted">1508 W Joy Nevin Ave Holbrook, AZ 86025 United States • Interstate-40, Exit#285</p>
          </div>
          <div className="flex flex-col gap-2 text-body-sm text-on-dark-muted">
            <span className="font-body text-label-md text-on-surface-dark uppercase">Quick Links</span>
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href={serviceLinks["service-roadside"]}>Roadside Assistance</Link>
            <Link href="/about-us">About Us</Link>
            <Link href="/our-team" prefetch={false}>Our Team</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="flex flex-col gap-2 text-body-sm text-on-dark-muted">
            <span className="font-body text-label-md text-on-surface-dark uppercase">Shop &amp; Dispatch</span>
            <a href="tel:+19289850287" className="font-mono text-on-surface-dark tabular-nums">+1 (928) 985-0287</a>
            <a href="tel:+19289850283" className="font-mono text-on-surface-dark tabular-nums">+1 (928) 985-0283</a>
            <a href="mailto:service@holbrooktruckrepair.com" className="break-all hover:text-on-surface-dark">service@holbrooktruckrepair.com</a>
            <a href="mailto:petemander@holbrooktruckrepair.com" className="break-all hover:text-on-surface-dark">petemander@holbrooktruckrepair.com</a>
            <span>Walk-In Service (FCFS)</span>
          </div>
        </div>
        <div className="border-b border-outline-dark pb-4 text-body-sm text-on-dark-muted flex flex-wrap items-center justify-between gap-2">
          <span className="font-body text-label-sm text-on-surface-dark uppercase">Accepted Payment Methods</span>
          <span>Major Credit Cards • EFS • Fleet One • COMchecks • Zelle • Cash</span>
        </div>
        <div className="text-body-sm text-on-dark-muted">© 2026 Holbrook Truck Repair Inc.</div>
      </footer>
      <footer className="bg-surface-dark text-on-surface-dark border-t border-outline-dark px-4 pt-10 pb-8 flex flex-col gap-6 md:hidden">
        <div className="flex flex-col gap-3">
          <div className="bg-surface rounded-sm p-2 inline-flex w-fit">
            <HomeImage src="/home/logo.png" alt="Holbrook Truck Repair Inc" className="h-9 w-auto object-contain" />
          </div>
          <p className="font-body text-body-sm text-on-dark-muted">1508 W Joy Nevin Ave Holbrook, AZ 86025 United States • Interstate-40, Exit#285</p>
          <div className="flex flex-col gap-1 text-body-sm">
            <a href="tel:+19289850287" className="font-mono text-on-surface-dark tabular-nums">+1 (928) 985-0287</a>
            <a href="tel:+19289850283" className="font-mono text-on-surface-dark tabular-nums">+1 (928) 985-0283</a>
            <a href="mailto:service@holbrooktruckrepair.com" className="text-on-dark-muted break-all">service@holbrooktruckrepair.com</a>
            <a href="mailto:petemander@holbrooktruckrepair.com" className="text-on-dark-muted break-all">petemander@holbrooktruckrepair.com</a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6 text-body-sm text-on-dark-muted">
          <div className="flex flex-col gap-2">
            <span className="font-body text-label-md text-on-surface-dark uppercase">Quick Links</span>
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href={serviceLinks["service-roadside"]}>Roadside</Link>
            <Link href="/about-us">About Us</Link>
            <Link href="/our-team" prefetch={false}>Our Team</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-body text-label-md text-on-surface-dark uppercase">Core Services</span>
            <span>Truck &amp; Trailer Repair</span>
            <span>Light Mech &amp; Batteries</span>
            <span>Roadside Assistance</span>
            <span>Oil &amp; PM Services</span>
            <span>New &amp; Used Tires</span>
          </div>
        </div>
        <div className="border-t border-outline-dark pt-4 text-body-sm text-on-dark-muted flex flex-col gap-1">
          <span className="font-body text-label-sm text-on-surface-dark uppercase">Accepted Payment Methods</span>
          <span>Major Credit Cards • EFS • Fleet One • COMchecks • Zelle • Cash</span>
        </div>
        <div className="border-t border-outline-dark pt-4 text-body-sm text-on-dark-muted flex flex-col gap-2">
          <span>© 2026 Holbrook Truck Repair Inc.</span>
          <div className="flex gap-4">
            <span>Privacy Policy</span>
            <span>Terms of Use</span>
          </div>
        </div>
      </footer>
    </>
  );
}
