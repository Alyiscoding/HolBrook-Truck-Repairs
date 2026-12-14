import batteriesPhoto from "../../../public/services/light-mechanical-batteries.webp";
import maintenancePhoto from "../../../public/services/oil-preventive-maintenance.webp";
import roadsidePhoto from "../../../public/services/roadside-assistance.webp";
import tiresPhoto from "../../../public/services/new-used-tires.webp";
import truckPhoto from "../../../public/services/truck-trailer-repair.webp";
import type { ServiceId } from "./service-links";

export const servicePhotos = {
  "service-major-repair": truckPhoto,
  "service-light-mech": batteriesPhoto,
  "service-roadside": roadsidePhoto,
  "service-oil-pm": maintenancePhoto,
  "service-tires": tiresPhoto,
} satisfies Record<ServiceId, typeof truckPhoto>;
