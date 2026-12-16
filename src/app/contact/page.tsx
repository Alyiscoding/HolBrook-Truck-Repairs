import type { Metadata } from "next";
import Link from "next/link";
import { MobileActionBar } from "../home/mobile-chrome";
import { ShopMap, shopDirections } from "../home/shared";
import { ServicesFooter, ServicesHeader, ServicesPayment } from "../services/sections";
import services from "../services/services.json";
import { shopEmail } from "./inquiry-details";
import { InquiryForm } from "./inquiry-form";

export const metadata: Metadata = {
  title: "Contact Holbrook Truck Repair Inc. | Holbrook, AZ",
  description: "Call the shop, find directions, or get in touch about commercial truck and trailer repair near Interstate 40, Exit 285.",
};

const width = "desktop-container [--container-padding:1rem] md:[--container-padding:1.5rem] lg:[--container-padding:2rem]";
const heading = "font-headline text-headline-lg-mobile uppercase tracking-tight md:text-headline-md lg:text-headline-lg";
const panel = "min-w-0 rounded-md border border-outline bg-surface";
const shopPhone = "+1 (928) 985-0287";
const dispatch = "tel:+19289850287";
const shopAddress = "1508 W Joy Nevin Ave, Holbrook, AZ 86025, United States";
const directionsButton = "inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded bg-primary px-4 py-2 text-label-md text-on-primary hover:bg-steel-gray";

function ChannelTitle({ icon, title }: { icon: string; title: string }) {
  return (
    <h2 className="flex items-center gap-2 font-headline text-headline-sm uppercase">
      <span className="material-symbols-outlined shrink-0 text-title-lg text-primary" aria-hidden="true">{icon}</span>
      {title}
    </h2>
  );
}

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface font-body text-on-surface">
      <ServicesHeader current="contact" />
      <main className="flex-1">
        <section className="border-b border-outline-dark bg-surface-dark py-10 text-on-surface-dark lg:py-12">
          <div className={`${width} grid gap-3`}>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-body-sm text-on-dark-muted">
              <Link href="/" className="hover:text-on-surface-dark">Home</Link>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">chevron_right</span>
              <span aria-current="page" className="text-on-surface-dark">Contact</span>
            </nav>
            <h1 className="font-headline text-display-lg-mobile uppercase tracking-tight md:text-headline-lg lg:text-display-lg">
              Contact Holbrook Truck Repair<span className="hidden md:inline"> Inc</span>
            </h1>
            <p className="max-w-prose text-body-sm text-on-dark-muted md:text-body-md lg:text-body-lg">Call our shop directly for immediate service or use the form below for non-emergency service inquiries.</p>
          </div>
        </section>

        <section aria-label="Ways to reach our shop" className="border-b border-outline bg-surface-secondary py-6 md:py-8 lg:py-10">
          <div className={`${width} grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-4 lg:gap-6`}>
            <div className={`grid content-start gap-2 p-4 lg:p-5 ${panel}`}>
              <ChannelTitle icon="call" title="Call the Shop" />
              <p className="text-body-sm text-on-surface-muted">Mon–Sun, 8:00 AM–8:00 PM</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-label-md text-primary lg:flex-col">
                <a href={dispatch} className="hover:underline">{shopPhone}</a>
                <a href="tel:+19289850283" className="hover:underline">+1 (928) 985-0283</a>
              </div>
            </div>
            <div className={`grid content-start gap-2 p-4 lg:p-5 ${panel}`}>
              <ChannelTitle icon="emergency" title="Emergency Assistance" />
              <p className="text-body-sm text-on-surface-muted">Roadside assistance is available 24/7. Call for dispatch.</p>
              <a href={dispatch} className="inline-flex min-h-10 w-fit items-center justify-center rounded bg-accent px-3 py-2 text-label-md text-on-accent hover:bg-accent-hover">Call Dispatch</a>
            </div>
            <div className={`grid content-start gap-2 p-4 lg:p-5 ${panel}`}>
              <ChannelTitle icon="mail" title="Email Us" />
              <p className="text-body-sm text-on-surface-muted">For non-urgent fleet and shop inquiries</p>
              <div className="grid gap-1 text-body-sm text-primary [overflow-wrap:anywhere]">
                <a href={`mailto:${shopEmail}`} className="hover:underline">{shopEmail}</a>
                <a href="mailto:petemander@holbrooktruckrepair.com" className="hover:underline">petemander@holbrooktruckrepair.com</a>
              </div>
            </div>
            <div className={`grid content-start gap-2 p-4 lg:p-5 ${panel}`}>
              <ChannelTitle icon="location_on" title="Visit Our Facility" />
              <address className="text-body-sm text-on-surface-muted not-italic">{shopAddress}</address>
              <span className="font-mono text-label-md text-primary">Interstate-40, Exit#285</span>
            </div>
          </div>
        </section>

        <section id="service-inquiry" className="py-10 md:py-12 lg:py-section-lg">
          <div className={`${width} grid min-w-0 gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-stretch lg:gap-10`}>
            <div className="grid min-w-0 gap-5 md:rounded-md md:border md:border-outline md:p-6 lg:gap-6 lg:p-8">
              <div className="grid gap-2">
                <h2 id="service-inquiry-heading" className={heading}>Service Inquiry Form</h2>
                <p className="text-body-sm text-on-surface-muted">We aim to respond within one working hour to general inquiries. This is an inquiry response target.</p>
              </div>
              <p className="rounded-sm bg-accent-tint px-3.5 py-3 text-body-sm text-on-accent-tint">
                For roadside emergencies, call <a href={dispatch} className="font-semibold underline">{shopPhone}</a> for dispatch availability.
              </p>
              <InquiryForm serviceOptions={services.map(({ title }) => title)} />
            </div>

            <aside aria-label="Shop location and hours" className="grid min-w-0 gap-6 md:grid-cols-2 lg:grid-cols-1 lg:grid-rows-[auto_minmax(18rem,1fr)]">
              <div className={`grid content-start gap-4 p-5 lg:p-6 ${panel}`}>
                <h2 className="font-headline text-headline-sm uppercase">Shop Address &amp; Hours</h2>
                <address className="text-body-sm not-italic">
                  {shopAddress}<br /><span className="font-mono text-primary">Interstate-40, Exit#285</span>
                </address>
                <dl className="grid gap-3 text-body-sm">
                  <div><dt className="font-semibold">Regular Shop Hours</dt><dd>Monday–Sunday, 8:00 AM–8:00 PM</dd></div>
                  <div><dt className="font-semibold">Shop Policy</dt><dd>Walk-In Only • First Come, First Served (FCFS)</dd></div>
                  <div><dt className="font-semibold">Emergency Roadside</dt><dd>Available 24/7</dd></div>
                </dl>
                <a href={shopDirections} target="_blank" rel="noopener noreferrer" className={directionsButton}>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">directions</span> Get Directions
                </a>
              </div>
              <ShopMap className="h-72 min-h-72 md:h-auto" />
            </aside>
          </div>
        </section>
        <ServicesPayment />
      </main>
      <ServicesFooter />
      <MobileActionBar />
    </div>
  );
}
