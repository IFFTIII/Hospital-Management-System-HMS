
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

export interface LandingScrollScene {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  icon: DashboardIconName;
  secondaryIcons: [
    DashboardIconName,
    DashboardIconName,
    DashboardIconName,
  ];
  points: string[];
  visualTitle: string;
  visualDescription: string;
}

export const landingNavigation = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Departments", href: "#departments" },
  { label: "About", href: "#about" },
];

export const landingScrollScenes: LandingScrollScene[] = [
  {
    id: "patient-management",
    number: "01",
    eyebrow: "Patient management",
    title: "Better patient care",
    highlight: "starts with organization.",
    description:
      "Bring patient registration, patient information and essential administrative workflows into a structured hospital environment designed to support coordinated care.",
    icon: "users",
    secondaryIcons: ["user", "clipboard", "hospital"],
    points: [
      "Organized patient registration",
      "Centralized patient information",
      "Structured patient services",
      "Connected hospital workspace",
    ],
    visualTitle: "Patient Services",
    visualDescription:
      "A connected starting point for patient-related hospital workflows.",
  },
  {
    id: "appointments",
    number: "02",
    eyebrow: "Appointments and reception",
    title: "Connect reception",
    highlight: "with scheduling.",
    description:
      "Create a more coordinated front-desk experience through organized appointment scheduling, reception workflows and patient service coordination.",
    icon: "calendar",
    secondaryIcons: ["clock", "users", "check"],
    points: [
      "Appointment scheduling workflows",
      "Reception and patient coordination",
      "Organized appointment information",
      "Connected front-desk experience",
    ],
    visualTitle: "Appointment Flow",
    visualDescription:
      "A visual representation of coordinated reception and scheduling.",
  },
  {
    id: "clinical-management",
    number: "03",
    eyebrow: "Clinical departments",
    title: "Bring clinical teams",
    highlight: "closer together.",
    description:
      "Support connected clinical operations across outpatient services, nursing, medical records and diagnostic departments through a structured digital workspace.",
    icon: "activity",
    secondaryIcons: ["hospital", "clipboard", "shield"],
    points: [
      "Department-oriented workflows",
      "Medical-record organization",
      "Clinical service coordination",
      "Role-aware workspace access",
    ],
    visualTitle: "Clinical Services",
    visualDescription:
      "A connected view of hospital departments and clinical workflows.",
  },
  {
    id: "hospital-operations",
    number: "04",
    eyebrow: "Hospital operations",
    title: "Organize the work",
    highlight: "behind healthcare.",
    description:
      "Bring administrative responsibilities, pharmacy, inventory and hospital operations into a more organized environment with clear responsibilities and structured access.",
    icon: "settings",
    secondaryIcons: ["clipboard", "shield", "activity"],
    points: [
      "Administrative workspace organization",
      "Pharmacy and inventory workflows",
      "Department and staff coordination",
      "Structured access and responsibilities",
    ],
    visualTitle: "Hospital Operations",
    visualDescription:
      "A visual overview of the operational side of hospital management.",
  },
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
