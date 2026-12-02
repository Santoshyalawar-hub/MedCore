
import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as svc from "../../mocks/service.js";
import { getPlans } from "../../mocks/store.js";
import { HospitalCard, Icon, initials, money } from "./shared.jsx";
import { titleCase } from "../../shared/utils/index.js";
import { Clip } from "../../shared/ui/index.jsx";
import { ROLES } from "../../config/roles.js";
import { hero, journey, workspace } from "../../config/media.js";
import { doctorImageFor } from "./doctorPhotos.js";
import PlansSection from "./PlansSection.jsx";

const X = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8";

// Demo display names for the two renamed hospital records.
// Original slugs and record IDs remain unchanged so existing links keep working.
const HOSPITAL_DISPLAY_NAMES = {
  "apollo hospitals": "VedaCure Hospitals",
  "fortis hospital": "Nexora Medical Centre",
  "fortis hospitals": "Nexora Medical Centre",
};

const displayHospitalName = (name = "") =>
  HOSPITAL_DISPLAY_NAMES[String(name).trim().toLowerCase()] || name;

const S = ({ title, sub, action, children, alt }) => (
  <section className={alt ? "bg-white border-y border-slate-200/70" : ""}>
    <div className={X + " py-10 md:py-12"}>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 mb-6 md:mb-7">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl md:text-[34px] md:leading-tight font-extrabold tracking-tight text-slate-900">
            {title}
          </h2>

          {sub && (
            <p className="text-slate-600 mt-2 md:text-lg leading-relaxed">
              {sub}
            </p>
          )}
        </div>

        {action}
      </div>

      {children}
    </div>
  </section>
);

const More = ({ to, children }) => (
  <Link
    to={to}
    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-primary-800 hover:underline underline-offset-4"
  >
    {children}
    <Icon n="arrow" className="w-4 h-4" />
  </Link>
);

const STEPS = [
  [
    "Find a Hospital",
    "search",
    "Search published hospitals by location, specialty or service, then compare up to three side by side.",
    "/hospitals",
    "Find Hospitals",
    "p",
  ],
  [
    "Choose a Doctor",
    "users",
    "Browse doctors by name, city and specialty, with consultation fees shown up front.",
    "/doctors",
    "Find Doctors",
    "p",
  ],
  [
    "Book a Slot",
    "calendar",
    "Pick a date and a free slot, then sign in or create a patient account to confirm.",
    "/hospitals",
    "Book an Appointment",
    "p",
  ],
  [
    "Check-In & Registration",
    "clipboard",
    "Front desk staff register patients and manage the day's appointments.",
    "/request-demo",
    "Contact Sales",
    "h",
  ],
  [
    "Consultation",
    "steth",
    "Doctors record consultations and write prescriptions for their patients.",
    "/request-demo",
    "Contact Sales",
    "h",
  ],
  [
    "Diagnostics & Laboratory",
    "flask",
    "Doctors raise lab orders and laboratory staff process them in the Lab Orders module.",
    "/request-demo",
    "Contact Sales",
    "h",
  ],
  [
    "Treatment & Ward Care",
    "bed",
    "Nurses and doctors keep track of beds and wards in the Beds & Wards module.",
    "/request-demo",
    "Contact Sales",
    "h",
  ],
  [
    "Pharmacy & Billing",
    "tag",
    "Pharmacists work from prescriptions, while billing staff manage billing and claims.",
    "/request-demo",
    "Contact Sales",
    "h",
  ],
  [
    "Follow-Up & Records",
    "activity",
    "Patients track and cancel appointments up to 2 hours before from their dashboard; hospital records stay in the hospital's own workspace.",
    "/login",
    "Sign In to My Dashboard",
    "p",
  ],
];

function Journey() {
  const [i, setI] = useState(0);
  const refs = useRef([]);

  const role = STEPS[i][5];
  const st = STEPS[i];

  const go = (n) => {
    setI(n);

    const el = refs.current[n];
    el?.focus?.();
    el?.scrollIntoView?.({
      block: "nearest",
      inline: "center",
      behavior: "smooth",
    });
  };

  const key = (e) => {
    const k = e.key;
    const n =
      k === "ArrowDown" || k === "ArrowRight"
        ? Math.min(8, i + 1)
        : k === "ArrowUp" || k === "ArrowLeft"
          ? Math.max(0, i - 1)
          : k === "Home"
            ? 0
            : k === "End"
              ? 8
              : -1;

    if (n < 0) return;

    e.preventDefault();
    go(n);
  };

  const pickRole = (r) => {
    const n = STEPS.findIndex((x) => x[5] === r);
    setI(n);
    refs.current[n]?.scrollIntoView?.({
      block: "nearest",
      inline: "center",
    });
  };

  return (
    <section className="bg-navy-900 text-white">
      <div className={X + " py-10 md:py-12"}>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 mb-6 md:mb-7">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl md:text-[34px] md:leading-tight font-extrabold tracking-tight">
              A Patient's Journey With MedCore
            </h2>

            <p className="mt-2 text-slate-300 md:text-lg leading-relaxed">
              Follow one visit from searching for a hospital to follow-up care,
              and see which MedCore features support each step.
            </p>
          </div>

          <div
            role="group"
            aria-label="Show steps for"
            className="inline-flex rounded-full bg-white/10 p-1 ring-1 ring-white/15"
          >
            {[
              ["p", "For Patients"],
              ["h", "For Hospitals"],
            ].map(([r, l]) => (
              <button
                key={r}
                type="button"
                aria-pressed={role === r}
                onClick={() => pickRole(r)}
                className={
                  "rounded-full px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white " +
                  (role === r
                    ? "bg-white text-navy-900"
                    : "text-slate-200 hover:bg-white/10")
                }
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6 lg:gap-10 items-start">
          <div
            role="tablist"
            aria-label="Patient Journey Steps"
            aria-orientation="vertical"
            onKeyDown={key}
            className="order-2 lg:order-1 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0"
          >
            {STEPS.map(([t, ic, , , , r], n) => (
              <button
                key={t}
                ref={(el) => (refs.current[n] = el)}
                type="button"
                role="tab"
                id={"jt-" + n}
                aria-selected={i === n}
                aria-controls="journey-panel"
                tabIndex={i === n ? 0 : -1}
                onClick={() => go(n)}
                className={
                  "snap-start shrink-0 lg:shrink flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white " +
                  (i === n
                    ? "bg-white text-navy-900 shadow-lg"
                    : r === role
                      ? "bg-white/10 text-white hover:bg-white/15"
                      : "text-slate-400 hover:bg-white/5")
                }
              >
                <span
                  className={
                    "grid place-items-center w-8 h-8 rounded-full text-sm font-display font-bold shrink-0 " +
                    (i === n ? "bg-primary-600 text-white" : "bg-white/10")
                  }
                >
                  {n + 1}
                </span>

                <span className="font-semibold whitespace-nowrap lg:whitespace-normal">
                  {t}
                </span>

                <Icon
                  n={ic}
                  className={
                    "hidden lg:block w-4 h-4 ml-auto shrink-0 " +
                    (i === n ? "text-teal-600" : "opacity-50")
                  }
                />
              </button>
            ))}
          </div>

          <div
            id="journey-panel"
            role="tabpanel"
            aria-labelledby={"jt-" + i}
            className="order-1 lg:order-2 lg:sticky lg:top-24"
          >
            <div key={i} className="motion-safe:animate-fade">
              <Clip
                m={journey[i]}
                decorative={false}
                noSmall
                pause
                className="aspect-video rounded-2xl ring-1 ring-white/15 shadow-2xl shadow-black/40"
              >
                <span className="absolute left-3 top-3 rounded-full bg-navy-950/60 px-3 py-1 text-xs font-semibold ring-1 ring-white/25 backdrop-blur">
                  Step {i + 1} of 9 |{" "}
                  {role === "p" ? "For Patients" : "For Hospitals"}
                </span>
              </Clip>

              <div className="mt-4">
                <h3 className="font-display text-xl font-bold">{st[0]}</h3>

                <p className="mt-1 text-slate-300 leading-relaxed">
                  {st[2]}
                </p>

                <Link
                  to={st[3]}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-300 hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
                >
                  {st[4]}
                  <Icon n="arrow" className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const WS = [
  [
    "Front Desk",
    "receptionist",
    "Register patients, manage appointments and check bed availability.",
  ],
  [
    "Clinical Teams",
    "doctor",
    "Doctors, nurses, pharmacists and lab staff work from consultations, prescriptions and lab orders.",
  ],
  [
    "Administration",
    "hospital_admin",
    "Set up departments, doctors and users, and review reports and the audit log.",
  ],
];

const rise = (ms) => ({ animationDelay: ms + "ms" });

// Use one consistent spelling for specialty names across the home page.
const specialtyLabel = (specialty = "") => {
  const key = specialty.toLowerCase().replace(/[^a-z]/g, "");
  const labels = {
    cardiology: "Cardiology",
    dermatology: "Dermatology",
    ent: "ENT",
    gastroenterology: "Gastroenterology",
    generalmedicine: "General Medicine",
    gynaecology: "Gynaecology",
    gynecology: "Gynaecology",
    neurology: "Neurology",
    oncology: "Oncology",
    orthopaedics: "Orthopaedics",
    orthopedics: "Orthopaedics",
    paediatrics: "Paediatrics",
    pediatrics: "Paediatrics",
  };
  return labels[key] || specialty.trim();
};

// Realistic medical illustrations are embedded in this file as data URLs. No separate image files are needed.
const SPECIALTY_IMAGES = {
  cardiology: "data:image/webp;base64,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",
  dermatology: "data:image/webp;base64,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",
  ent: "data:image/webp;base64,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",
  gastroenterology: "data:image/webp;base64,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",
  generalmedicine: "data:image/webp;base64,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",
  gynaecology: "data:image/webp;base64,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",
  neurology: "data:image/webp;base64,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",
  oncology: "data:image/webp;base64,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",
  orthopaedics: "data:image/webp;base64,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",
  paediatrics: "data:image/webp;base64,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",
};

const specialtyImage = (specialty = "") => {
  const key = specialty.toLowerCase().replace(/[^a-z]/g, "");
  const aliases = { gynecology: "gynaecology", orthopedics: "orthopaedics", pediatrics: "paediatrics" };
  return SPECIALTY_IMAGES[aliases[key] || key] || SPECIALTY_IMAGES.generalmedicine;
};

// Give every specialty a medically relevant icon and matching pastel colour.
const specialtyIcon = (specialty = "") => {
  const value = specialty.toLowerCase();
  if (/cardio|heart/.test(value)) return { kind: "heart-pulse", tone: "bg-rose-50 text-rose-600 ring-rose-100" };
  if (/derma|skin/.test(value)) return { kind: "skin", tone: "bg-orange-50 text-orange-600 ring-orange-100" };
  if (/ent|ear|nose|throat/.test(value)) return { kind: "ent", tone: "bg-violet-50 text-violet-700 ring-violet-100" };
  if (/gastro|digest/.test(value)) return { kind: "stomach", tone: "bg-orange-50 text-orange-700 ring-orange-100" };
  if (/general|medicine|physician/.test(value)) return { kind: "stethoscope", tone: "bg-sky-50 text-sky-700 ring-sky-100" };
  if (/gyn|obstet|women/.test(value)) return { kind: "uterus", tone: "bg-pink-50 text-pink-600 ring-pink-100" };
  if (/neuro|brain/.test(value)) return { kind: "brain", tone: "bg-violet-50 text-violet-700 ring-violet-100" };
  if (/onco|cancer/.test(value)) return { kind: "ribbon", tone: "bg-purple-50 text-purple-700 ring-purple-100" };
  if (/orth|bone|joint/.test(value)) return { kind: "bone", tone: "bg-teal-50 text-teal-700 ring-teal-100" };
  if (/paed|pedi|child/.test(value)) return { kind: "child", tone: "bg-sky-50 text-sky-700 ring-sky-100" };
  if (/dent/.test(value)) return { kind: "tooth", tone: "bg-emerald-50 text-emerald-700 ring-emerald-100" };
  if (/ophthal|eye/.test(value)) return { kind: "eye", tone: "bg-blue-50 text-blue-700 ring-blue-100" };
  return { kind: "hospital", tone: "bg-primary-50 text-primary-700 ring-primary-100" };
};

export default function Home() {
  const go = useNavigate();
  const [city, setCity] = useState("");
  const [sp, setSp] = useState("");
  const [hospitalPage, setHospitalPage] = useState(0);
  const [servicePage, setServicePage] = useState(0);

  const hs = svc.listHospitals().map((hospital) => ({
    ...hospital,
    name: displayHospitalName(hospital.name),
  }));
  const HOSPITALS_PER_PAGE = 3;
  const totalHospitalPages = Math.ceil(hs.length / HOSPITALS_PER_PAGE);
  const visibleHospitals = hs.slice(
    hospitalPage * HOSPITALS_PER_PAGE,
    (hospitalPage + 1) * HOSPITALS_PER_PAGE
  );
  const specialtyValues = [...new Set(hs.flatMap((h) => h.specialties))].sort();
  // Collapse spelling variants (e.g. Orthopedics / Orthopaedics) into one card.
  const specs = [...new Map(
    specialtyValues.map((value) => [specialtyLabel(value).toLowerCase(), value])
  ).values()];
  const services = [...new Set(hs.flatMap((h) => h.services))];
  const docs = svc.listDoctors().slice(0, 4);
  const plans = Object.entries(getPlans());
  const nDocs = hs.reduce((n, h) => n + h.doctorCount, 0);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-navy-900 text-white">
        <Clip
          m={hero}
          eager
          pause
          className="absolute inset-0 -z-20"
          btn="top-4 right-4 sm:right-6"
        >
          <div
            className="absolute inset-0 bg-gradient-to-r from-navy-900/90 via-primary-800/70 to-teal-700/45"
            aria-hidden="true"
          />

          <div
            className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950/60 to-transparent"
            aria-hidden="true"
          />
        </Clip>

        <div className={X + " pt-12 pb-8 md:pt-16 md:pb-10"}>
          <h1 className="font-display font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-[60px] lg:leading-[1.06] max-w-4xl motion-safe:animate-rise">
            Find The Right Hospital.
            <span className="block text-sky-200">
              Book Your Appointment Online.
            </span>
          </h1>

          <p
            className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-200 motion-safe:animate-rise"
            style={rise(80)}
          >
            MedCore connects patients with hospitals and gives hospitals one
            secure platform to run appointments, staff and daily operations.
          </p>

          <form
            className="mt-8 bg-white text-slate-900 rounded-2xl p-3 sm:p-4 shadow-2xl shadow-slate-950/30 ring-1 ring-white/40 grid md:grid-cols-12 gap-3 max-w-5xl motion-safe:animate-rise"
            style={rise(160)}
            onSubmit={(e) => {
              e.preventDefault();
              go(
                `/hospitals?city=${encodeURIComponent(city)}&specialty=${encodeURIComponent(sp)}`
              );
            }}
          >
            <div className="md:col-span-4">
              <label className="lbl" htmlFor="h-city">
                Location
              </label>

              <input
                id="h-city"
                className="input !py-2.5"
                placeholder="City or state"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>

            <div className="md:col-span-4">
              <label className="lbl" htmlFor="h-sp">
                Specialty / Service
              </label>

              <select
                id="h-sp"
                className="input !py-2.5 bg-white"
                value={sp}
                onChange={(e) => setSp(e.target.value)}
              >
                <option value="">Any Specialty</option>

                {specs.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4 flex items-end gap-2">
              <button className="btn flex-1 !py-2.5">
                Search Hospitals
              </button>

              <Link className="btn-o !py-2.5" to="/doctors">
                Find Doctors
              </Link>
            </div>
          </form>

          <div
            className="mt-6 flex flex-wrap gap-3 motion-safe:animate-rise"
            style={rise(240)}
          >
            <Link
              className="btn !bg-white !text-primary-700 hover:!bg-sky-50 !px-5 !py-3 !text-[15px]"
              to="/hospitals"
            >
              Book an Appointment
            </Link>

            <Link
              className="btn !bg-transparent border border-white/70 hover:!bg-white/10 !px-5 !py-3 !text-[15px]"
              to="/register-hospital"
            >
              I Represent a Hospital
            </Link>
          </div>

          <ul
            className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-200 motion-safe:animate-rise"
            style={rise(320)}
          >
            {[
              "Secure, Role-Based Access",
              "Isolated Hospital Workspaces",
              "Online Appointment Booking",
            ].map((t) => (
              <li key={t} className="inline-flex items-center gap-2">
                <Icon n="check" className="w-4 h-4 text-teal-300" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* PLATFORM STATISTICS */}
        <div className={X + " relative pb-8 md:pb-10"}>
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 rounded-2xl overflow-hidden ring-1 ring-slate-200 shadow-xl shadow-slate-900/10">
            {[
              ["building", hs.length, "Published Hospitals"],
              ["users", nDocs, "Bookable Doctors"],
              ["activity", specs.length, "Specialties"],
              ["clipboard", services.length, "Services Listed"],
            ].map(([ic, n, l]) => (
              <div
                key={l}
                className="bg-white p-4 sm:p-5 flex items-center gap-3 sm:gap-4"
              >
                <span className="hidden sm:grid place-items-center w-11 h-11 rounded-xl bg-primary-50 text-primary-700 shrink-0">
                  <Icon n={ic} />
                </span>

                <div className="flex flex-col-reverse">
                  <dt className="text-sm text-slate-600 mt-1">{l}</dt>
                  <dd className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 leading-none">
                    {n}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Journey />

      {/* FEATURED HOSPITALS */}
      <S
        title="Featured Hospitals"
        sub="Only hospitals that have completed setup and chosen to publish their profile appear here."
        action={
          hs.length > 0 && <More to="/hospitals">View All Hospitals</More>
        }
      >
        {hs.length ? (
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Previous page arrow - placed beside the hospital cards */}
            <button
              type="button"
              onClick={() =>
                setHospitalPage((page) => Math.max(0, page - 1))
              }
              disabled={hospitalPage === 0}
              aria-label="Show previous hospitals"
              className="grid h-9 w-9 sm:h-11 sm:w-11 shrink-0 place-items-center rounded-full border border-slate-300 bg-white text-xl font-bold text-primary-700 shadow-sm transition hover:border-primary-600 hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <span aria-hidden="true">‹</span>
            </button>

            {/* Three larger hospital cards are displayed on each page */}
            <div
              className="grid min-w-0 flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {visibleHospitals.map((h, i) => (
                <HospitalCard
                  key={h.slug}
                  i={hospitalPage * HOSPITALS_PER_PAGE + i}
                  h={h}
                />
              ))}
            </div>

            {/* Next page arrow - placed beside the hospital cards */}
            <button
              type="button"
              onClick={() =>
                setHospitalPage((page) =>
                  Math.min(totalHospitalPages - 1, page + 1)
                )
              }
              disabled={hospitalPage >= totalHospitalPages - 1}
              aria-label="Show next hospitals"
              className="grid h-9 w-9 sm:h-11 sm:w-11 shrink-0 place-items-center rounded-full border border-slate-300 bg-white text-xl font-bold text-primary-700 shadow-sm transition hover:border-primary-600 hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <span aria-hidden="true">›</span>
            </button>
          </div>
        ) : (
          <p className="card">
            No hospitals are published yet. Hospitals appear here after
            onboarding.
          </p>
        )}

        {hs.length > HOSPITALS_PER_PAGE && (
          <p className="mt-3 text-center text-sm text-slate-500" aria-live="polite">
            Page {hospitalPage + 1} of {totalHospitalPages}
          </p>
        )}

        {hs.length > 0 && (
          <p className="text-sm text-slate-600 mt-4">
            {hs.length} published hospital(s) | {nDocs} bookable doctor(s) on
            this platform (live count).
          </p>
        )}
      </S>

      {/* HOSPITAL SPECIALTIES */}
      <S
        alt
        title="Hospitals by Specialty"
        sub="Explore trusted hospitals by the care and expertise you need."
      >
        {specs.length ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 xl:grid-cols-10">
            {specs.map((s) => {
              const imageSrc = specialtyImage(s);
              return (
                <Link
                  key={s}
                  to={"/hospitals?specialty=" + encodeURIComponent(s)}
                  aria-label={`Find hospitals for ${s}`}
                  className="group flex h-[152px] min-w-0 flex-col items-center justify-start gap-2 rounded-2xl border border-slate-200/80 bg-white px-2 py-3 text-center shadow-[0_3px_12px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-900/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600"
                >
                  <span className="flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-slate-100 shadow-[0_5px_14px_rgba(15,23,42,0.10)] transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-105 group-hover:shadow-[0_10px_20px_rgba(15,23,42,0.16)]">
                    <img
                      src={imageSrc}
                      alt={`${specialtyLabel(s)} medical illustration`}
                      loading="lazy"
                      className="block h-[88px] w-[88px] max-h-full max-w-full rounded-full object-contain object-center p-0"
                    />
                  </span>
                  <span className="flex min-h-[34px] w-full items-center justify-center text-center text-[12px] font-bold leading-[15px] text-slate-800 group-hover:text-primary-700 sm:text-[13px]">
                    {specialtyLabel(s)}
                  </span>
                </Link>
              );
            })}
          </div>
        ) : (
          <p>Specialties appear as hospitals publish them.</p>
        )}
      </S>

      {/* DOCTORS */}
      <S
        title="Doctors You Can Book"
        action={docs.length > 0 && <More to="/doctors">See All Doctors</More>}
      >
        {docs.length ? (
          <div
            className="fit-grid"
            style={{ "--min": "15rem", "--max": "21rem" }}
          >
            {docs.map((d) => (
              <div
                key={d.slug + d.id}
                className="card flex flex-col transition-shadow hover:shadow-lift"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="grid place-items-center w-12 h-12 rounded-full bg-primary-50 text-primary-700 font-display font-bold ring-1 ring-primary-100 shrink-0"
                    aria-hidden="true"
                  >
                    {initials(d.name)}
                  </span>

                  <div>
                    <h3 className="font-semibold leading-snug">
                      {d.name}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {d.dept} | {d.qual}
                    </p>
                  </div>
                </div>

                <p className="text-sm mt-4 flex items-start gap-1.5 text-slate-700">
                  <Icon
                    n="pin"
                    className="w-4 h-4 mt-0.5 text-slate-400 shrink-0"
                  />
                  {displayHospitalName(d.hospital)}, {d.city}
                </p>

                <p className="text-sm font-medium mt-1.5">
                  Consultation {money(d.fee)}
                </p>

                <div className="mt-auto pt-4">
                  <Link className="btn-o" to={`/book/${d.slug}/${d.id}`}>
                    Check Slots
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>Doctors appear as hospitals publish them.</p>
        )}
      </S>

      {/* HEALTHCARE SERVICES */}
      <S
        alt
        title="Healthcare Services"
        sub="Explore services currently offered by our participating hospitals."
      >
        {services.length > 0 ? (
          <>
            <div className="relative px-5 sm:px-7">
              <button
                type="button"
                onClick={() => setServicePage((page) => Math.max(0, page - 1))}
                disabled={servicePage === 0}
                aria-label="Previous healthcare services"
                className="absolute left-0 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 bg-transparent p-0 text-3xl font-light leading-none text-slate-500 transition-all hover:scale-125 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:cursor-default disabled:opacity-20"
              >
                <span aria-hidden="true">‹</span>
              </button>
              <button
                type="button"
                onClick={() => setServicePage((page) => Math.min(Math.ceil(services.length / 4) - 1, page + 1))}
                disabled={servicePage >= Math.ceil(services.length / 4) - 1}
                aria-label="Next healthcare services"
                className="absolute right-0 top-1/2 z-10 translate-x-1/2 -translate-y-1/2 bg-transparent p-0 text-3xl font-light leading-none text-slate-500 transition-all hover:scale-125 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:cursor-default disabled:opacity-20"
              >
                <span aria-hidden="true">›</span>
              </button>
              <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(servicePage * 4, servicePage * 4 + 4).map((service, index) => {
              const normalized = String(service).trim().toLowerCase();
              const serviceDetails = [
                {
                  match: /outpatient|consultation|general check.?up|primary care/,
                  icon: "🩺",
                  description: "Meet a clinician for symptom assessment, routine check-ups and care recommendations.",
                  color: "from-blue-500 to-cyan-500",
                  bg: "bg-blue-50 text-blue-700",
                },
                {
                  match: /diagnostic|laboratory|lab test|pathology|radiology|imaging|scan|x.?ray/,
                  icon: "🔬",
                  description: "Get clinical tests and diagnostic investigations to help your care team assess your health.",
                  color: "from-violet-500 to-purple-500",
                  bg: "bg-violet-50 text-violet-700",
                },
                {
                  match: /pharmacy|medicine|medication/,
                  icon: "💊",
                  description: "Find prescribed medicines and medication support through the hospital pharmacy.",
                  color: "from-teal-500 to-emerald-500",
                  bg: "bg-teal-50 text-teal-700",
                },
                {
                  match: /inpatient|admission|ward|hospital stay/,
                  icon: "🛏️",
                  description: "Access hospital admission, room allocation and coordinated care during your stay.",
                  color: "from-indigo-500 to-blue-500",
                  bg: "bg-indigo-50 text-indigo-700",
                },
                {
                  match: /emergency|urgent|trauma/,
                  icon: "🚑",
                  description: "Reach the hospital team for urgent assessment and time-sensitive medical attention.",
                  color: "from-rose-500 to-red-500",
                  bg: "bg-rose-50 text-rose-700",
                },
                {
                  match: /specialist|cardiology|neurology|orthop|paediatric|pediatric|gyn|dermatology/,
                  icon: "👨‍⚕️",
                  description: "Connect with clinicians who focus on a specific medical field or condition.",
                  color: "from-sky-500 to-blue-600",
                  bg: "bg-sky-50 text-sky-700",
                },
                {
                  match: /surgery|surgical|operation/,
                  icon: "🏥",
                  description: "Explore surgical assessment and procedure services provided by the hospital team.",
                  color: "from-amber-500 to-orange-500",
                  bg: "bg-amber-50 text-amber-700",
                },
                {
                  match: /dental|dentist|oral/,
                  icon: "🦷",
                  description: "Access dental assessments and oral healthcare from participating providers.",
                  color: "from-cyan-500 to-teal-500",
                  bg: "bg-cyan-50 text-cyan-700",
                },
                {
                  match: /physio|rehabilitation|therapy/,
                  icon: "🧘",
                  description: "Support mobility, recovery and physical function with guided rehabilitation care.",
                  color: "from-emerald-500 to-green-500",
                  bg: "bg-emerald-50 text-emerald-700",
                },
                {
                  match: /maternity|obstetric|pregnan|women/,
                  icon: "🤰",
                  description: "Find pregnancy, maternity and women's health support across care stages.",
                  color: "from-pink-500 to-rose-500",
                  bg: "bg-pink-50 text-pink-700",
                },
                {
                  match: /vaccin|immuni/,
                  icon: "💉",
                  description: "Check participating hospitals for vaccination and immunisation services.",
                  color: "from-fuchsia-500 to-purple-500",
                  bg: "bg-fuchsia-50 text-fuchsia-700",
                },
                {
                  match: /ambulance|transport/,
                  icon: "🚐",
                  description: "Find hospitals listing patient transport and ambulance-related support.",
                  color: "from-orange-500 to-red-500",
                  bg: "bg-orange-50 text-orange-700",
                },
              ];

              const detail = serviceDetails.find((item) => item.match.test(normalized)) || {
                icon: "🏥",
                description: `Explore ${titleCase(service)} options and find participating hospitals that list this service.`,
                color: "from-teal-500 to-cyan-500",
                bg: "bg-teal-50 text-teal-700",
              };

              // Count published hospitals that actually list this service.
              const offeringHospitals = hs.filter((hospital) =>
                (hospital.services || []).some(
                  (item) => String(item).trim().toLowerCase() === normalized,
                ),
              ).length;
              const isAvailable = offeringHospitals > 0;
              const serviceUrl = `/hospitals?service=${encodeURIComponent(service)}`;

              return (
                <article
                  key={service}
                  className="group relative flex h-full min-h-[205px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg"
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${detail.color}`}
                    aria-hidden="true"
                  />

                  <div className="flex items-start justify-between gap-3">
                    <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${detail.bg} text-xl`}>
                      <span aria-hidden="true">{detail.icon}</span>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        isAvailable
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {isAvailable ? "Available" : "Currently unavailable"}
                    </span>
                  </div>

                  <h3 className="mt-3 min-h-[40px] font-display text-sm font-bold leading-snug text-slate-900">
                    {titleCase(service)}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600">
                    {detail.description}
                  </p>

                  <div className="mt-2 text-[11px] font-medium text-slate-500">
                    {offeringHospitals} {offeringHospitals === 1 ? "hospital" : "hospitals"} offering this service
                  </div>

                  <Link
                    to={serviceUrl}
                    aria-disabled={!isAvailable}
                    className={`mt-3 inline-flex w-fit items-center gap-1.5 text-xs font-semibold underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 rounded ${
                      isAvailable
                        ? "text-primary-700 hover:text-primary-900 hover:underline"
                        : "pointer-events-none text-slate-400"
                    }`}
                    onClick={(event) => {
                      if (!isAvailable) event.preventDefault();
                    }}
                  >
                    Explore Service
                    <Icon n="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </article>
              );
            })}
              </div>
            </div>
          </>
        ) : (
          <p className="card">No healthcare services are currently published.</p>
        )}
      </S>

      {/* UPDATED HOW IT WORKS SECTION */}
      <S
        alt
        title="How MedCore Works"
        sub="One connected platform bringing patients, hospitals and healthcare operations together."
      >
        <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
          {[
            {
              number: "01",
              icon: "search",
              title: "Discover & Book",
              description:
                "Patients can easily find hospitals, explore doctors and book appointments through one convenient platform.",
              features: [
                "Find hospitals by location",
                "Explore doctors and specialties",
                "Book appointments online",
              ],
              iconBg: "bg-blue-50 text-blue-700",
              accent: "from-blue-500 to-cyan-500",
            },
            {
              number: "02",
              icon: "building",
              title: "Manage Hospital Operations",
              description:
                "Hospitals can manage their daily activities using a centralised and dedicated workspace.",
              features: [
                "Manage patients and doctors",
                "Coordinate appointments",
                "Manage departments and staff",
              ],
              iconBg: "bg-teal-50 text-teal-700",
              accent: "from-teal-500 to-emerald-500",
            },
            {
              number: "03",
              icon: "shield",
              title: "Centralised Management",
              description:
                "The platform provides secure access, subscription management and organised hospital operations.",
              features: [
                "Manage subscription plans",
                "Role-based access control",
                "Secure hospital workspaces",
              ],
              iconBg: "bg-violet-50 text-violet-700",
              accent: "from-violet-500 to-purple-500",
            },
          ].map((item) => (
            <article
              key={item.number}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary-200 hover:shadow-xl"
            >
              {/* Top Accent */}
              <div
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.accent}`}
                aria-hidden="true"
              />

              {/* Background Number */}
              <span
                className="absolute right-5 top-3 text-6xl font-extrabold text-slate-100 transition-colors duration-300 group-hover:text-primary-50"
                aria-hidden="true"
              >
                {item.number}
              </span>

              {/* Icon */}
              <div
                className={`relative grid h-14 w-14 place-items-center rounded-2xl ${item.iconBg} transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon n={item.icon} className="h-7 w-7" />
              </div>

              {/* Heading and Description */}
              <h3 className="relative mt-5 font-display text-xl font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-2 min-h-[72px] text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>

              {/* Features */}
              <ul className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                {item.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-teal-50 text-teal-700">
                      <Icon n="check" className="h-3.5 w-3.5" />
                    </span>

                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </S>

      {/* WHY MEDCORE */}
      <S alt title="Why MedCore">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7 rounded-2xl border border-primary-100 bg-gradient-to-br from-primary-50 to-teal-50 p-6 md:p-8">
          {[
            ["search", "Easier Hospital Discovery"],
            ["calendar", "Convenient Online Appointment Booking"],
            ["clipboard", "Less Manual Administrative Work"],
            ["network", "Better Coordination Between Departments"],
            ["shield", "Secure Access to Authorised Information Only"],
            ["tag", "Transparent Service and Fee Information"],
          ].map(([ic, b]) => (
            <li key={b} className="flex items-center gap-4">
              <span className="grid place-items-center w-11 h-11 rounded-xl bg-white text-primary-700 shadow-sm ring-1 ring-primary-100 shrink-0">
                <Icon n={ic} />
              </span>

              <span className="font-semibold text-slate-900 leading-snug">
                {b}
              </span>
            </li>
          ))}
        </ul>
      </S>

      {/* HOSPITAL WORKSPACE */}
      <S
        title="Inside the Hospital Workspace"
        sub="Short clips of the teams MedCore supports. Hover or tap a clip to play it."
      >
        <div
          className="fit-grid"
          style={{ "--min": "17rem", "--max": "26rem" }}
        >
          {WS.map(([t, r, d], n) => (
            <figure
              key={t}
              className="card !p-0 overflow-hidden flex flex-col transition-shadow hover:shadow-lift"
            >
              <Clip
                m={workspace[n]}
                mode="hover"
                decorative={false}
                className="aspect-video"
              />

              <figcaption className="p-5">
                <span className="pill bg-primary-50 text-primary-700 ring-1 ring-primary-100">
                  {ROLES[r].label}
                </span>

                <h3 className="mt-2 font-display font-bold text-lg">{t}</h3>

                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  {d}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </S>

      {/* SUBSCRIPTION PLANS */}
      <S
        title="For Hospitals: Subscription Plans"
        sub="Choose the right plan for your hospital and grow with MedCore."
      >
        <PlansSection plans={plans} />

        {/* FINAL CALL TO ACTION */}
        <div className="mt-8 rounded-2xl bg-gradient-to-br from-navy-900 via-primary-800 to-teal-700 text-white p-7 md:p-10 flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight">
              Ready to Bring Your Hospital Onto MedCore?
            </h3>

            <p className="mt-2 text-sky-100">
              Register your hospital or contact our team.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              className="btn !bg-white !text-primary-700 hover:!bg-sky-50 !px-5 !py-3"
              to="/register-hospital"
            >
              Register Your Hospital
            </Link>

            <Link
              className="btn !bg-transparent border border-white/70 hover:!bg-white/10 !px-5 !py-3"
              to="/request-demo"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </S>
    </div>
  );
}
