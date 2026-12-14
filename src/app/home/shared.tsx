import Image from "next/image";
import batteries from "../../../public/home/batteries.webp";
import hero from "../../../public/home/hero.webp";
import logo from "../../../public/home/logo.png";
import maintenance from "../../../public/home/maintenance.webp";
import roadside from "../../../public/home/roadside.webp";
import tires from "../../../public/home/tires.webp";
import truckRepair from "../../../public/home/truck-repair.webp";
import workshop from "../../../public/home/workshop.webp";
import yard from "../../../public/home/yard.webp";
import { ShopLocationMap } from "./shop-map";

const shopAddress = "1508 W Joy Nevin Ave, Holbrook, AZ 86025";
const encodedAddress = encodeURIComponent(shopAddress);
export const shopDirections = `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}`;

const photos = {
  "/home/batteries.webp": batteries,
  "/home/hero.webp": hero,
  "/home/maintenance.webp": maintenance,
  "/home/roadside.webp": roadside,
  "/home/tires.webp": tires,
  "/home/truck-repair.webp": truckRepair,
  "/home/workshop.webp": workshop,
  "/home/yard.webp": yard,
};

type HomeImageProps = {
  src: keyof typeof photos | "/home/logo.png";
  alt: string;
  className: string;
};

export function HomeImage({ src, alt, className }: HomeImageProps) {
  if (src === "/home/logo.png") {
    return <Image src={logo} alt={alt} className={className} />;
  }

  const isHero = src === "/home/hero.webp";
  return (
    <Image
      src={photos[src]}
      alt={alt}
      className={className}
      sizes={isHero ? "100vw" : "(max-width: 1023px) 100vw, (min-width: 2259px) 900px, 50vw"}
      loading={isHero ? "eager" : "lazy"}
      fetchPriority={isHero ? "high" : undefined}
    />
  );
}

export function ShopMap({ className }: { className: string }) {
  return <ShopLocationMap className={`relative isolate overflow-hidden rounded-md border border-outline bg-surface-secondary ${className}`} directions={shopDirections} />;
}
