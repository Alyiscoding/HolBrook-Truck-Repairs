import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import billyPhoto from "../../../public/client-photos/james-billy.webp";
import krisePhoto from "../../../public/client-photos/krise.webp";
import shopExterior from "../../../public/client-photos/shop-exterior.webp";
import mannyPhoto from "../../../public/client-photos/varinder-manna.webp";
import { MobileActionBar } from "../home/mobile-chrome";
import { ServicesFooter, ServicesHeader } from "../services/sections";

export const metadata: Metadata = {
  title: "Our Team | Holbrook Truck Repair Inc.",
  description: "Meet the leadership and shop specialists behind Holbrook Truck Repair Inc. in Holbrook, Arizona.",
};

const width = "desktop-container [--container-padding:1rem] md:[--container-padding:1.5rem] lg:[--container-padding:2rem]";
const sectionSpacing = "py-10 md:py-12 lg:py-section-lg";
const heading = "font-headline text-headline-lg-mobile uppercase tracking-tight md:text-headline-md lg:text-headline-lg";
const label = "text-label-md uppercase tracking-wider text-primary";
const card = "overflow-hidden rounded-md border border-outline bg-surface";

const technicians = [
  { photo: billyPhoto, name: "James (Billy)", role: "Diesel Truck Technician", years: 7 },
  { photo: krisePhoto, name: "Krise", role: "Computer Diagnostic Tech & Welding Tech", years: 10 },
  { photo: mannyPhoto, name: "Varinder (Manny)", role: "Specialization in Trailer Repair and Welding Tech", years: 12 },
];

function ProfileIllustration({ icon, className }: { icon: string; className: string }) {
  return (
    <div aria-hidden="true" className={`grid place-items-center border-b border-outline bg-surface-secondary text-primary ${className}`}>
      <span className="material-symbols-outlined !text-[48px] md:!text-[56px]">{icon}</span>
    </div>
  );
}

export default function OurTeamPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface font-body text-on-surface">
      <ServicesHeader current="team" />
      <main className="flex-1">
        <section className="relative isolate overflow-hidden border-b border-outline-dark bg-surface-dark text-on-surface-dark">
          <Image src={shopExterior} quality={90} alt="" fill sizes="100vw" className="-z-20 object-cover object-[center_71%]" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 -z-10 bg-surface-dark/80" />
          <div className={`${width} grid gap-3 py-10 md:py-12 lg:gap-4 lg:py-16`}>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-body-sm text-on-dark-muted">
              <Link href="/" className="hover:text-on-surface-dark">Home</Link>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">chevron_right</span>
              <span aria-current="page" className="text-on-surface-dark">Our Team</span>
            </nav>
            <h1 className="font-headline text-display-lg-mobile uppercase tracking-tight md:text-headline-lg lg:text-display-lg">Meet Our Team</h1>
            <p className="max-w-prose text-body-sm text-pretty text-on-dark-muted md:text-body-md lg:text-body-lg">
              Meet the dedicated professionals behind Holbrook Truck Repair Inc, working together to keep America&apos;s commercial trucks and trailers on the road.
            </p>
          </div>
        </section>

        <section aria-labelledby="leadership-heading" className={`border-b border-outline ${sectionSpacing}`}>
          <div className={`${width} grid gap-5 md:gap-6 lg:gap-8`}>
            <div className="grid gap-1 lg:gap-2">
              <p className={`hidden md:block ${label}`}>Leadership</p>
              <h2 id="leadership-heading" className={heading}>Our Leadership</h2>
            </div>
            <article className={`${card} w-full md:mx-auto md:max-w-md lg:max-w-lg`}>
              <ProfileIllustration icon="person" className="aspect-[4/3] lg:aspect-video" />
              <div className="p-4 md:p-5 md:text-center lg:p-6">
                <h3 className="font-headline text-headline-sm uppercase">Jay Bal</h3>
                <p className="mt-1 text-label-md text-primary">Shop Manager</p>
              </div>
            </article>
          </div>
        </section>

        <section aria-labelledby="shop-team-heading" className={`border-b border-outline bg-surface-secondary ${sectionSpacing}`}>
          <div className={`${width} grid gap-5 md:gap-6 lg:gap-8`}>
            <div className="grid gap-1 lg:gap-2">
              <p className={`hidden md:block ${label}`}>Shop <span className="hidden lg:inline">&amp; Bay </span>Specialists</p>
              <h2 id="shop-team-heading" className={heading}>Our Mechanics &amp; Technicians</h2>
            </div>
            <ul className="grid gap-4 md:grid-cols-4 md:gap-6 lg:grid-cols-3">
              {technicians.map(({ photo, name, role, years }) => (
                <li key={name} className={`${card} md:max-lg:col-span-2 md:max-lg:last:col-start-2`}>
                  <Image
                    src={photo}
                    alt={name}
                    quality={90}
                    sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1023px) 48vw, (max-width: 2259px) 32vw, 720px"
                    className="aspect-[4/3] w-full border-b border-outline object-cover"
                  />
                  <div className="grid gap-1 p-4 md:p-5">
                    <h3 className="text-title-md md:text-title-lg">{name}</h3>
                    <p className="text-label-md text-primary">{role}</p>
                    <p className="text-body-sm text-on-surface-muted">{years} years of experience</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="team-assistance-heading" className="border-b border-outline-dark bg-surface-dark py-10 text-on-surface-dark md:py-12 lg:py-16">
          <div className={`${width} flex flex-col gap-4 md:gap-5 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-8`}>
            <div className="grid max-w-2xl gap-2 lg:gap-3">
              <h2 id="team-assistance-heading" className={heading}>Need Assistance From Our Team?</h2>
              <p className="text-body-sm text-pretty text-on-dark-muted md:text-body-md">Contact Holbrook Truck Repair Inc for professional truck and trailer repair, maintenance, tire services, and emergency roadside assistance.</p>
            </div>
            <div className="grid gap-3 md:flex md:flex-wrap lg:gap-4">
              <a href="tel:+19289850287" className="inline-flex min-h-11 items-center justify-center gap-2 rounded bg-accent px-6 py-3.5 text-label-lg text-on-accent hover:bg-accent-hover">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span> Call Now
              </a>
              <Link href="/services" className="inline-flex min-h-11 items-center justify-center rounded border border-outline-dark bg-surface-dark-elevated px-6 py-3.5 text-label-lg text-on-surface-dark hover:border-on-surface-dark">
                Explore Our Services
              </Link>
            </div>
          </div>
        </section>
      </main>
      <ServicesFooter />
      <MobileActionBar />
    </div>
  );
}
