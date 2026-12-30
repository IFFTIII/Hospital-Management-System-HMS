
import type { DashboardIconName } from "@/features/dashboard/components/DashboardIcon";

export interface LandingFeature {
  id: string;
  title: string;
  description: string;
  icon: DashboardIconName;
}

export interface LandingDepartment {
  id: string;
  name: string;
  description: string;
  icon: DashboardIconName;
}

export interface LandingBenefit {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const landingNavigation = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Departments", href: "#departments" },
  { label: "About", href: "#about" },
];

export const landingFeatures: LandingFeature[] = [
  {
    id: "patient-management",
    title: "Patient Management",
    description:
      "Organize patient registration, records and essential information through a centralized workspace.",
    icon: "users",
  },
  {
    id: "appointments",
    title: "Appointments",
    description:
      "Support appointment scheduling and organized patient appointment workflows.",
    icon: "calendar",
  },
  {
    id: "departments",
    title: "Department Management",
    description:
      "Connect hospital departments and provide teams with a structured operational workspace.",
    icon: "hospital",
  },
  {
    id: "clinical",
    title: "Clinical Workflows",
    description:
      "Support coordinated clinical operations across consultation, nursing and diagnostic services.",
    icon: "activity",
  },
  {
    id: "administration",
    title: "Administration",
    description:
      "Manage hospital operations, staff access and administrative responsibilities.",
    icon: "clipboard",
  },
  {
    id: "security",
    title: "Security & Access",
    description:
      "Support authenticated access and permission-aware hospital workflows.",
    icon: "shield",
  },
];

export const landingDepartments: LandingDepartment[] = [
  {
    id: "opd",
    name: "Outpatient Department",
    description: "Consultation and outpatient workflows.",
    icon: "users",
  },
  {
    id: "emergency",
    name: "Emergency",
    description: "Emergency care operations.",
    icon: "activity",
  },
  {
    id: "laboratory",
    name: "Laboratory",
    description: "Laboratory and diagnostic workflows.",
    icon: "clipboard",
  },
  {
    id: "radiology",
    name: "Radiology",
    description: "Imaging and radiology services.",
    icon: "activity",
  },
  {
    id: "pharmacy",
    name: "Pharmacy",
    description: "Medication and pharmacy operations.",
    icon: "shield",
  },
  {
    id: "nursing",
    name: "Nursing",
    description: "Nursing and patient-care coordination.",
    icon: "hospital",
  },
  {
    id: "inpatient",
    name: "Inpatient Services",
    description: "Admission and inpatient workflows.",
    icon: "clipboard",
  },
  {
    id: "billing",
    name: "Billing & Accounts",
    description: "Financial and billing operations.",
    icon: "dashboard",
  },
];

export const landingBenefits: LandingBenefit[] = [
  {
    id: "centralized",
    number: "01",
    title: "Centralized operations",
    description:
      "Bring essential hospital workflows together in one organized digital workspace.",
  },
  {
    id: "connected",
    number: "02",
    title: "Connected departments",
    description:
      "Create a coordinated working environment for administrative and clinical teams.",
  },
  {
    id: "access",
    number: "03",
    title: "Structured access",
    description:
      "Support role-aware access and account management for different hospital responsibilities.",
  },
];
