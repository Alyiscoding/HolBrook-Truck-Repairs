import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { WhatsAppLink } from "./social-links";

export const metadata: Metadata = {
  title: "Holbrook Truck Repair Inc. | Heavy-Duty Truck & Trailer Repair",
  description: "Heavy-duty truck and trailer repair, tires, preventative maintenance, and 24/7 roadside assistance near Interstate 40 in Holbrook, Arizona.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- Loaded from the App Router root layout for every route. */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Inter:wght@400;500;600;700&family=Spline+Sans+Mono:wght@500&display=swap"
          precedence="fonts"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font, @next/next/google-font-display -- The root layout loads icons globally. Blocking icon ligatures avoids flashing their names. */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          precedence="fonts"
        />
        {children}
        <WhatsAppLink className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[calc(6rem+env(safe-area-inset-bottom))] z-30 inline-flex size-[3.125rem] rounded-full focus-visible:ring-2 focus-visible:ring-surface md:bottom-[max(1rem,env(safe-area-inset-bottom))] lg:right-6 lg:bottom-6" />
      </body>
    </html>
  );
}
