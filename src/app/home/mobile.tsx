import Link from "next/link";
import { ReviewsSection } from "./reviews";
import { HomeImage, ShopMap, shopDirections } from "./shared";
import { HomeMenu, HomeMenuDrawer, HomeMenuToggle } from "./menu";

export function MobileHome() {
  return (
    <div className="min-h-screen flex-col bg-surface text-on-surface font-body flex md:hidden" data-home-layout="mobile">
      <HomeMenu className="sticky top-0 z-40 w-full" id="mobile-nav-drawer">
        <div className="bg-surface-dark text-on-surface-dark border-b border-outline-dark text-center">
          <div className="flex items-center justify-center gap-1.5 bg-accent text-on-accent px-2 py-1.5 text-label-sm tracking-normal whitespace-nowrap">
            <span className="size-1.5 shrink-0 rounded-full bg-on-accent" aria-hidden="true"></span>
            <span>24/7 Roadside • Interstate-40, Exit#285</span>
          </div>
          <a href="tel:+19289850287" className="flex min-h-8 items-center justify-center px-3 font-mono text-label-sm tabular-nums whitespace-nowrap hover:text-on-dark-muted">
            +1 (928) 985-0287
          </a>
        </div>
        <div className="bg-surface border-b border-outline px-4 py-2.5 flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm">
            <HomeImage src="/home/logo.png" alt="Holbrook Truck Repair Inc" className="h-10 w-auto object-contain" />
          </a>
          <HomeMenuToggle className="inline-flex items-center justify-center w-11 h-11 rounded border border-outline bg-surface text-on-surface hover:bg-surface-secondary transition-colors duration-state-change" />
        </div>
        <HomeMenuDrawer aria-label="Mobile navigation" className="bg-surface border-b border-outline px-4 py-4 flex-col gap-2">
          <a href="#top" className="py-2.5 px-3 rounded-sm bg-surface-secondary font-body text-label-lg text-primary">Home</a>
          <a href="#mobile-services" className="py-2.5 px-3 rounded-sm font-body text-label-lg text-on-surface-muted hover:bg-surface-secondary">Services</a>
          <a href="#mobile-roadside" className="py-2.5 px-3 rounded-sm font-body text-label-lg text-on-surface-muted hover:bg-surface-secondary">Roadside Assistance</a>
          <a href="#mobile-about" className="py-2.5 px-3 rounded-sm font-body text-label-lg text-on-surface-muted hover:bg-surface-secondary">About Us</a>
          <Link href="/our-team" className="py-2.5 px-3 rounded-sm font-body text-label-lg text-on-surface-muted hover:bg-surface-secondary" prefetch={false}>Our Team</Link>
          <a href="#mobile-location-contact" className="py-2.5 px-3 rounded-sm font-body text-label-lg text-on-surface-muted hover:bg-surface-secondary">Contact</a>
          <div className="pt-2 border-t border-outline mt-1 flex flex-col gap-1 text-body-sm text-on-surface-muted">
            <span>Shop Hours: Mon–Sun, 8:00 AM–8:00 PM</span>
            <span>1508 W Joy Nevin Ave Holbrook, AZ 86025 United States</span>
          </div>
        </HomeMenuDrawer>
      </HomeMenu>
      <main className="flex-1">
        <section className="relative bg-surface-dark text-on-surface-dark overflow-hidden">
          <HomeImage src="/home/hero.webp" alt="American heavy-duty semi-truck inside a commercial truck repair bay" className="absolute inset-0 w-full h-full object-cover object-[65%_center]" />
          <div className="absolute inset-0 bg-surface-dark/75" aria-hidden="true"></div>
          <div className="relative px-4 py-12 flex flex-col items-start gap-4">
            <span className="inline-flex items-center gap-2 bg-surface-dark-elevated text-on-surface-dark border border-outline-dark px-2.5 py-1 rounded-sm">
              <span className="font-body text-label-sm uppercase tracking-wider">HEAVY-DUTY TRUCK &amp; TRAILER REPAIR</span>
            </span>
            <h1 className="font-headline text-display-lg-mobile text-on-surface-dark uppercase tracking-tight text-balance">Keeping America&#39;s Trucks on the Road.</h1>
            <p className="font-body text-body-md text-on-dark-muted text-pretty">Professional truck and trailer repair, tire services, preventative maintenance, and 24/7 roadside assistance near Interstate-40, Exit#285 in Holbrook, Arizona.</p>
            <div className="w-full flex flex-col gap-3 pt-2">
              <a href="tel:+19289850287" className="w-full inline-flex items-center justify-center gap-2 bg-accent text-on-accent hover:bg-accent-hover px-5 py-3.5 rounded font-body text-label-lg transition-colors">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">call</span>
                <span>Call Now: (928) 985-0287</span>
              </a>
              <a href="#mobile-services" className="w-full inline-flex items-center justify-center gap-2 bg-surface-dark-elevated text-on-surface-dark border border-outline-dark px-5 py-3 rounded font-body text-label-lg transition-colors">
                <span>Explore Our Services</span>
              </a>
            </div>
          </div>
        </section>
        <section className="bg-surface-secondary border-b border-outline px-4 py-6 grid grid-cols-1 gap-3">
          <div className="bg-surface border border-outline rounded-md p-4 flex items-center gap-3">
            <span className="material-symbols-outlined text-headline-sm text-steel-gray shrink-0" aria-hidden="true">emergency</span>
            <div>
              <h2 className="font-body text-title-md text-on-surface">24/7 Emergency Assistance</h2>
              <p className="font-body text-body-sm text-on-surface-muted">Advertised 24/7 roadside dispatch.</p>
            </div>
          </div>
          <div className="bg-surface border border-outline rounded-md p-4 flex items-center gap-3">
            <span className="material-symbols-outlined text-headline-sm text-steel-gray shrink-0" aria-hidden="true">signpost</span>
            <div>
              <h2 className="font-body text-title-md text-on-surface">Interstate-40, Exit#285</h2>
              <p className="font-body text-body-sm text-on-surface-muted">1508 W Joy Nevin Ave Holbrook, AZ 86025 United States</p>
            </div>
          </div>
          <div className="bg-surface border border-outline rounded-md p-4 flex items-center gap-3">
            <span className="material-symbols-outlined text-headline-sm text-steel-gray shrink-0" aria-hidden="true">build</span>
            <div>
              <h2 className="font-body text-title-md text-on-surface">Heavy-Duty Truck &amp; Trailer Repair</h2>
              <p className="font-body text-body-sm text-on-surface-muted">Commercial tractors &amp; trailers.</p>
            </div>
          </div>
          <div className="bg-surface border border-outline rounded-md p-4 flex items-center gap-3">
            <span className="material-symbols-outlined text-headline-sm text-steel-gray shrink-0" aria-hidden="true">calendar_month</span>
            <div>
              <h2 className="font-body text-title-md text-on-surface">Open 7 Days a Week</h2>
              <p className="font-body text-body-sm text-on-surface-muted">Mon–Sun, 8:00 AM–8:00 PM</p>
            </div>
          </div>
        </section>
        <section id="mobile-about" className="bg-surface px-4 py-12 flex flex-col gap-6">
          <HomeImage src="/home/workshop.webp" alt="Diesel mechanic inspecting a commercial semi-truck inside a heavy-duty truck repair workshop" className="w-full h-56 object-cover rounded-md border border-outline" />
          <div className="flex flex-col items-start gap-4">
            <span className="inline-flex items-center font-body text-label-md bg-accent-tint text-on-accent-tint px-3 py-1 rounded-sm uppercase tracking-wider">ABOUT US</span>
            <h2 className="font-headline text-headline-lg-mobile text-on-surface uppercase tracking-tight">Your Trusted Truck Repair Shop in Holbrook, Arizona</h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">Serving commercial truck drivers, owner-operators, and fleet managers along Interstate 40 with mechanical repairs, preventative maintenance, tires, and roadside support.</p>
            <a href="#mobile-location-contact" className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-6 py-3 rounded font-body text-label-lg">
              <span>Learn More</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </a>
          </div>
        </section>
        <section id="mobile-services" className="bg-surface-secondary border-y border-outline px-4 py-12 flex flex-col gap-6">
          <div className="flex flex-col items-start gap-2">
            <span className="inline-flex items-center font-body text-label-md bg-accent-tint text-on-accent-tint px-3 py-1 rounded-sm uppercase tracking-wider">CORE SERVICES</span>
            <h2 className="font-headline text-headline-lg-mobile text-on-surface uppercase tracking-tight">Commercial Truck &amp; Trailer Services</h2>
          </div>
          <div className="grid grid-cols-1 gap-4">
            <article className="bg-surface border border-outline rounded-md overflow-hidden">
              <HomeImage src="/home/truck-repair.webp" alt="Major and minor truck and trailer repair bay" className="w-full h-44 object-cover border-b border-outline" />
              <div className="p-5 flex flex-col gap-2">
                <h3 className="font-body text-title-lg text-on-surface">Major &amp; Minor Truck &amp; Trailer Repair</h3>
                <p className="font-body text-body-sm text-on-surface-muted">Comprehensive mechanical repairs for heavy-duty tractors and commercial trailers.</p>
                <a href="#mobile-location-contact" className="inline-flex items-center gap-1 font-body text-label-lg text-primary pt-1">
                  <span>Learn More</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </a>
              </div>
            </article>
            <article className="bg-surface border border-outline rounded-md overflow-hidden">
              <HomeImage src="/home/batteries.webp" alt="Commercial truck batteries and light mechanical service" className="w-full h-44 object-cover border-b border-outline" />
              <div className="p-5 flex flex-col gap-2">
                <h3 className="font-body text-title-lg text-on-surface">Light Mechanical &amp; Batteries</h3>
                <p className="font-body text-body-sm text-on-surface-muted">Commercial battery replacements, starting/charging checks, and light mechanical fixes.</p>
                <a href="#mobile-location-contact" className="inline-flex items-center gap-1 font-body text-label-lg text-primary pt-1">
                  <span>Learn More</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </a>
              </div>
            </article>
            <article className="bg-surface border border-outline rounded-md overflow-hidden">
              <HomeImage src="/home/roadside.webp" alt="Emergency roadside assistance truck on I-40" className="w-full h-44 object-cover border-b border-outline" />
              <div className="p-5 flex flex-col gap-2">
                <h3 className="font-body text-title-lg text-on-surface">Emergency Roadside Assistance</h3>
                <p className="font-body text-body-sm text-on-surface-muted">Advertised 24/7 mobile dispatch for stranded drivers near Interstate-40, Exit#285.</p>
                <a href="#mobile-roadside" className="inline-flex items-center gap-1 font-body text-label-lg text-primary pt-1">
                  <span>Learn More</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </a>
              </div>
            </article>
            <article className="bg-surface border border-outline rounded-md overflow-hidden">
              <HomeImage src="/home/maintenance.webp" alt="Commercial truck oil and preventative maintenance service" className="w-full h-44 object-cover border-b border-outline" />
              <div className="p-5 flex flex-col gap-2">
                <h3 className="font-body text-title-lg text-on-surface">Commercial Truck Oil &amp; PM Services</h3>
                <p className="font-body text-body-sm text-on-surface-muted">Routine oil changes, filter replacements, and preventative maintenance.</p>
                <a href="#mobile-location-contact" className="inline-flex items-center gap-1 font-body text-label-lg text-primary pt-1">
                  <span>Learn More</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </a>
              </div>
            </article>
            <article className="bg-surface border border-outline rounded-md overflow-hidden">
              <HomeImage src="/home/tires.webp" alt="New and used commercial semi-truck tires" className="w-full h-44 object-cover border-b border-outline" />
              <div className="p-5 flex flex-col gap-2">
                <h3 className="font-body text-title-lg text-on-surface">New &amp; Used Tires</h3>
                <p className="font-body text-body-sm text-on-surface-muted">Commercial steer, drive, and trailer tires — new and used inventory.</p>
                <a href="#mobile-location-contact" className="inline-flex items-center gap-1 font-body text-label-lg text-primary pt-1">
                  <span>Learn More</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </a>
              </div>
            </article>
          </div>
        </section>
        <section id="mobile-roadside" className="bg-surface-dark text-on-surface-dark px-4 py-12 flex flex-col gap-5">
          <span className="inline-flex items-center self-start gap-2 bg-accent text-on-accent px-3 py-1 rounded-sm">
            <span className="inline-block w-2 h-2 rounded-full bg-on-accent" aria-hidden="true"></span>
            <span className="font-body text-label-sm uppercase">24/7 ROADSIDE DISPATCH</span>
          </span>
          <h2 className="font-headline text-headline-lg-mobile text-on-surface-dark uppercase tracking-tight">Broken Down on I-40? We&#39;re Here to Help.</h2>
          <p className="font-body text-body-md text-on-dark-muted">Call our dispatch line directly with your highway direction, nearest mile marker or exit, and breakdown details to confirm service availability.</p>
          <a href="tel:+19289850287" className="w-full inline-flex items-center justify-center gap-2 bg-accent text-on-accent px-6 py-4 rounded font-body text-title-md">
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">call</span>
            <span className="tabular-nums">Call +1 (928) 985-0287</span>
          </a>
        </section>
        <section className="bg-surface px-4 py-12 flex flex-col gap-6">
          <h2 className="font-headline text-headline-lg-mobile text-on-surface uppercase tracking-tight">Why Drivers Choose Holbrook Truck Repair</h2>
          <div className="grid grid-cols-1 gap-3">
            <div className="bg-surface-secondary border border-outline rounded-md p-4 flex items-center gap-3">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">local_shipping</span>
              <span className="font-body text-title-md text-on-surface">Commercial Truck &amp; Trailer Service</span>
            </div>
            <div className="bg-surface-secondary border border-outline rounded-md p-4 flex items-center gap-3">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">add_road</span>
              <span className="font-body text-title-md text-on-surface">Convenient Interstate-40, Exit#285 Location</span>
            </div>
            <div className="bg-surface-secondary border border-outline rounded-md p-4 flex items-center gap-3">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">forum</span>
              <span className="font-body text-title-md text-on-surface">Clear, Direct Communication</span>
            </div>
          </div>
          <div className="border-t border-outline pt-6 flex flex-col gap-4">
            <span className="inline-flex items-center self-start font-body text-label-sm bg-accent-tint text-on-accent-tint px-3 py-1 rounded-sm uppercase tracking-wider">FACILITIES &amp; DRIVER AMENITIES</span>
            <h3 className="font-headline text-headline-sm text-on-surface uppercase">Built for Big Rigs &amp; Long-Haul Drivers</h3>
            <HomeImage src="/home/yard.webp" alt="Heavy-duty truck repair bays and yard" className="w-full h-44 object-cover rounded-md border border-outline" />
            <ul className="grid grid-cols-1 gap-2.5">
              <li className="bg-surface-secondary border border-outline rounded-md p-3 flex items-center gap-3">
                <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">warehouse</span>
                <span className="font-body text-body-sm text-on-surface">Heavy-Duty Repair Bays</span>
              </li>
              <li className="bg-surface-secondary border border-outline rounded-md p-3 flex items-center gap-3">
                <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">local_parking</span>
                <span className="font-body text-body-sm text-on-surface">Truck Parking</span>
              </li>
              <li className="bg-surface-secondary border border-outline rounded-md p-3 flex items-center gap-3">
                <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">wc</span>
                <span className="font-body text-body-sm text-on-surface">Driver Restrooms</span>
              </li>
              <li className="bg-surface-secondary border border-outline rounded-md p-3 flex items-center gap-3">
                <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">shower</span>
                <span className="font-body text-body-sm text-on-surface">Shower Facilities</span>
              </li>
              <li className="bg-surface-secondary border border-outline rounded-md p-3 flex items-center gap-3">
                <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">hotel</span>
                <span className="font-body text-body-sm text-on-surface">24/7 Driver Lounge &amp; Overnight Accommodations</span>
              </li>
            </ul>
          </div>
        </section>
        <ReviewsSection variant="mobile" />
        <section id="mobile-location-contact" className="bg-surface px-4 py-12 flex flex-col gap-5">
          <span className="inline-flex items-center self-start font-body text-label-sm bg-accent-tint text-on-accent-tint px-3 py-1 rounded-sm uppercase tracking-wider">LOCATION &amp; HOURS</span>
          <h2 className="font-headline text-headline-lg-mobile text-on-surface uppercase tracking-tight">Find Us Near Interstate-40, Exit#285</h2>
          <div className="bg-surface-secondary border border-outline rounded-md p-5 flex flex-col gap-3">
            <p className="font-body text-body-md text-on-surface">1508 W Joy Nevin Ave, Holbrook, AZ 86025, United States</p>
            <p className="font-mono text-mono-md text-primary">Interstate-40, Exit#285</p>
            <p className="font-body text-body-sm text-on-surface-muted">Monday–Sunday, 8:00 AM–8:00 PM • 24/7 Emergency Roadside Assistance</p>
            <p className="font-body text-body-sm text-on-surface font-medium">Walk-In Only • First Come, First Served (FCFS)</p>
            <div className="flex flex-col gap-1 pt-1">
              <a href="tel:+19289850287" className="font-mono text-title-md text-on-surface hover:text-primary tabular-nums">+1 (928) 985-0287</a>
              <a href="tel:+19289850283" className="font-mono text-title-md text-on-surface hover:text-primary tabular-nums">+1 (928) 985-0283</a>
            </div>
            <div className="flex flex-col gap-1">
              <a href="mailto:service@holbrooktruckrepair.com" className="font-body text-body-sm text-on-surface-muted hover:text-primary break-all">service@holbrooktruckrepair.com</a>
              <a href="mailto:petemander@holbrooktruckrepair.com" className="font-body text-body-sm text-on-surface-muted hover:text-primary break-all">petemander@holbrooktruckrepair.com</a>
            </div>
          </div>
          <ShopMap className="h-80 w-full" />
        </section>
        <section className="bg-surface-secondary border-t border-outline px-4 py-10 flex flex-col gap-4">
          <span className="inline-flex items-center self-start font-body text-label-sm bg-accent-tint text-on-accent-tint px-3 py-1 rounded-sm uppercase tracking-wider">PAYMENT OPTIONS</span>
          <h2 className="font-headline text-headline-lg-mobile text-on-surface uppercase tracking-tight">Accepted Payment Methods</h2>
          <p className="font-body text-body-sm text-on-surface-muted">For your convenience, we accept major credit cards, EFS, Fleet One, COMchecks, Zelle, and cash.</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-surface border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">credit_card</span>
              <span className="font-body text-label-md text-on-surface">Major Credit Cards</span>
            </div>
            <div className="bg-surface border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">local_shipping</span>
              <span className="font-body text-label-md text-on-surface">EFS</span>
            </div>
            <div className="bg-surface border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">credit_score</span>
              <span className="font-body text-label-md text-on-surface">Fleet One</span>
            </div>
            <div className="bg-surface border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">receipt_long</span>
              <span className="font-body text-label-md text-on-surface">COMchecks</span>
            </div>
            <div className="bg-surface border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">send_to_mobile</span>
              <span className="font-body text-label-md text-on-surface">Zelle</span>
            </div>
            <div className="bg-surface border border-outline rounded-md p-3.5 flex flex-col items-center justify-center text-center gap-1.5">
              <span className="material-symbols-outlined text-title-lg text-primary" aria-hidden="true">payments</span>
              <span className="font-body text-label-md text-on-surface">Cash</span>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-surface-dark text-on-surface-dark border-t border-outline-dark px-4 pt-10 pb-8 flex flex-col gap-6">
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
            <a href="#top">Home</a>
            <a href="#mobile-services">Services</a>
            <a href="#mobile-roadside">Roadside</a>
            <a href="#mobile-about">About Us</a>
            <Link href="/our-team" prefetch={false}>Our Team</Link>
            <a href="#mobile-location-contact">Contact</a>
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
      <div className="sticky bottom-0 z-50 grid shrink-0 grid-cols-2 gap-3 border-t border-outline-dark bg-surface-dark px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <a href="tel:+19289850287" className="inline-flex items-center justify-center gap-2 bg-accent text-on-accent py-3 rounded font-body text-label-lg">
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
          <span>Call Now</span>
        </a>
        <a href={shopDirections} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-surface-dark-elevated text-on-surface-dark border border-outline-dark py-3 rounded font-body text-label-lg">
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">directions</span>
          <span>Get Directions</span>
        </a>
      </div>
    </div>
  );
}
