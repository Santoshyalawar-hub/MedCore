import { useState, useMemo } from "react";

import { Link } from "react-router-dom";

import * as svc from "../../mocks/service.js";

import { ymd } from "../../shared/utils/index.js";

import { useAuth } from "../../core/auth/AuthContext.jsx";

import { Clip, Photo } from "../../shared/ui/index.jsx";

import { photos } from "../../config/media.js";

export const Wrap = ({ children, narrow }) => (

  <div

    className={

      "mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 " +

      (narrow ? "max-w-2xl" : "max-w-7xl")

    }

  >

    {children}

  </div>

);

export const money = (n) =>

  n == null ? "On request" : "₹" + Number(n).toLocaleString("en-IN");

const IC = {

  search: (

    <>

      <circle cx="11" cy="11" r="7" />

      <path d="m20 20-3.5-3.5" />

    </>

  ),

  calendar: (

    <>

      <rect x="3" y="4" width="18" height="17" rx="2" />

      <path d="M16 2v4M8 2v4M3 10h18" />

    </>

  ),

  users: (

    <>

      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />

      <circle cx="9" cy="7" r="4" />

      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />

    </>

  ),

  shield: (

    <>

      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />

      <path d="m9 12 2 2 4-4" />

    </>

  ),

  clipboard: (

    <>

      <rect x="8" y="2" width="8" height="4" rx="1" />

      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 13h6M9 17h4" />

    </>

  ),

  tag: (

    <>

      <path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z" />

      <circle cx="7" cy="7" r="1" />

    </>

  ),

  activity: <path d="M22 12h-4l-3 9L9 3l-3 9H2" />,

  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,

  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,

  pin: (

    <>

      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" />

      <circle cx="12" cy="10" r="3" />

    </>

  ),

  building: (

    <>

      <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-5h6v5" />

      <path d="M12 8v4M10 10h4" />

    </>

  ),

  layers: (

    <>

      <path d="m12 3 9 5-9 5-9-5z" />

      <path d="m3 13 9 5 9-5" />

    </>

  ),

  network: (

    <>

      <circle cx="12" cy="5" r="2.5" />

      <circle cx="5" cy="19" r="2.5" />

      <circle cx="19" cy="19" r="2.5" />

      <path d="M12 7.5v4M12 11.5l-6 5.5M12 11.5l6 5.5" />

    </>

  ),

  heart: (

    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />

  ),

  steth: (

    <>

      <path d="M5 3v6a4 4 0 0 0 8 0V3M9 13v2a5 5 0 0 0 10 0v-2" />

      <circle cx="19" cy="11" r="2" />

    </>

  ),

  flask: (

    <path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3" />

  ),

  bed: <path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5" />,

  smile: (

    <>

      <circle cx="12" cy="12" r="9" />

      <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9.5h.01M15 9.5h.01" />

    </>

  ),

  play: <path d="M7 4.5v15l12-7.5z" />,

  pause: (

    <>

      <rect x="6" y="4.5" width="4" height="15" rx="1" />

      <rect x="14" y="4.5" width="4" height="15" rx="1" />

    </>

  ),

};

export const Icon = ({ n, className = "w-5 h-5", solid }) => (

  <svg

    viewBox="0 0 24 24"

    className={className}

    fill={solid ? "currentColor" : "none"}

    stroke={solid ? "none" : "currentColor"}

    strokeWidth="1.8"

    strokeLinecap="round"

    strokeLinejoin="round"

    aria-hidden="true"

    focusable="false"

  >

    {IC[n]}

  </svg>

);

export const deptIcon = (d) =>

  /cardi/i.test(d)

    ? "heart"

    : /neuro/i.test(d)

      ? "network"

      : /ortho/i.test(d)

        ? "activity"

        : /paed|pedi/i.test(d)

          ? "smile"

          : /lab|patholog/i.test(d)

            ? "flask"

            : "steth";

export const initials = (s) =>

  String(s || "")

    .replace(/^Dr\.?\s+/i, "")

    .replace(/[^A-Za-z ]/g, "")

    .split(" ")

    .filter(Boolean)

    .slice(0, 2)

    .map((w) => w[0])

    .join("")

    .toUpperCase() || "MC";

// Compact Hospital Card

export function HospitalCard({ h, i = 0, compare, onCompare }) {

  // Match the hospital image by its normalized name.
  const hospitalName = String(h?.name || "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  const matchedPhoto = photos.hospitals.find((photo) => {
    const matchName = String(photo.match || "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");

    return matchName && hospitalName.includes(matchName);
  });

  // Do not assign another named hospital's image when no name matches.
  const ph = matchedPhoto || photos.hospitals[0];
  return (

    <div className="card !p-0 flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">

      {/* Hospital Image */}

      <div className="relative">

        <Photo

          src={ph.src}

          alt={ph.alt}

          className="h-28 sm:h-32 w-full"

        />

        <div

          className="absolute inset-0 bg-gradient-to-t from-navy-900/70 to-transparent"

          aria-hidden="true"

        />

        <span className="pill absolute top-2.5 right-2.5 bg-white/95 text-green-800 shadow-sm text-xs">

          ✔ Listed

        </span>

        <span

          className="absolute left-3 bottom-2.5 grid place-items-center w-9 h-9 rounded-lg bg-white text-primary-700 font-display font-bold text-xs shadow-md"

          aria-hidden="true"

        >

          {initials(h.name)}

        </span>

      </div>

      {/* Hospital Details */}

      <div className="flex flex-col flex-1 p-4">

        <h3 className="font-display font-bold text-base leading-snug text-slate-900 line-clamp-1">

          {h.name}

        </h3>

        <p className="text-xs text-slate-600 mt-1 flex items-center gap-1">

          <Icon n="pin" className="w-3.5 h-3.5 text-slate-400 shrink-0" />

          <span className="line-clamp-1">

            {h.type} · {h.city}, {h.state}

          </span>

        </p>

        <p className="text-xs mt-2.5 line-clamp-2 leading-relaxed text-slate-700">

          {h.description || "Profile details coming soon."}

        </p>

        {/* Specialties */}

        <div className="flex flex-wrap gap-1.5 mt-2.5">

          {(h.specialties || []).slice(0, 3).map((s) => (

            <span

              key={s}

              className="pill bg-primary-50 text-primary-700 ring-1 ring-primary-100 text-xs"

            >

              {s}

            </span>

          ))}

        </div>

        <p className="text-[11px] text-slate-500 mt-2.5 mb-3">

          {h.doctorCount} doctor(s) bookable · Verified reviews: none yet

        </p>

        {/* Card Actions */}

        <div className="mt-auto pt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100">

          <Link

            className="btn !px-3 !py-2 !text-xs"

            to={"/hospitals/" + h.slug}

          >

            View & book

          </Link>

          {onCompare && (

            <label className="text-xs flex gap-1.5 items-center text-slate-700 cursor-pointer">

              <input

                type="checkbox"

                checked={!!compare}

                onChange={onCompare}

              />

              Compare

            </label>

          )}

        </div>

      </div>

    </div>

  );

}

// Full-width hero artwork: the supplied banner image already contains its
// breadcrumb, title, description, feature badges, medical imagery and waves.
export function PageHeroArtwork({ image, alt, label }) {
  return (
    <section className="mc-page-hero-artwork" aria-label={label || alt}>
      <img
        src={image}
        alt={alt || ""}
        className="mc-page-hero-artwork__image"
        fetchPriority="high"
        decoding="async"
      />
    </section>
  );
}

// Compact page banner

export function PageHero({ m, title, sub, crumb, actions, features = [], image, imageAlt, imagePosition = "right center", imageFit = "contain", imageCanvas = false }) {
  return (
    <section className={`mc-page-hero relative isolate overflow-hidden text-white${imageCanvas ? " mc-page-hero--full-canvas" : ""}`}>
      <div className="mc-page-hero__base" aria-hidden="true" />
      {image && (
        <div className="mc-page-hero__visual" aria-hidden="true">
          <img
            src={image}
            alt=""
            className="mc-page-hero__image"
            style={{ "--mc-page-hero-image-position": imagePosition, objectFit: imageFit }}
            fetchPriority="high"
            decoding="async"
          />
        </div>
      )}
      <div className="mc-page-hero__blend" aria-hidden="true" />
      <div className="mc-page-hero__waves" aria-hidden="true" />
      <div className="mc-page-hero__content">
        <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-sky-100/95 mb-3">
          <ol className="flex items-center gap-2">
            <li>
              <Link className="hover:underline underline-offset-4" to="/">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-white">
              {crumb || title}
            </li>
          </ol>
        </nav>
        <h1 className="font-display font-extrabold tracking-tight text-3xl md:text-[44px] md:leading-tight motion-safe:animate-rise max-w-2xl">
          {title}
        </h1>
        {sub && (
          <p className="mt-3 max-w-2xl text-slate-100 text-base md:text-xl leading-relaxed">
            {sub}
          </p>
        )}
        {features.length > 0 && (
          <div className="mc-page-hero__features mt-5 md:mt-6 flex flex-wrap gap-2.5 sm:gap-3">
            {features.map(({ label, icon = "check" }) => (
              <span key={label} className="mc-page-hero__feature">
                <span className="mc-page-hero__feature-icon">
                  <Icon n={icon} className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                </span>
                <span>{label}</span>
              </span>
            ))}
          </div>
        )}
        {actions && <div className="mt-4 md:mt-5 flex flex-wrap gap-3">{actions}</div>}
      </div>
      <span className="mc-page-hero__glow" aria-hidden="true" />
    </section>
  );
}

export function SlotPicker({ slug, doctorId, value, onChange }) {

  const today = ymd(new Date()),

    max = ymd(new Date(Date.now() + 60 * 864e5));

  const [date, setDate] = useState(value?.date || today);

  const slots = useMemo(() => {

    try {

      return svc.getSlots(slug, doctorId, date);

    } catch {

      return [];

    }

  }, [slug, doctorId, date, value]);

  return (

    <div className="space-y-3">

      <div>

        <label className="lbl" htmlFor="sp-date">

          Date

        </label>

        <input

          id="sp-date"

          type="date"

          className="input max-w-xs"

          min={today}

          max={max}

          value={date}

          onChange={(e) => {

            setDate(e.target.value);

            onChange(null);

          }}

        />

      </div>

      {!slots.length ? (

        <p className="text-sm text-slate-600">

          The doctor does not consult on this day. Try another date.

        </p>

      ) : (

        <div

          className="grid grid-cols-3 sm:grid-cols-5 gap-2"

          role="group"

          aria-label="Available slots"

        >

          {slots.map((s) => (

            <button

              type="button"

              key={s.time}

              disabled={!s.free}

              onClick={() => onChange({ date, time: s.time })}

              className={

                "rounded-lg border py-2 text-sm " +

                (value?.date === date && value?.time === s.time

                  ? "bg-primary-600 text-white"

                  : "bg-white hover:bg-primary-50 disabled:bg-slate-100 disabled:text-slate-400 disabled:line-through")

              }

            >

              {s.time}

            </button>

          ))}

        </div>

      )}

    </div>

  );

}

export function PatientAuth({ start = "login", onDone }) {

  const { login } = useAuth();

  const [tab, setTab] = useState(start);

  const [v, setV] = useState({

    name: "",

    email: "",

    phone: "",

    password: "",

  });

  const [er, setEr] = useState("");

  const f = (k, l, t = "text") => (

    <div key={k}>

      <label className="lbl">{l}</label>

      <input

        className="input"

        type={t}

        value={v[k]}

        onChange={(e) => setV({ ...v, [k]: e.target.value })}

        autoComplete={k === "password" ? "current-password" : k}

      />

    </div>

  );

  const submit = (e) => {

    e.preventDefault();

    try {

      if (tab === "register") svc.registerPatient(v);

      onDone?.(login(v.email, v.password));

    } catch (x) {

      setEr(x.message);

    }

  };

  return (

    <form onSubmit={submit} className="card space-y-3 max-w-md" noValidate>

      <div className="flex gap-2">

        {[

          ["login", "Sign in"],

          ["register", "Create patient account"],

        ].map(([k, l]) => (

          <button

            type="button"

            key={k}

            onClick={() => {

              setTab(k);

              setEr("");

            }}

            className={

              "px-3 py-1.5 rounded-lg text-sm font-medium " +

              (tab === k ? "bg-primary-600 text-white" : "bg-slate-100")

            }

          >

            {l}

          </button>

        ))}

      </div>

      {tab === "register" && (

        <>

          {f("name", "Full name")}

          {f("phone", "Mobile (10 digits)", "tel")}

        </>

      )}

      {f("email", "Email", "email")}

      {f("password", "Password", "password")}

      {er && (

        <p className="err" role="alert">

          {er}

        </p>

      )}

      <button className="btn w-full">

        {tab === "login" ? "Sign in" : "Create account & continue"}

      </button>

    </form>

  );

}
