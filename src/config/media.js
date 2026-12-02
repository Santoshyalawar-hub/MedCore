
// Media registry: every video / photo the UI can show.
// Files live in /public (self-hosted, relative paths, works offline).

// A missing or broken file NEVER breaks the page:
// the UI falls back to the poster, then to a navy-to-teal gradient.

const MX = "https://assets.mixkit.co/videos/";

const HALL = {
  alt: [
    MX + "4745/4745-720.mp4",
    MX + "4745/4745-360.mp4",
  ],
  altPoster: MX + "4745/4745-thumb-360-0.jpg",
};

const DESK = {
  alt: [
    MX + "4766/4766-720.mp4",
    MX + "4766/4766-360.mp4",
  ],
  altPoster: MX + "4766/4766-thumb-720-0.jpg",
};

const V = (name, label, r, dir = "journey/") => ({
  mp4: `./videos/${dir}${name}.mp4`,
  webm: `./videos/${dir}${name}.webm`,
  poster: `./images/posters/${name}.jpg`,
  label,
  credit: r ? "Mixkit" : "",
  ...r,
});

const P = (file, label, credit = "") => ({
  mp4: "",
  webm: "",
  poster: `./images/${file}.webp`,
  label,
  credit,
});

// Hero video
export const hero = V(
  "hero",
  "Doctor walking down a hospital hallway",
  HALL,
  "",
);

// Patient journey videos
export const journey = [
  V("01-find-hospital", "Hospital footage: finding a hospital", HALL),
  V("02-choose-doctor", "Hospital footage: choosing a doctor", HALL),
  V("03-book-slot", "Hospital footage: reception and booking", DESK),
  V("04-check-in", "Hospital footage: front desk check-in", DESK),
  V("05-consultation", "Hospital footage: doctor consultation", HALL),
  V("06-laboratory", "Hospital footage: diagnostics and laboratory", HALL),
  V("07-ward-care", "Hospital footage: treatment and ward care", HALL),
  V("08-pharmacy-billing", "Hospital footage: pharmacy and billing", DESK),
  V("09-follow-up", "Hospital footage: follow-up and records", HALL),
];

// Workspace videos
export const workspace = [
  V("front-desk", "Clinic staff at a hospital reception", DESK, "workspace/"),
  V(
    "clinical-team",
    "Clinical team in a hospital corridor",
    HALL,
    "workspace/",
  ),
  V(
    "administration",
    "Hospital staff at the reception office",
    DESK,
    "workspace/",
  ),
];

// Page images
export const pages = {
  hospitals: P("pages/hospitals", "Hospital building exterior"),
  doctors: P("pages/doctors", "Doctor with a patient"),
  services: P("pages/services", "Clinical team at work"),
  howItWorks: P("pages/how-it-works", "Patient and reception staff"),
  about: P("pages/about", "Hospital team"),
  contact: P("pages/contact", "Hospital reception"),
};

// Role clips reuse journey / workspace videos
const [find, doc, book, checkin, consult, lab, ward, pharm, follow] = journey;
const [desk, clinical, admin] = workspace;

export const roles = {
  super_admin: admin,
  hospital_admin: admin,
  management: admin,
  doctor: consult,
  nurse: ward,
  receptionist: desk,
  pharmacist: pharm,
  lab_tech: lab,
  accountant: pharm,
  hr_manager: admin,
  inventory_manager: pharm,
  patient: desk,
};

// Hospital photographs
// Each hospital is matched by its normalized name.
export const photos = {
  hospitals: [
    {
      match: "sunrise clinic",
      src: "./images/hospitals/sunrise-clinic.webp",
      alt: "Sunrise Clinic hospital exterior",
    },
    {
      match: "citycare hospitals",
      src: "./images/hospitals/city-care-hospitals.webp",
      alt: "CityCare Hospitals building exterior",
    },
    {
      match: "greenlife multispeciality hospital",
      src: "./images/hospitals/greenlife-multispeciality-hospital.webp",
      alt: "GreenLife Multispeciality Hospital exterior",
    },
    {
      match: "vedacure hospitals",
      src: "./images/hospitals/vedacure-hospitals.webp",
      alt: "VedaCure Hospitals exterior",
    },
    {
      match: "nexora medical centre",
      src: "./images/hospitals/nexora-medical-centre.webp",
      alt: "Nexora Medical Centre exterior",
    },
    {
      match: "carewell hospital",
      src: "./images/hospitals/carewell-hospital.webp",
      alt: "Carewell Hospital exterior",
    },
  ],

  team: {
    src: "./images/about-team.webp",
    alt: "Hospital care team",
  },

  reception: {
    src: "./images/contact-reception.webp",
    alt: "Hospital reception desk",
  },

  timeline: [
    {
      src: "./images/timeline-patient.webp",
      alt: "Patient booking an appointment",
    },
    {
      src: "./images/timeline-hospital.webp",
      alt: "Hospital staff at work",
    },
    {
      src: "./images/timeline-platform.webp",
      alt: "Operations team monitoring the platform",
    },
  ],

  empty: {
    appointments: {
      src: "./images/empty-appointments.webp",
      alt: "Clinic reception waiting area",
    },
  },
};

// Image and video credits
export const credits = () => [
  ...new Set(
    [hero, ...journey, ...workspace, ...Object.values(pages)]
      .map((m) => m.credit)
      .filter(Boolean),
  ),
];
