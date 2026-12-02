
// Mock backend for table modules: tenant-scoped, persisted,
// and it ENFORCES role, plan and tenant-status rules like a real API would.

import { DB, SUN } from "./db.js";
import { AppError } from "../core/errors.js";
import { load } from "./store.js";
import { ROLES } from "../config/roles.js";
import { MODULES } from "../config/modules.js";
import { hasFeature } from "../core/rbac.js";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const scope = (k, t) =>
  k === "platformAudit" ? "platform" : t || "platform";

const read = (s) => {
  try {
    return JSON.parse(localStorage.getItem("hms_data_" + s)) || {};
  } catch {
    return {};
  }
};

// --------------------------------------------------
// GREENLIFE HOSPITAL DATA
// --------------------------------------------------

const GREEN = {
  departments: {
    ...DB.departments,
    rows: [
      ["DEP-1", "Cardiology", "Dr. Arjun Sharma", "Active"],
      ["DEP-2", "Neurology", "Dr. Priya Nair", "Active"],
      ["DEP-3", "Pediatrics", "Dr. Rahul Mehta", "Active"],
      ["DEP-4", "Orthopedics", "Dr. Sneha Rao", "Active"],
      ["DEP-5", "General Medicine", "Dr. Kiran Kumar", "Active"],
    ],
  },

  doctors: {
    ...DB.doctors,
    rows: [
      [
        "D-1",
        "Dr. Arjun Sharma",
        "Cardiology",
        "MBBS, MD (Cardiology)",
        600,
        "Mon-Sat",
        "09:00-13:00",
        "Active",
      ],
      [
        "D-2",
        "Dr. Priya Nair",
        "Neurology",
        "MBBS, DM (Neurology)",
        700,
        "Mon-Fri",
        "10:00-14:00",
        "Active",
      ],
      [
        "D-3",
        "Dr. Rahul Mehta",
        "Pediatrics",
        "MBBS, MD (Pediatrics)",
        400,
        "Mon-Sat",
        "09:00-17:00",
        "Active",
      ],
      [
        "D-4",
        "Dr. Sneha Rao",
        "Orthopedics",
        "MBBS, MS (Orthopedics)",
        550,
        "Mon-Fri",
        "14:00-18:00",
        "Active",
      ],
      [
        "D-5",
        "Dr. Kiran Kumar",
        "General Medicine",
        "MBBS, MD (General Medicine)",
        350,
        "Mon-Sat",
        "09:00-13:00",
        "Active",
      ],
    ],
  },
};

// --------------------------------------------------
// HELPER FOR NEW HOSPITAL DATA
// --------------------------------------------------

const hospitalData = (departments, doctors) => ({
  departments: {
    ...DB.departments,
    rows: departments,
  },

  doctors: {
    ...DB.doctors,
    rows: doctors,
  },
});

// --------------------------------------------------
// APOLLO MULTISPECIALITY HOSPITAL
// --------------------------------------------------

const APOLLO = hospitalData(
  [
    ["DEP-1", "Cardiology", "Dr. Vikram Reddy", "Active"],
    ["DEP-2", "Orthopaedics", "Dr. Neha Sharma", "Active"],
    ["DEP-3", "Neurology", "Dr. Arjun Kapoor", "Active"],
    ["DEP-4", "Gastroenterology", "Dr. Sanjay Rao", "Active"],
  ],

  [
    [
      "D-1",
      "Dr. Vikram Reddy",
      "Cardiology",
      "MBBS, DM Cardiology",
      800,
      "Mon-Sat",
      "09:00-13:00",
      "Active",
    ],
    [
      "D-2",
      "Dr. Neha Sharma",
      "Orthopaedics",
      "MBBS, MS Orthopaedics",
      650,
      "Mon-Fri",
      "14:00-18:00",
      "Active",
    ],
    [
      "D-3",
      "Dr. Arjun Kapoor",
      "Neurology",
      "MBBS, DM Neurology",
      750,
      "Tue,Thu,Sat",
      "09:00-13:00",
      "Active",
    ],
    [
      "D-4",
      "Dr. Sanjay Rao",
      "Gastroenterology",
      "MBBS, DM Gastroenterology",
      700,
      "Mon-Fri",
      "10:00-14:00",
      "Active",
    ],
  ],
);

// --------------------------------------------------
// FORTIS HEALTHCARE
// --------------------------------------------------

const FORTIS = hospitalData(
  [
    ["DEP-1", "Cardiology", "Dr. Suresh Menon", "Active"],
    ["DEP-2", "Dermatology", "Dr. Kavya Rao", "Active"],
    ["DEP-3", "Oncology", "Dr. Ramesh Gupta", "Active"],
    ["DEP-4", "ENT", "Dr. Priya Nair", "Active"],
  ],

  [
    [
      "D-1",
      "Dr. Suresh Menon",
      "Cardiology",
      "MBBS, DM Cardiology",
      850,
      "Mon-Sat",
      "09:00-13:00",
      "Active",
    ],
    [
      "D-2",
      "Dr. Kavya Rao",
      "Dermatology",
      "MBBS, MD Dermatology",
      550,
      "Mon-Fri",
      "14:00-18:00",
      "Active",
    ],
    [
      "D-3",
      "Dr. Ramesh Gupta",
      "Oncology",
      "MBBS, DM Oncology",
      900,
      "Tue,Thu,Sat",
      "09:00-13:00",
      "Active",
    ],
    [
      "D-4",
      "Dr. Priya Nair",
      "ENT",
      "MBBS, MS ENT",
      500,
      "Mon-Sat",
      "10:00-14:00",
      "Active",
    ],
  ],
);

// --------------------------------------------------
// CAREWELL HOSPITAL
// --------------------------------------------------

const CAREWELL = hospitalData(
  [
    ["DEP-1", "General Medicine", "Dr. Amit Verma", "Active"],
    ["DEP-2", "Paediatrics", "Dr. Pooja Singh", "Active"],
    ["DEP-3", "Gynaecology", "Dr. Ananya Rao", "Active"],
  ],

  [
    [
      "D-1",
      "Dr. Amit Verma",
      "General Medicine",
      "MBBS, MD General Medicine",
      400,
      "Mon-Sat",
      "09:00-13:00",
      "Active",
    ],
    [
      "D-2",
      "Dr. Pooja Singh",
      "Paediatrics",
      "MBBS, MD Paediatrics",
      350,
      "Mon-Fri",
      "14:00-18:00",
      "Active",
    ],
    [
      "D-3",
      "Dr. Ananya Rao",
      "Gynaecology",
      "MBBS, MS Obstetrics",
      450,
      "Mon-Sat",
      "09:00-13:00",
      "Active",
    ],
  ],
);

// --------------------------------------------------
// TENANT-SPECIFIC SEED SELECTION
// --------------------------------------------------

const NEW_HOSPITALS = {
  apollo: APOLLO,
  fortis: FORTIS,
  carewell: CAREWELL,
};

const seedFor = (k, t) => {
  // Existing CityCare data
  if (t === "citycare") {
    return DB[k];
  }

  // Existing Sunrise data
  if (t === "sunrise" && SUN[k]) {
    return SUN[k];
  }

  // Existing GreenLife data
  if (t === "greenlife" && GREEN[k]) {
    return GREEN[k];
  }

  // Newly added hospitals
  if (NEW_HOSPITALS[t]?.[k]) {
    return NEW_HOSPITALS[t][k];
  }

  // Empty table for other tenants
  if (DB[k]?.cols) {
    return {
      cols: DB[k].cols,
      rows: [],
    };
  }

  return DB[k];
};

// --------------------------------------------------
// GET TABLE
// --------------------------------------------------

export const getTable = (k, t) => {
  const s = scope(k, t);
  const saved = read(s);
  const storedTable = saved[k];
  const initialData = seedFor(k, t);

  // Return persisted data when it exists.
  if (storedTable) {
    // For the three new demo hospitals, initialize their
    // department/doctor seed data if an empty table was saved.
    const isNewHospital = Boolean(NEW_HOSPITALS[t]?.[k]);
    const hasSeedRows = Boolean(initialData?.rows?.length);
    const hasNoRows = !storedTable.rows?.length;

    if (isNewHospital && hasSeedRows && hasNoRows) {
      const updated = {
        ...storedTable,
        ...initialData,
        rows: initialData.rows,
      };

      saved[k] = updated;
      localStorage.setItem(
        "hms_data_" + s,
        JSON.stringify(saved),
      );

      return updated;
    }

    return storedTable;
  }

  return initialData;
};

// --------------------------------------------------
// SET TABLE
// --------------------------------------------------

export const setTable = (k, t, tb) => {
  const s = scope(k, t);
  const o = read(s);

  o[k] = tb;

  localStorage.setItem(
    "hms_data_" + s,
    JSON.stringify(o),
  );
};

// --------------------------------------------------
// AUDIT LOG
// --------------------------------------------------

export function logAudit(t, actor, action, res) {
  const k = t ? "audit" : "platformAudit";
  const tb = getTable(k, t);

  setTable(k, t, {
    ...tb,
    rows: [
      [
        new Date().toTimeString().slice(0, 5),
        actor,
        action,
        res,
        "Logged",
      ],
      ...tb.rows,
    ],
  });
}

// --------------------------------------------------
// MOCK API REQUEST
// --------------------------------------------------

export async function mockRequest(
  method,
  path,
  t,
  body,
  actor,
  role,
) {
  await wait(120);

  const [, key, id] = path.split("/");

  if (!(key in DB) || !MODULES[key]) {
    throw new AppError(
      404,
      "NOT_FOUND",
      "Resource not found",
    );
  }

  if (role) {
    const a = ROLES[role]?.access[key];
    const tn = t && load().tenants[t];
    const m = MODULES[key];

    if (!a) {
      throw new AppError(
        403,
        "FORBIDDEN",
        "Your role cannot access this resource",
      );
    }

    if (method !== "GET" && a !== "rw") {
      throw new AppError(
        403,
        "FORBIDDEN",
        "Read-only for your role",
      );
    }

    if (tn && !hasFeature(tn, m.feature)) {
      throw new AppError(
        402,
        "PLAN_REQUIRED",
        "Not included in your subscription plan",
      );
    }

    if (tn && method !== "GET" && tn.status !== "active") {
      throw new AppError(
        403,
        "SUBSCRIPTION_INACTIVE",
        "Subscription is not active",
      );
    }
  }

  const tb = getTable(key, t);

  if (method === "GET") {
    return tb;
  }

  if (!tb?.cols) {
    throw new AppError(
      405,
      "METHOD",
      "Not allowed",
    );
  }

  let rows = tb.rows;

  const row = body?.row;
  const rid = id && decodeURIComponent(id);

  if (method === "POST") {
    if (
      rows.some(
        (r) =>
          String(r[0]).toLowerCase() ===
          String(row[0]).toLowerCase(),
      )
    ) {
      throw new AppError(
        409,
        "CONFLICT",
        `“${row[0]}” already exists`,
      );
    }

    rows = [row, ...rows];
  }

  if (method === "PATCH") {
    rows = rows.map((r) =>
      String(r[0]) === rid ? row : r,
    );
  }

  if (method === "DELETE") {
    rows = rows.filter(
      (r) => String(r[0]) !== rid,
    );
  }

  setTable(key, t, {
    ...tb,
    rows,
  });

  if (key !== "audit" && key !== "platformAudit") {
    logAudit(
      t,
      actor,
      method === "POST"
        ? "CREATE"
        : method === "PATCH"
          ? "UPDATE"
          : "DELETE",
      `${key} ${row ? row[0] : rid}`,
    );
  }

  return { ok: true };
}
