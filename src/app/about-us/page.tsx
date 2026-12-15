import type { Metadata } from "next";
import Image from "next/image";
import shopExterior from "../../../public/client-photos/shop-exterior.webp";
import Link from "next/link";
import { googleReviewsUrl } from "../home/google-reviews";
import { MobileActionBar } from "../home/mobile-chrome";
import { HomeImage } from "../home/shared";
import { ServicesFooter, ServicesHeader } from "../services/sections";

export const metadata: Metadata = {
  title: "About Holbrook Truck Repair Inc. | Holbrook, AZ",
  description: "Learn about Holbrook Truck Repair Inc., our commercial truck repair bays, and driver amenities near Interstate 40, Exit 285.",
};

const width = "desktop-container [--container-padding:1rem] md:[--container-padding:1.5rem] lg:[--container-padding:2rem]";
const sectionSpacing = "py-10 md:py-12 lg:py-section-lg";
const heading = "font-headline text-headline-lg-mobile uppercase tracking-tight md:text-headline-md lg:text-headline-lg";
const tag = "w-fit rounded-sm bg-accent-tint px-3 py-1 text-label-sm uppercase tracking-wider text-on-accent-tint";
const phone = "tel:+19289850287";
const contactStyle = "min-h-11 items-center justify-center rounded border border-outline-dark bg-surface-dark-elevated px-4 py-2 text-label-md hover:bg-primary";

const amenities = [
  { icon: "warehouse", name: "Heavy-Duty Repair Bays" },
  { icon: "local_parking", name: "Truck Parking" },
  { icon: "wc", name: "Driver Restrooms" },
  { icon: "shower", name: "Shower Facilities" },
  { icon: "hotel", name: "24/7 Driver Lounge & Overnight Accommodations" },
];

function CustomerTrust({ className }: { className: string }) {
  return (
    <div className={`grid content-center gap-2 rounded-md border border-outline p-4 md:gap-3 md:bg-surface md:p-6 lg:p-8 ${className}`}>
      <span className={`hidden md:inline-block ${tag}`}>Customer Trust</span>
      <h2 className="text-title-md md:font-headline md:text-headline-sm md:uppercase lg:text-headline-md">
        4.8 / 5.0<span className="hidden md:inline"> Stars</span> • 68<span className="hidden md:inline"> Google</span> Reviews
      </h2>
      <a href={googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-6 w-fit items-center gap-1 text-label-md text-primary hover:underline">
        View Google Reviews <span aria-hidden="true" className="material-symbols-outlined text-title-md">open_in_new</span>
      </a>
    </div>
  );
}

export default function AboutUsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface font-body text-on-surface">
      <ServicesHeader current="about" />
      <main className="flex-1">
        <section className="border-b border-outline-dark bg-surface-dark py-10 text-on-surface-dark md:py-12 lg:py-14">
          <div className={`${width} grid gap-3 lg:gap-4`}>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-body-sm text-on-dark-muted">
              <Link href="/" className="hover:text-on-surface-dark">Home</Link>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">chevron_right</span>
              <span aria-current="page" className="text-on-surface-dark">About Us</span>
            </nav>
            <h1 className="font-headline text-display-lg-mobile uppercase tracking-tight md:text-headline-lg lg:text-display-lg">About Holbrook Truck Repair Inc</h1>
            <p className="max-w-prose text-on-dark-muted md:text-body-md lg:text-body-lg">
              <span className="text-body-sm md:hidden">Commercial semi-truck and trailer repair near Interstate-40, Exit#285 in Holbrook, Arizona.</span>
              <span className="hidden md:inline">A commercial semi-truck and trailer repair facility in Holbrook, Arizona dedicated to keeping Interstate 40 drivers and fleets moving safely.</span>
            </p>
          </div>
        </section>

        <section className={`border-b border-outline ${sectionSpacing}`}>
          <div className={`${width} grid items-center gap-5 md:grid-cols-2 md:gap-8 lg:gap-10`}>
            <Image src={shopExterior} quality={90} alt="Holbrook Truck Repair service trucks and workshop bays" sizes="(max-width: 767px) 100vw, 50vw" className="h-52 w-full rounded-md border border-outline object-cover object-[center_68%] md:h-72 lg:h-96" />
            <div className="grid min-w-0 gap-4 lg:gap-5">
              <span className={`hidden md:inline-block ${tag}`}>Our Mission</span>
              <h2 className={heading}>Practical<span className="hidden md:inline">, Straightforward</span> Heavy-Duty Truck Care</h2>
              <p className="text-body-sm text-on-surface-muted md:hidden">
                We serve owner-operators, commercial drivers, and fleet managers with major and minor truck &amp; trailer repair, light mechanical and battery service, oil &amp; PM maintenance, new and used tires, and 24/7 roadside assistance.
              </p>
              <p className="hidden text-body-sm text-pretty text-on-surface-muted md:block lg:text-body-md">
                Located at 1508 W Joy Nevin Ave Holbrook, AZ 86025 United States near Interstate-40, Exit#285, Holbrook Truck Repair Inc serves owner-operators, commercial truck drivers, and fleet managers with dependable mechanical repairs, light mechanical and battery service, oil &amp; PM maintenance, new and used tires, and 24/7 roadside assistance.
              </p>
              <p className="hidden text-body-sm text-pretty text-on-surface-muted md:block lg:text-body-md">
                Our commitment is straightforward: clear communication, honest shop-floor updates, and practical service focused on getting commercial vehicles back on the road.
              </p>
            </div>
          </div>
        </section>

        <section className={`md:border-b md:border-outline ${sectionSpacing}`}>
          <div className={`${width} grid min-w-0 gap-5 md:grid-cols-2 md:items-center md:gap-x-8 md:gap-y-4 lg:gap-x-10 lg:gap-y-5`}>
            <div className="grid gap-3 md:self-end lg:gap-4">
              <span className={tag}>Facilities &amp; Driver Amenities</span>
              <h2 className={heading}>Built for Big Rigs &amp; Long-Haul Drivers</h2>
              <p className="hidden text-body-sm text-on-surface-muted md:block lg:text-body-md">Designed with commercial rig access in mind right off Interstate-40, Exit#285.</p>
            </div>
            <HomeImage src="/home/yard.webp" alt="Commercial truck facility with repair bays and truck parking" className="h-44 w-full rounded-md border border-outline object-cover object-[32%_75%] md:col-start-2 md:row-span-2 md:row-start-1 md:h-72 lg:h-80" />
            <ul className="grid gap-2.5 md:grid-cols-2 md:self-start">
              {amenities.map(({ icon, name }) => (
                <li key={name} className="flex min-h-11 min-w-0 items-center gap-3 rounded-md border border-outline bg-surface-secondary p-3 text-label-md md:last:col-span-2 lg:p-3.5">
                  <span className="material-symbols-outlined shrink-0 text-title-md text-primary" aria-hidden="true">{icon}</span>
                  {name}
                </li>
              ))}
            </ul>
            <CustomerTrust className="bg-surface-secondary md:hidden" />
          </div>
        </section>

        <section className={`hidden bg-surface-secondary md:block ${sectionSpacing}`}>
          <div className={`${width} grid grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-6 lg:gap-8`}>
            <CustomerTrust className="" />
            <div className="grid gap-4 rounded-md bg-surface-dark p-6 text-on-surface-dark lg:p-8">
              <h2 className="font-headline text-headline-sm uppercase">Visit or Call Our Shop</h2>
              <address className="not-italic text-body-sm text-on-dark-muted">
                1508 W Joy Nevin Ave Holbrook, AZ 86025 United States • Interstate-40, Exit#285
                <br />Mon–Sun: 8:00 AM–8:00 PM • 24/7 Emergency Roadside
              </address>
              <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-mono-md">
                <a href={phone} className="hover:underline">+1 (928) 985-0287</a>
                <a href="tel:+19289850283" className="hover:underline">+1 (928) 985-0283</a>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={phone} className="inline-flex min-h-11 items-center justify-center gap-2 rounded bg-accent px-4 py-2 text-label-md text-on-accent hover:bg-accent-hover">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span> Call Now
                </a>
                <Link href="/contact" className={`inline-flex ${contactStyle}`}>Contact Us</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <ServicesFooter />
      <MobileActionBar />
    </div>
  );
}
