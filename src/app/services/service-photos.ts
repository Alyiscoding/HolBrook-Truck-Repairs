import batteriesPhoto from "../../../public/services/light-mechanical-batteries.webp";
import maintenancePhoto from "../../../public/services/oil-preventive-maintenance.webp";
import roadsidePhoto from "../../../public/client-photos/roadside-service.webp";
import tiresPhoto from "../../../public/services/new-used-tires.webp";
import truckPhoto from "../../../public/client-photos/truck-trailer.webp";
import type { ServiceId } from "./service-links";

export const servicePhotos = {
  "service-major-repair": truckPhoto,
  "service-light-mech": batteriesPhoto,
  "service-roadside": roadsidePhoto,
  "service-oil-pm": maintenancePhoto,
  "service-tires": tiresPhoto,
} satisfies Record<ServiceId, typeof truckPhoto>;

export const servicePhotoPosition: Partial<Record<ServiceId, string>> = {
  "service-major-repair": "object-[85%_center]",
  "service-roadside": "object-[65%_80%]",
};
