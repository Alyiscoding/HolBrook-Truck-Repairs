import Image from "next/image";
import Link from "next/link";
import { serviceLinks, type ServiceId } from "./service-links";
import { servicePhotoPosition, servicePhotos } from "./service-photos";
import services from "./services.json";

const layouts = {
  desktop: {
    container: "hidden gap-6 p-8 lg:flex",
    intro: "gap-4",
    badge: "px-3 py-1 text-label-md tracking-wider",
    availability: "text-mono-md",
    description: "text-body-md text-pretty",
    tasks: "grid grid-cols-2 gap-2.5 pt-4",
    actions: "flex flex-wrap gap-4 border-t border-outline",
    button: "px-6 py-3 text-label-lg",
  },
  tablet: {
    container: "hidden gap-4 p-6 md:flex lg:hidden",
    intro: "gap-3",
    badge: "px-2.5 py-0.5 text-label-sm",
    availability: "text-body-sm",
    description: "text-body-sm",
    tasks: "flex flex-col gap-1.5 pt-3",
    actions: "flex flex-wrap gap-3 border-t border-outline",
    button: "px-4 py-2 text-label-md",
  },
  mobile: {
    container: "flex gap-4 p-5 md:hidden",
    intro: "gap-4",
    badge: "px-2.5 py-1 text-label-sm",
    availability: "text-label-sm",
    description: "text-body-sm",
    tasks: "flex flex-col gap-2 pt-3",
    actions: "grid grid-cols-2 gap-3",
    button: "px-1.5 py-2.5 text-label-md",
  },
};

type Service = (typeof services)[number];
type Variant = keyof typeof layouts;

function ServiceDetails({ service, variant }: { service: Service; variant: Variant }) {
  const layout = layouts[variant];
  const details = service[variant];
  const titleSize = variant === "desktop" ? "text-headline-md" : variant === "tablet" ? "text-headline-sm" : "text-headline-lg-mobile";
  const detailHref = serviceLinks[service.id as ServiceId];
  const actionHref = details.actionHref === "#contact"
    ? "/contact#service-inquiry"
    : detailHref;

  return (
    <div className={`min-w-0 flex-col justify-between ${layout.container}`}>
      <div className={`flex flex-col ${layout.intro}`}>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          <span className={`rounded-sm bg-accent-tint uppercase text-on-accent-tint ${layout.badge}`}>{service.badge}</span>
          <span className={`font-mono text-on-surface-muted ${layout.availability}`}>{details.availability}</span>
        </div>
        <h2 className={`font-headline uppercase tracking-tight text-on-surface ${titleSize}`}><Link href={detailHref} className="hover:text-primary">{service.title}</Link></h2>
        <p className={`text-on-surface-muted ${layout.description}`}>{details.description}</p>
        <div className="border-t border-outline">
          {variant === "desktop" && (
            <h3 className="pt-4 text-label-md uppercase tracking-wider text-on-surface">{service.taskHeading}</h3>
          )}
          <ul className={`text-body-sm text-on-surface-muted ${layout.tasks}`}>
            {details.tasks.map((task) => (
              <li key={task} className="flex items-center gap-2">
                <span className="material-symbols-outlined shrink-0 text-title-md text-primary" aria-hidden="true">check_circle</span>
                {task}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={`min-w-0 items-center pt-2 ${layout.actions}`}>
        <a href={service.phone} className={`inline-flex items-center justify-center gap-1.5 rounded bg-accent text-center text-on-accent hover:bg-accent-hover ${layout.button}`}>
          <span className="material-symbols-outlined shrink-0 text-title-md" aria-hidden="true">call</span>
          {details.callLabel}
        </a>
        <Link href={actionHref} className={`inline-flex items-center justify-center rounded bg-primary text-center text-on-primary hover:bg-steel-gray ${layout.button}`}>
          {details.action}
        </Link>
        {actionHref !== detailHref && (
          <Link href={detailHref} className={`inline-flex items-center justify-center gap-1 rounded border border-primary text-center text-primary hover:bg-surface-secondary max-md:col-span-2 ${layout.button}`}>
            View Details <span aria-hidden="true">›</span>
          </Link>
        )}
      </div>
    </div>
  );
}

export function ServicesCards() {
  return (
    <section aria-label="Core truck repair services" className="bg-surface py-10 md:py-12 lg:py-section-lg">
      <div className="desktop-container flex flex-col gap-8 [--container-padding:1rem] md:[--container-padding:1.5rem] lg:gap-12 lg:[--container-padding:2rem]">
        {services.map((service, index) => (
          <article
            id={service.id}
            key={service.id}
            className="grid scroll-mt-32 overflow-hidden rounded-md border border-outline md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:scroll-mt-36 lg:even:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
          >
            <div className={`relative min-h-48 border-b border-outline bg-surface-secondary md:min-h-[260px] md:border-b-0 lg:min-h-[340px] ${index % 2 ? "lg:order-last" : ""}`}>
              <Image
                src={servicePhotos[service.id as ServiceId]}
                alt={service.imageAlt}
                fill
                quality={90}
                sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1535px) 42vw, (max-width: 2258px) 36vw, 800px"
                className={`object-cover ${servicePhotoPosition[service.id as ServiceId] ?? ""}`}
              />
            </div>
            <ServiceDetails service={service} variant="desktop" />
            <ServiceDetails service={service} variant="tablet" />
            <ServiceDetails service={service} variant="mobile" />
          </article>
        ))}
        <aside className="hidden justify-between rounded-md border border-outline bg-surface-secondary p-5 md:flex md:items-center md:gap-4 lg:items-start lg:gap-6 lg:p-6">
          <div className="flex items-start gap-3 lg:gap-4">
            <span className="material-symbols-outlined shrink-0 text-headline-sm text-primary" aria-hidden="true">info</span>
            <div className="flex flex-col gap-1">
              <h3 className="text-title-md text-on-surface">Additional Specialized Services (Pending Client Confirmation)</h3>
              <p className="text-body-sm text-on-surface-muted lg:hidden">
                Secondary service categories—such as engine diagnostics, DEF and DPF diagnostics and repairs (DEF/DPF cleaning is not offered), transmission repairs, HVAC, and suspension work—will be listed here after client confirmation.
              </p>
              <p className="hidden max-w-prose text-body-sm text-on-surface-muted lg:block">
                Secondary service categories—such as engine diagnostics, DEF and DPF diagnostics and repairs (DEF/DPF cleaning is not offered), transmission repairs, HVAC, and suspension work—will be listed here only after client confirmation of shop capabilities. Call our shop directly to ask about specific repair needs.
              </p>
            </div>
          </div>
          <a href="tel:+19289850287" className="inline-flex shrink-0 items-center gap-2 rounded border border-primary bg-surface px-4 py-2 text-label-md text-on-surface transition-colors hover:bg-primary hover:text-on-primary lg:px-5 lg:py-2.5 lg:text-label-lg">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
            Call to Confirm
          </a>
        </aside>
      </div>
    </section>
  );
}
