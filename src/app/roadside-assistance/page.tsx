import type { Metadata } from "next";
import { getImageProps } from "next/image";
import Link from "next/link";
import roadsideMobile from "../../../public/client-photos/roadside-mobile.webp";
import { MobileActionBar } from "../home/mobile-chrome";
import { ShopMap } from "../home/shared";
import copy from "../services/roadside-copy.json";
import { ServicesFooter, ServicesHeader } from "../services/sections";
import { servicePhotos } from "../services/service-photos";

export const metadata: Metadata = {
  title: "24/7 Truck Roadside Assistance | Holbrook Truck Repair Inc.",
  description: copy.desktop.intro,
};

const width = "desktop-container [--container-padding:1rem] md:[--container-padding:1.5rem] lg:[--container-padding:2rem]";
const phone = "tel:+19289850287";
const title = "24/7 Truck Roadside Assistance Near I-40";
const heading = "font-headline text-headline-md uppercase tracking-tight lg:text-headline-lg";
const sectionPadding = "py-10 md:py-12 lg:py-section-lg";
const capabilitiesIcons = ["tire_repair", "battery_charging_full", "build"];
const readyIcons = ["compare_arrows", "signpost", "local_shipping", "report_problem"];
const heroImageOptions = {
  alt: "",
  sizes: "100vw",
  quality: 90,
  loading: "eager",
  fetchPriority: "high",
} as const;
const { props: { srcSet: roadsideDesktop } } = getImageProps({
  ...heroImageOptions,
  src: servicePhotos["service-roadside"],
});
const { props: roadsidePortrait } = getImageProps({
  ...heroImageOptions,
  src: roadsideMobile,
  className: "absolute inset-0 h-full w-full object-cover object-[center_68%] md:object-[center_80%]",
});

function RoadsideContent({ variant }: { variant: keyof typeof copy }) {
  const details = copy[variant];
  const isMobile = variant === "mobile";
  const visibility = { mobile: "md:hidden", tablet: "hidden md:block lg:hidden", desktop: "hidden lg:block" }[variant];

  return (
    <div className={visibility}>
      <section className={`border-b border-outline ${sectionPadding}`}>
        <div className={`${width} grid gap-5 lg:gap-7`}>
          <h2 className={heading}>{details.capabilitiesHeading}</h2>
          <div className="grid gap-3 md:grid-cols-3 lg:gap-6">
            {details.capabilities.map((item, i) => (
              <article key={item.title} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-2 rounded-md border border-outline bg-surface-secondary p-4 md:grid-cols-1 lg:p-6">
                <span className="material-symbols-outlined row-span-2 text-headline-sm text-primary md:row-span-1" aria-hidden="true">{capabilitiesIcons[i]}</span>
                <h3 className="font-headline text-headline-sm uppercase">{item.title}</h3>
                <p className="text-body-sm text-on-surface-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className={`border-b border-outline bg-surface-secondary ${sectionPadding}`}>
        <div className={`${width} grid gap-5 lg:gap-7`}>
          <h2 className={heading}>{details.stepsHeading}</h2>
          <ol className="grid gap-3 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {details.steps.map((item, i) => (
              <li key={item.title} className="flex items-start gap-3 rounded-md border border-outline bg-surface p-4 md:flex-col lg:p-6">
                <span className="font-mono text-title-md text-primary" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div className="grid gap-1">
                  <strong className="text-label-lg">{item.title}</strong>
                  {item.description && <p className="text-body-sm text-on-surface-muted">{item.description}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className={sectionPadding}>
        <div className={`${width} grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10`}>
          <div className="grid content-start gap-4">
            <h2 className={heading}>{details.readyHeading}</h2>
            <ul className="grid gap-3">
              {details.ready.map((item, i) => {
                const separator = item.indexOf(":");
                return (
                  <li key={item} className="flex items-start gap-3 rounded-md border border-outline bg-surface-secondary p-3 lg:p-4">
                    <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">{readyIcons[i]}</span>
                    <div className="text-body-sm text-on-surface-muted">
                      <strong className="text-on-surface">{item.slice(0, separator)}:</strong>{item.slice(separator + 1)}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          {!isMobile && (
            <figure className="grid min-w-0 grid-rows-[minmax(280px,1fr)_auto] gap-2">
              <ShopMap className="h-full min-h-[280px]" />
              <figcaption className="text-body-sm text-on-surface-muted">Holbrook shop near Interstate-40, Exit#285. Call dispatch to confirm roadside availability for your location.</figcaption>
            </figure>
          )}
        </div>
      </section>
    </div>
  );
}

export default function RoadsideAssistancePage() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-surface font-body text-on-surface">
      <ServicesHeader current="roadside" />
      <main className="flex-1">
        <section className="relative isolate overflow-hidden border-b border-outline-dark bg-surface-dark text-on-surface-dark">
          <picture className="absolute inset-0 -z-20">
            <source media="(min-width: 768px)" srcSet={roadsideDesktop} sizes="100vw" />
            <img {...roadsidePortrait} alt="" />
          </picture>
          <div className="absolute inset-0 -z-10 bg-surface-dark/85 md:bg-linear-to-r md:from-surface-dark md:via-surface-dark/90 md:to-surface-dark/45" />
          <div className={`${width} grid gap-4 py-10 md:gap-5 md:py-14 lg:py-20`}>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-label-sm text-on-dark-muted lg:text-label-md">
              <Link href="/" className="hover:text-on-surface-dark">Home</Link>
              <span aria-hidden="true">›</span>
              <span aria-current="page" className="text-on-surface-dark">Roadside Assistance</span>
            </nav>
            <span className="w-fit rounded-sm bg-accent px-2.5 py-1 text-label-sm uppercase text-on-accent md:px-3 md:text-label-md">Advertised 24/7<span className="hidden md:inline"> Emergency</span> Dispatch</span>
            <h1 className="max-w-3xl font-headline text-headline-lg-mobile uppercase tracking-tight md:text-display-lg-mobile lg:text-display-lg">{title}</h1>
            <p className="max-w-2xl text-body-sm text-on-dark-muted lg:text-body-md">
              <span className="md:hidden">{copy.mobile.intro}</span>
              <span className="hidden md:inline lg:hidden">{copy.tablet.intro}</span>
              <span className="hidden lg:inline">{copy.desktop.intro}</span>
            </p>
            <div className="grid gap-2 md:flex md:flex-wrap md:gap-3">
              <a href={phone} className="inline-flex min-h-11 items-center justify-center gap-2 rounded bg-accent px-5 py-3 text-center text-label-lg text-on-accent hover:bg-accent-hover">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span> Call for Assistance
              </a>
              <a href="sms:+19289850287" className="inline-flex min-h-11 items-center justify-center gap-2 rounded border border-outline-dark bg-surface-dark px-5 py-3 text-center text-label-md hover:bg-primary">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">sms</span> Text Us (Subject to Confirmation)
              </a>
            </div>
            <p className="hidden text-body-sm text-on-dark-muted md:block">{copy.desktop.note}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-mono-md">
              <a href={phone}>+1 (928) 985-0287</a>
              <a href="tel:+19289850283">+1 (928) 985-0283</a>
            </div>
          </div>
        </section>
        <RoadsideContent variant="mobile" />
        <RoadsideContent variant="tablet" />
        <RoadsideContent variant="desktop" />
      </main>
      <ServicesFooter />
      <MobileActionBar />
    </div>
  );
}
