// Auto-generated configuration for TLS Contact Algeria AutoBot

export const config = {
  botName: "TLS Contact Algeria",
  country: "Algeria",
  provider: "TLS Contact",
  destination: "France",
  loginUrl: "https://visas-fr.tlscontact.com/en-us/login",
  centers: [
  "Algiers"
],
  visaCategories: [
  "Tourism",
  "Business",
  "Family Reunification",
  "Student",
  "Work",
  "Medical"
],
  defaultPolling: {
    minIntervalSeconds: 30,
    maxIntervalSeconds: 60,
  },
  alerts: {
    telegram: {
      supportUser: "iqrouter",
    },
    whatsapp: {
      supportNumber: "+201200655872",
    },
  },
} as const;

export type RouteConfig = typeof config;
