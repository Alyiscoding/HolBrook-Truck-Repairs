import type { Metadata } from "next";
import { MobileActionBar } from "../home/mobile-chrome";
import { ServicesCards } from "./service-cards";
import {
  ServicesDispatch,
  ServicesFaq,
  ServicesFooter,
  ServicesHeader,
  ServicesHero,
  ServicesJumpLinks,
  ServicesPayment,
} from "./sections";

export const metadata: Metadata = {
  title: "Commercial Truck & Trailer Services | Holbrook Truck Repair Inc.",
  description: "Explore truck and trailer repair, battery service, emergency roadside assistance, preventative maintenance, and commercial tires near Interstate 40 in Holbrook, Arizona.",
};

export default function ServicesPage() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-surface font-body text-on-surface">
      <ServicesHeader />
      <main className="flex-1">
        <ServicesHero />
        <ServicesJumpLinks />
        <ServicesCards />
        <ServicesDispatch />
        <ServicesPayment />
        <ServicesFaq />
      </main>
      <ServicesFooter />
      <MobileActionBar />
    </div>
  );
}
