import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MobileActionBar } from "../../home/mobile-chrome";
import { shopDirections } from "../../home/shared";
import detailCopy from "../detail-copy.json";
import { ServicesFooter, ServicesHeader } from "../sections";
import { serviceLinks, type ServiceId } from "../service-links";
import { servicePhotos } from "../service-photos";
import services from "../services.json";

type DetailId = keyof typeof detailCopy;
type Variant = keyof (typeof detailCopy)[DetailId];
type PageProps = { params: Promise<{ slug: string }> };

const detailIds = Object.keys(detailCopy) as DetailId[];
const detailRoutes = detailIds.map((id) => ({
  id,
  slug: serviceLinks[id].split("/").at(-1)!,
  service: services.find((entry) => entry.id === id)!,
}));

export const dynamicParams = false;

export function generateStaticParams() {
  return detailRoutes.map(({ slug }) => ({ slug }));
}

async function getDetail(params: PageProps["params"]) {
  const { slug } = await params;
  const route = detailRoutes.find((entry) => entry.slug === slug);
  if (!route) notFound();
  return route;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id, service } = await getDetail(params);
  return {
    title: `${service.title} | Holbrook Truck Repair Inc.`,
    description: detailCopy[id].desktop.intro,
  };
}

const detailWidth = "desktop-container min-w-0 [--container-padding:1rem] md:[--container-padding:1.5rem] lg:[--container-padding:2rem]";
const phone = "tel:+19289850287";
const callButton = "inline-flex min-h-11 items-center justify-center gap-2 rounded bg-accent px-4 py-2.5 text-center text-label-md text-on-accent hover:bg-accent-hover";
const variants: Variant[] = ["mobile", "tablet", "desktop"];
const visibility = { mobile: "md:hidden", tablet: "hidden md:block lg:hidden", desktop: "hidden lg:block" };

function DetailText({ id, field }: { id: DetailId; field: "breadcrumb" | "badge" | "intro" | "overview" | "tasksHeading" }) {
  const copy = detailCopy[id];
  if (variants.every((variant) => copy[variant][field] === copy.desktop[field])) return copy.desktop[field];
  return variants.map((variant) => <span key={variant} className={visibility[variant]}>{copy[variant][field]}</span>);
}

function ShopHours() {
  return (
    <aside id="shop-hours" className="hidden min-w-0 scroll-mt-36 flex-col gap-5 self-start rounded-md border border-outline bg-surface-secondary p-5 md:flex lg:p-6">
      <h2 className="border-b border-outline pb-3 font-headline text-headline-sm uppercase">Walk-In Service &amp; Shop Hours</h2>
      <dl className="grid gap-3 text-body-sm text-on-surface-muted">
        <div>
          <dt className="text-label-md text-on-surface">Address</dt>
          <dd>1508 W Joy Nevin Ave, Holbrook, AZ 86025, United States</dd>
        </div>
        <div>
          <dt className="text-label-md text-on-surface">Highway Exit</dt>
          <dd className="font-mono text-primary">Interstate-40, Exit#285</dd>
        </div>
        <div>
          <dt className="text-label-md text-on-surface">Shop Hours &amp; Policy</dt>
          <dd>Monday–Sunday, 8:00 AM–8:00 PM<br />Walk-In • First Come, First Served (FCFS)</dd>
        </div>
        <div>
          <dt className="text-label-md text-on-surface">Emergency Roadside</dt>
          <dd>Advertised 24/7 by phone</dd>
        </div>
        <div>
          <dt className="text-label-md text-on-surface">Direct Phone</dt>
          <dd className="flex flex-col font-mono text-primary">
            <a href={phone}>+1 (928) 985-0287</a>
            <a href="tel:+19289850283">+1 (928) 985-0283</a>
          </dd>
        </div>
        <div>
          <dt className="text-label-md text-on-surface">Email</dt>
          <dd className="flex flex-col [overflow-wrap:anywhere]">
            <a href="mailto:service@holbrooktruckrepair.com">service@holbrooktruckrepair.com</a>
            <a href="mailto:petemander@holbrooktruckrepair.com">petemander@holbrooktruckrepair.com</a>
          </dd>
        </div>
      </dl>
      <div className="grid gap-2">
        <a href={phone} className={callButton}><span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span> Call +1 (928) 985-0287</a>
        <a href={shopDirections} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded bg-primary px-4 py-2.5 text-label-md text-on-primary hover:bg-steel-gray">
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">directions</span> Get Directions
        </a>
      </div>
    </aside>
  );
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { id, service } = await getDetail(params);
  return (
    <div id="top" className="flex min-h-screen flex-col bg-surface font-body text-on-surface">
      <ServicesHeader />
      <main className="flex-1">
        <section className="border-b border-outline-dark bg-surface-dark py-10 text-on-surface-dark md:py-12 lg:py-14">
          <div className={detailWidth}>
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-label-sm text-on-dark-muted md:mb-6 lg:text-label-md">
              <Link href="/" className="hover:text-on-surface-dark">Home</Link>
              <span aria-hidden="true">›</span>
              <Link href="/services" className="hover:text-on-surface-dark">Services</Link>
              <span aria-hidden="true">›</span>
              <span aria-current="page" className="text-on-surface-dark"><DetailText id={id} field="breadcrumb" /></span>
            </nav>
            <div className="grid min-w-0 gap-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center md:gap-x-6 lg:gap-x-12">
              <div className="grid gap-3 lg:gap-4">
                {detailCopy[id].desktop.badge && (
                  <span className="hidden w-fit rounded-sm bg-primary px-3 py-1 text-label-sm uppercase tracking-wider md:inline-block">
                    <DetailText id={id} field="badge" />
                  </span>
                )}
                <h1 className="font-headline text-display-lg-mobile uppercase tracking-tight md:text-headline-lg lg:text-display-lg">{service.title}</h1>
                <p className="max-w-prose text-body-md text-on-dark-muted md:text-body-sm lg:text-body-md"><DetailText id={id} field="intro" /></p>
              </div>
              <div className="relative h-48 overflow-hidden rounded-md border border-outline-dark md:col-start-2 md:row-span-2 md:row-start-1 md:h-56 lg:h-80">
                <Image src={servicePhotos[id]} alt={service.imageAlt} fill sizes="(max-width: 767px) calc(100vw - 2rem), (min-width: 2259px) 860px, 40vw" className="object-cover" loading="eager" fetchPriority="high" />
              </div>
              <div className="grid gap-2 md:flex md:flex-wrap md:gap-3">
                <a href={phone} className={callButton}><span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span> Call Now: (928) 985-0287</a>
                <Link href="/#mobile-location-contact" className="inline-flex min-h-11 items-center justify-center rounded bg-surface-dark-elevated px-4 py-2.5 text-label-md text-on-surface-dark hover:bg-primary md:hidden">Request Service</Link>
                <a href="#shop-hours" className="hidden min-h-11 items-center justify-center rounded bg-surface-dark-elevated px-4 py-2.5 text-label-md text-on-surface-dark hover:bg-primary md:inline-flex">Request Service</a>
              </div>
            </div>
          </div>
        </section>
        <section className="py-10 md:py-12 lg:py-section-lg">
          <div className={`${detailWidth} grid gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1fr)] lg:gap-10`}>
            <div className="grid min-w-0 gap-6 lg:gap-8">
              <div className="grid gap-2 lg:gap-3">
                <h2 className="font-headline text-headline-lg-mobile uppercase tracking-tight md:text-headline-md lg:text-headline-lg">Service Overview</h2>
                <p className="text-body-sm text-on-surface-muted lg:text-body-md"><DetailText id={id} field="overview" /></p>
              </div>
              <div className="grid gap-3 rounded-md border border-outline bg-surface-secondary p-5 lg:p-6">
                <h3 className="font-headline text-headline-sm uppercase"><DetailText id={id} field="tasksHeading" /></h3>
                {variants.map((variant) => (
                  <ul key={variant} className={visibility[variant]}>
                    {detailCopy[id][variant].tasks.map((task) => (
                      <li key={task} className="mb-2 flex items-start gap-2 text-body-sm text-on-surface-muted last:mb-0 lg:inline-flex lg:w-1/2 lg:pr-3">
                        <span className="material-symbols-outlined shrink-0 text-title-md text-primary" aria-hidden="true">check_circle</span>
                        {task}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
              <div className="grid gap-3">
                <h3 className="font-headline text-headline-sm uppercase">Other Core Services<span className="hidden md:inline"> Available</span></h3>
                <ul className="grid gap-2 md:grid-cols-2 lg:gap-3">
                  {services.filter((entry) => entry.id !== id).map((entry) => (
                    <li key={entry.id}>
                      <Link href={serviceLinks[entry.id as ServiceId]} className="flex min-h-12 items-center justify-between gap-2 rounded-md border border-outline px-3 py-2 text-label-md hover:border-primary hover:text-primary lg:px-4 lg:text-label-lg">
                        {entry.title}<span aria-hidden="true" className="shrink-0 text-primary">›</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <ShopHours />
          </div>
        </section>
        <section className="hidden border-t border-outline-dark bg-surface-dark py-10 text-on-surface-dark md:block lg:py-14">
          <div className={`${detailWidth} flex flex-wrap items-center justify-between gap-4`}>
            <div className="grid gap-1">
              <h2 className="font-headline text-headline-md uppercase tracking-tight lg:text-headline-lg">Need Roadside Help Near Interstate-40, Exit#285?</h2>
              <p className="text-body-sm text-on-dark-muted">Call our 24/7 emergency dispatch line directly for roadside availability.</p>
            </div>
            <a href={phone} className={callButton}><span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span> Call +1 (928) 985-0287</a>
          </div>
        </section>
      </main>
      <ServicesFooter />
      <MobileActionBar />
    </div>
  );
}
