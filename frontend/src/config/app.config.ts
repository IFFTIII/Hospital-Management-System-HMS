export const appConfig = {
  name: "Hospital Management System",
  shortName: "HMS",
  description: "Hospital operations and administration workspace",
  defaultLocale: "en",
  timeZone: "Asia/Karachi",
} as const;

export type AppConfig = typeof appConfig;
