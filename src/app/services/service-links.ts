export const serviceLinks = {
  "service-major-repair": "/services/truck-trailer-repair",
  "service-light-mech": "/services/light-mechanical-batteries",
  "service-roadside": "/roadside-assistance",
  "service-oil-pm": "/services/oil-preventive-maintenance",
  "service-tires": "/services/new-used-tires",
} as const;

export type ServiceId = keyof typeof serviceLinks;
