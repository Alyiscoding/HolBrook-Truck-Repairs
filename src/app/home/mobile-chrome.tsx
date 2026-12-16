import { shopDirections } from "./shared";
import { WhatsAppLink } from "../social-links";

export function MobileDispatchStrip() {
  return (
    <div className="bg-surface-dark text-on-surface-dark border-b border-outline-dark text-center">
      <div className="flex items-center justify-center gap-1.5 bg-accent text-on-accent px-2 py-1.5 text-label-sm tracking-normal whitespace-nowrap">
        <span className="size-1.5 shrink-0 rounded-full bg-on-accent" aria-hidden="true"></span>
        <span>24/7 Roadside • Interstate-40, Exit#285</span>
      </div>
      <a
        href="tel:+19289850287"
        className="flex min-h-8 items-center justify-center px-3 font-mono text-label-sm tabular-nums whitespace-nowrap hover:text-on-dark-muted"
      >
        +1 (928) 985-0287
      </a>
    </div>
  );
}

export function MobileActionBar() {
  return (
    <div className="sticky bottom-0 z-50 grid shrink-0 grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_2.75rem] gap-2 border-t border-outline-dark bg-surface-dark px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:gap-3 md:hidden">
      <a href="tel:+19289850287" className="inline-flex items-center justify-center gap-2 bg-accent text-on-accent py-3 rounded font-body text-label-lg">
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
        <span>Call Now</span>
      </a>
      <a href={shopDirections} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-surface-dark-elevated text-on-surface-dark border border-outline-dark py-3 rounded font-body text-label-lg">
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">directions</span>
        <span>Get Directions</span>
      </a>
      <WhatsAppLink className="inline-flex min-h-11 rounded" />
    </div>
  );
}
