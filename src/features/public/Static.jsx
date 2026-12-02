import { Link } from "react-router-dom";
import { Wrap, PageHero, Icon, deptIcon } from "./shared.jsx";
import * as svc from "../../mocks/service.js";
import { useState } from "react";
import { Photo } from "../../shared/ui/index.jsx";
import { pages, photos } from "../../config/media.js";
const Page = ({ t, children }) => (
  <Wrap narrow>
    <h1 className="text-2xl font-bold mb-4">{t}</h1>
    <div className="space-y-3 text-slate-700">{children}</div>
  </Wrap>
);
const Chip = ({ to, ic, children }) => (
  <Link
    to={to}
    className="group inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-primary-600 hover:bg-primary-50 hover:text-primary-700"
  >
    <span className="grid place-items-center w-8 h-8 rounded-full bg-primary-50 text-primary-700 group-hover:bg-white">
      <Icon n={ic} className="w-4 h-4" />
    </span>
    {children}
  </Link>
);
export const Services = () => {
  const hs = svc.listHospitals();
  const sp = [...new Set(hs.flatMap((h) => h.specialties))],
    sv = [...new Set(hs.flatMap((h) => h.services))];
  return (
    <>
      <PageHero
        m={pages.services}
        image="/images/pages/specialties-hero-photo.png"
        imageAlt="A diverse team of medical specialists"
        title="Specialties & Services"
        sub="Published by participating hospitals — nothing is listed unless a hospital offers it."
        features={[
          { label: "Expert Specialists", icon: "users" },
          { label: "Comprehensive Care", icon: "heart" },
          { label: "Trusted Service", icon: "shield" },
        ]}
      />
      <Wrap>
        <div className="grid lg:grid-cols-2 gap-5">
          <section className="card">
            <h2 className="font-display font-bold text-lg mb-3 flex items-center gap-2">
              <Icon n="steth" className="w-5 h-5 text-teal-600" />
              Specialties
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {sp.map((s) => (
                <Chip
                  key={s}
                  to={"/hospitals?specialty=" + encodeURIComponent(s)}
                  ic={deptIcon(s)}
                >
                  {s}
                </Chip>
              ))}
              {!sp.length && <span>None published yet.</span>}
            </div>
          </section>
          <section className="card">
            <h2 className="font-display font-bold text-lg mb-3 flex items-center gap-2">
              <Icon n="clipboard" className="w-5 h-5 text-teal-600" />
              Services
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {sv.map((s) => (
                <Chip
                  key={s}
                  to={"/hospitals?service=" + encodeURIComponent(s)}
                  ic="check"
                >
                  {s}
                </Chip>
              ))}
              {!sv.length && <span>None published yet.</span>}
            </div>
          </section>
        </div>
      </Wrap>
    </>
  );
};
const HOW = [
  [
    "For Patients",
    "Search hospitals by location, specialty or service → compare → choose a doctor and a free slot → sign in or create an account → confirm. Track, and cancel up to 2 hours before, from your dashboard.",
    "search",
  ],
  [
    "For Hospitals",
    "Register → verify your email → the platform team reviews and activates your subscription → you receive a secure activation link → complete the setup wizard → invite staff → publish your profile.",
    "building",
  ],
  [
    "For the Platform Owner",
    "Reviews applications, manages plans, prices and features, and monitors hospitals. Hospital medical records stay inside each hospital's own workspace.",
    "shield",
  ],
];
export const HowItWorks = () => (
  <>
    <PageHero
      m={pages.howItWorks}
      image="/images/pages/how-it-works-hero-photo.png"
      imageAlt="Doctor consulting with a patient"
      title="How It Works"
      sub="Three roles, one platform: patients, hospitals and the platform owner."
      features={[
        { label: "Simple Steps", icon: "layers" },
        { label: "Easy Booking", icon: "calendar" },
        { label: "Better Care", icon: "heart" },
      ]}
    />
    <Wrap narrow>
      <ol className="relative space-y-6 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-px before:bg-primary-200">
        {HOW.map(([t, d, ic], i) => (
          <li key={t} className="relative pl-14">
            <span className="absolute left-0 top-0 grid place-items-center w-10 h-10 rounded-full bg-primary-600 text-white font-display font-bold ring-4 ring-slate-50">
              {i + 1}
            </span>
            <div className="card !p-0 overflow-hidden sm:flex">
              <Photo
                src={photos.timeline[i].src}
                alt={photos.timeline[i].alt}
                className="h-36 sm:h-auto sm:w-44 shrink-0"
              />
              <div className="p-5">
                <h2 className="font-display font-bold text-lg flex items-center gap-2">
                  <Icon n={ic} className="w-5 h-5 text-teal-600" />
                  {t}
                </h2>
                <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">
                  {d}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Wrap>
  </>
);
export const About = () => (
  <>
    <PageHero
      m={pages.about}
      image="/images/pages/about-hero-photo.png"
      imageAlt="A diverse team of medical professionals"
      features={[
        { label: "Trusted Platform", icon: "shield" },
        { label: "Patient Centric", icon: "users" },
        { label: "Healthcare Innovation", icon: "heart" },
      ]}
      title="About Us"
      sub="A multi-tenant hospital management platform with a public hospital-discovery website."
    />
    <Wrap>
      <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-center">
        <Photo
          src={photos.team.src}
          alt={photos.team.alt}
          className="aspect-[4/3] rounded-2xl shadow-card"
        />
        <div className="space-y-3 text-slate-700 leading-relaxed">
          <p>
            MedCore is a multi-tenant hospital management platform with a public
            hospital-discovery website. Each hospital operates in its own
            isolated workspace with role-based access for staff, while patients
            discover hospitals and book appointments online.
          </p>
        </div>
      </div>
    </Wrap>
  </>
);
export const Contact = () => {
  const [d, setD] = useState(false);
  return (
    <>
      <PageHero
        m={pages.contact}
        image="/images/pages/contact-hero-photo.png"
        imageAlt="A healthcare receptionist assisting a patient"
        features={[
          { label: "Send a Query", icon: "search" },
          { label: "Get Support", icon: "users" },
          { label: "Quick Response", icon: "calendar" },
        ]}
        title="Contact & Support"
        sub="Platform enquiries are welcome. Please do not share medical details here."
      />
      <Wrap>
        <div className="grid md:grid-cols-2 gap-6 md:gap-10 items-start">
          <div className="space-y-3 text-slate-700">
            <p>
              For platform enquiries use the form below. Hospital-specific
              questions should be sent to the hospital via its profile page. Do
              not share medical details here.
            </p>
            {d ? (
              <p className="text-green-700">
                ✔ Thanks — we will get back to you.
              </p>
            ) : (
              <form
                className="card space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  const f = Object.fromEntries(new FormData(e.target));
                  svc.requestDemo({
                    name: f.name,
                    org: "Enquiry",
                    email: f.email,
                    phone: f.phone || "0000000000",
                    preference: f.message,
                    consent: true,
                  });
                  setD(true);
                }}
              >
                <input
                  name="name"
                  required
                  className="input"
                  placeholder="Name"
                  aria-label="Name"
                />
                <input
                  name="email"
                  type="email"
                  required
                  className="input"
                  placeholder="Email"
                  aria-label="Email"
                />
                <input
                  name="phone"
                  pattern="\d{10}"
                  className="input"
                  placeholder="Phone (10 digits, optional)"
                  aria-label="Phone"
                />
                <textarea
                  name="message"
                  required
                  minLength="10"
                  className="input"
                  rows="4"
                  placeholder="How can we help?"
                  aria-label="Message"
                />
                <button className="btn">Send</button>
              </form>
            )}
          </div>
          <Photo
            src={photos.reception.src}
            alt={photos.reception.alt}
            className="aspect-[4/3] rounded-2xl shadow-card md:sticky md:top-24"
          />
        </div>
      </Wrap>
    </>
  );
};
export const Privacy = () => (
  <Page t="Privacy Policy">
    <p>
      Please contact the hospital or MedCore support for information about
      privacy practices and how your information is handled.
    </p>
  </Page>
);
export const Terms = () => (
  <Page t="Terms of Service">
    <p>
      Please contact MedCore support for information about the terms that apply
      to your use of this service.
    </p>
  </Page>
);
export const Faq = () => (
  <Page t="Booking Guidance & FAQ">
    <p>
      <b>Do I need an account?</b> Yes — to confirm a booking you sign in or
      create a patient account.
    </p>
    <p>
      <b>Is my appointment confirmed instantly?</b> It depends on the hospital:
      some confirm automatically, others approve requests.
    </p>
    <p>
      <b>Can I cancel?</b> Yes, up to 2 hours before the appointment, from your
      dashboard.
    </p>
    <p>
      <b>Is this for emergencies?</b> No. In an emergency call your local
      emergency number.
    </p>
  </Page>
);
