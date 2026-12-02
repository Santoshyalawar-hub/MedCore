// Public "Subscription Plans" section: four plan cards + a "Compare Plans" table.
// No prices are shown anywhere. Plan data comes from the platform store (editable by the
// owner in Plans & Features); only presentation details (tagline, icon, badge) live here.
import { Link } from "react-router-dom";
import { FEATURE_LABELS } from "../../config/plans.js";
import { Icon } from "./shared.jsx";

const META = {
  starter: { icon: "steth", tagline: "Essential HMS features" },
  professional: {
    icon: "building",
    tagline: "Advanced hospital management",
    popular: true,
  },
  enterprise: {
    icon: "network",
    tagline: "Complete solution for large hospitals",
  },
  custom: {
    icon: "users",
    tagline: "Tailored solution for your needs",
    perks: ["Custom Modules", "Dedicated Support", "Features Chosen For You"],
  },
};

const label = (f) => FEATURE_LABELS[f] || f;

export default function PlansSection({ plans }) {
  // plans = Object.entries(getPlans()) -> [[key, {name, features, custom?}], ...]
  const fixed = plans.filter(([, p]) => !p.custom);
  const allFeatures = Object.keys(FEATURE_LABELS);

  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
        {plans.map(([k, p]) => {
          const m = META[k] || { icon: "layers", tagline: "" };
          const idx = fixed.findIndex(([key]) => key === k);
          const prev = idx > 0 ? fixed[idx - 1][1] : null;
          // Show only what is new vs the previous plan: "Everything in X, plus ..."
          const items = p.custom
            ? m.perks || ["Features chosen and approved for your organisation"]
            : prev
              ? p.features.filter((f) => !prev.features.includes(f)).map(label)
              : p.features.map(label);

          return (
            <div
              key={k}
              data-plan={k}
              className={
                "card relative flex flex-col !p-6 transition-shadow hover:shadow-lift " +
                (m.popular ? "ring-2 ring-primary-600" : "")
              }
            >
              {m.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
                  Most Popular
                </span>
              )}

              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary-50 text-primary-700">
                  <Icon n={m.icon} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold leading-tight">
                    {p.name}
                  </h3>
                  <p className="text-xs text-slate-600">{m.tagline}</p>
                </div>
              </div>

              <ul className="mt-5 flex-1 space-y-2.5 text-sm text-slate-700">
                {prev && (
                  <li className="font-semibold text-slate-900">
                    Everything in {prev.name}, plus
                  </li>
                )}
                {items.map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <Icon
                      n="check"
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal-600"
                    />
                    {t}
                  </li>
                ))}
              </ul>

              {p.custom ? (
                <Link className="btn-o mt-6" to="/request-demo">
                  Contact Sales
                </Link>
              ) : (
                <Link
                  className={(m.popular ? "btn" : "btn-o") + " mt-6"}
                  to={"/register-hospital?plan=" + k}
                >
                  Choose {p.name}
                </Link>
              )}
            </div>
          );
        })}
      </div>

      {/* COMPARE PLANS */}
      <div className="mt-10">
        <h3 className="font-display text-xl font-bold">Compare Plans</h3>
        <p className="text-sm text-slate-600 mb-4">
          See how our plans stack up.
        </p>

        <div
          className="card !p-0 overflow-auto max-h-[22rem]"
          role="region"
          aria-label="Compare plans table, scrollable"
          tabIndex={0}
        >
          <table className="w-full min-w-[640px] text-sm">
            <caption className="sr-only">
              Features included in each subscription plan
            </caption>
            <thead>
              <tr className="text-left">
                <th
                  scope="col"
                  className="sticky left-0 top-0 z-20 bg-slate-50 px-4 py-3 font-semibold"
                >
                  Features
                </th>
                {plans.map(([k, p]) => (
                  <th
                    key={k}
                    scope="col"
                    className="sticky top-0 z-10 bg-slate-50 px-4 py-3 text-center font-semibold"
                  >
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {allFeatures.map((f) => (
                <tr key={f} className="border-t border-slate-200/80">
                  <th
                    scope="row"
                    className="sticky left-0 z-[1] bg-white px-4 py-3 text-left font-medium text-slate-800"
                  >
                    {label(f)}
                  </th>
                  {plans.map(([k, p]) => {
                    const has = (p.features || []).includes(f);
                    return (
                      <td key={k} className="px-4 py-3 text-center">
                        {p.custom ? (
                          <span className="text-xs text-slate-600">
                            Per agreement
                          </span>
                        ) : has ? (
                          <>
                            <Icon
                              n="check"
                              className="mx-auto h-5 w-5 text-teal-600"
                            />
                            <span className="sr-only">Included</span>
                          </>
                        ) : (
                          <>
                            <span aria-hidden="true" className="text-slate-400">
                              —
                            </span>
                            <span className="sr-only">Not included</span>
                          </>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
