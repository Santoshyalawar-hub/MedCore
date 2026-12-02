
// Simulated backend database (browser localStorage).
// Replaced by a real DB + API; see docs/API.md.

import { DB } from "./db.js";
import { PLANS } from "../config/plans.js";

const K = "hms_platform";
let mem = null;

export const uid = (p = "") =>
  p +
  Math.random().toString(36).slice(2, 10) +
  Date.now().toString(36).slice(-4);

export const hash = (s) => {
  let h = 5381;

  for (const c of "medcore:" + s) {
    h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
  }

  return "demo$" + h.toString(16);
}; // DEMO ONLY: a real backend uses argon2/bcrypt

const T = (slug, code, name, type, city, state, plan, extra = {}) => ({
  slug,
  code,
  name,
  type,
  city,
  state,
  email: `info@${slug}.example`,
  phone: "0800000000",
  plan,
  status: "active",
  subscription: "contract",
  published: true,
  autoConfirm: true,
  profileConfirmed: true,
  workflowsReviewed: true,
  ...extra,
});

const seed = () => ({
  plans: {
    starter: {
      name: "Basic",
      price: 24999,
      cycle: "month",
      features: [...PLANS.starter.features],
    },

    professional: {
      name: "Professional",
      price: 74999,
      cycle: "month",
      features: [...PLANS.professional.features],
    },

    enterprise: {
      name: "Enterprise",
      price: null,
      cycle: "custom quote",
      features: [...PLANS.enterprise.features],
    },

    custom: {
      name: "Custom",
      price: null,
      cycle: "negotiated",
      features: [],
      custom: true,
    },
  },

  tenants: {
    citycare: T(
      "citycare",
      "HSP-1001",
      "CityCare Hospitals",
      "Multi-speciality",
      "Bengaluru",
      "Karnataka",
      "enterprise",
      {
        description:
          "Multi-specialty hospital serving the community.",
        hours: "Mon–Sat 09:00–17:00",
        services: [
          "Outpatient consultations",
          "Diagnostics & laboratory",
          "Pharmacy",
          "Inpatient admissions",
        ],
      },
    ),

    sunrise: T(
      "sunrise",
      "HSP-1002",
      "Sunrise Clinic",
      "Clinic",
      "Pune",
      "Maharashtra",
      "starter",
      {
        description:
          "Community clinic offering primary care services.",
        hours: "Mon–Sat 09:00–13:00",
        services: [
          "Outpatient consultations",
          "Pharmacy",
        ],
      },
    ),

    greenlife: T(
      "greenlife",
      "HSP-1003",
      "GreenLife Multispeciality Hospital",
      "Multi-speciality",
      "Chennai",
      "Tamil Nadu",
      "starter",
      {
        description:
          "GreenLife Multispeciality Hospital provides quality healthcare with experienced medical professionals and modern facilities.",
        hours: "Mon–Sat 09:00–18:00",
        services: [
          "Outpatient consultations",
          "Diagnostics & laboratory",
          "Pharmacy",
          "Inpatient admissions",
          "Emergency care",
        ],
      },
    ),

    // Fourth demo hospital
    apollo: T(
      "apollo",
      "HSP-1004",
      "VedaCure Hospitals",
      "Multi-speciality",
      "Hyderabad",
      "Telangana",
      "professional",
      {
        description:
          "VedaCure Hospitals provides specialist consultations, diagnostic services and comprehensive patient care.",
        hours: "Mon–Sat 09:00–18:00",
        services: [
          "Outpatient consultations",
          "Diagnostics & laboratory",
          "Pharmacy",
          "Inpatient admissions",
          "Emergency care",
        ],
      },
    ),

    // Fifth demo hospital
    fortis: T(
      "fortis",
      "HSP-1005",
      "Nexora Medical Centre",
      "Multi-speciality",
      "Bengaluru",
      "Karnataka",
      "professional",
      {
        description:
          "Nexora Medical Centre offers specialist consultations, diagnostic facilities and patient services.",
        hours: "Mon–Sat 09:00–18:00",
        services: [
          "Outpatient consultations",
          "Specialist consultations",
          "Diagnostics & laboratory",
          "Inpatient admissions",
          "Emergency care",
        ],
      },
    ),

    // Sixth demo hospital
    carewell: T(
      "carewell",
      "HSP-1006",
      "Carewell Hospital",
      "Multi-speciality",
      "Mumbai",
      "Maharashtra",
      "starter",
      {
        description:
          "Carewell Hospital provides general healthcare, outpatient consultations and diagnostic services.",
        hours: "Mon–Sat 09:00–17:00",
        services: [
          "Outpatient consultations",
          "Diagnostics & laboratory",
          "Pharmacy",
          "General healthcare",
        ],
      },
    ),
  },

  registrations: [],
  invitations: [],
  demos: [],
  outbox: [],
  notices: [],
  attempts: {},

  accounts: DB.accounts.map((a) => ({
    email: a.email,
    name: a.name,
    role: a.role,
    tenant: a.tenant,
    status: "active",
    hash: hash(a.password),
  })),
});

// Repair only the three demo hospital profiles.
// Preserve their other saved properties and all unrelated records.
const repairDemoHospitals = (existingTenants, seededTenants) => {
  let updated = false;

  const demoSlugs = ["apollo", "fortis", "carewell"];

  demoSlugs.forEach((slug) => {
    const seeded = seededTenants[slug];
    const existing = existingTenants[slug];

    if (!seeded) return;

    if (!existing) {
      existingTenants[slug] = seeded;
      updated = true;
      return;
    }

    const repaired = {
      ...seeded,
      ...existing,

      // Keep the original tenant identity and URL slug.
      slug: seeded.slug,
      code: seeded.code,

      // Apply the updated public-facing hospital name.
      name: seeded.name,

      // Ensure demo hospitals are eligible for public listing.
      status: "active",
      published: true,

      // Keep their configured demo subscription plans.
      plan: seeded.plan,
    };

    if (
      repaired.name !== existing.name ||
      repaired.status !== existing.status ||
      repaired.published !== existing.published ||
      repaired.plan !== existing.plan
    ) {
      existingTenants[slug] = repaired;
      updated = true;
    }
  });

  return updated;
};

export const load = () => {
  if (!mem) {
    try {
      mem = JSON.parse(localStorage.getItem(K));
    } catch {
      mem = null;
    }

    if (!mem) {
      mem = seed();
      localStorage.setItem(K, JSON.stringify(mem));
    } else {
      const seededData = seed();

      if (!mem.tenants) {
        mem.tenants = {};
      }

      let updated = false;

      // Add missing demo hospitals and repair existing demo profiles.
      if (
        repairDemoHospitals(
          mem.tenants,
          seededData.tenants,
        )
      ) {
        updated = true;
      }

      // Preserve existing plans and add missing seeded plans.
      if (!mem.plans) {
        mem.plans = seededData.plans;
        updated = true;
      } else {
        Object.entries(seededData.plans).forEach(([key, plan]) => {
          if (!mem.plans[key]) {
            mem.plans[key] = plan;
            updated = true;
          }
        });
      }

      // Preserve all existing accounts and other saved data.
      if (!Array.isArray(mem.accounts)) {
        mem.accounts = seededData.accounts;
        updated = true;
      }

      if (updated) {
        localStorage.setItem(K, JSON.stringify(mem));
      }
    }
  }

  return mem;
};

export const save = () =>
  localStorage.setItem(K, JSON.stringify(mem));

export const getPlans = () => load().plans;

export const resetAll = () => {
  mem = null;

  Object.keys(localStorage)
    .filter((k) => k.startsWith("hms_"))
    .forEach((k) => localStorage.removeItem(k));
};
