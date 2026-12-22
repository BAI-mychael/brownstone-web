"use client";

import { useState } from "react";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

const assumptions = [
  {
    key: "teamSize",
    label: "People using the workflow",
    placeholder: "e.g. 8",
    step: "1",
  },
  {
    key: "hoursSaved",
    label: "Hours saved per person each week",
    placeholder: "e.g. 2",
    step: "0.5",
  },
  {
    key: "hourlyCost",
    label: "Estimated hourly labor cost",
    placeholder: "e.g. 40",
    step: "1",
  },
  {
    key: "monthlyTools",
    label: "Monthly AI/software cost",
    placeholder: "e.g. 250",
    step: "1",
  },
  {
    key: "implementationCost",
    label: "One-time implementation cost",
    placeholder: "e.g. 2,000",
    step: "1",
  },
] as const;

type AssumptionKey = (typeof assumptions)[number]["key"];
type Assumptions = Record<AssumptionKey, string>;

export default function AIRoiCalculator() {
  const [values, setValues] = useState<Assumptions>({
    teamSize: "",
    hoursSaved: "",
    hourlyCost: "",
    monthlyTools: "",
    implementationCost: "",
  });

  const hasCoreInputs =
    Number(values.teamSize) > 0 &&
    Number(values.hoursSaved) > 0 &&
    Number(values.hourlyCost) > 0;
  const annualCapacityValue = hasCoreInputs
    ? Number(values.teamSize) *
      Number(values.hoursSaved) *
      Number(values.hourlyCost) *
      52
    : 0;
  const firstYearCost =
    Number(values.monthlyTools || 0) * 12 +
    Number(values.implementationCost || 0);
  const firstYearNetValue = annualCapacityValue - firstYearCost;
  const firstYearRoi =
    firstYearCost > 0
      ? (firstYearNetValue / firstYearCost) * 100
      : null;

  return (
    <section
      aria-labelledby="ai-roi-heading"
      className="bg-white border border-gray-200 p-6 md:p-10"
    >
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-700 mb-3">
        Put your assumptions to work
      </p>
      <h2
        id="ai-roi-heading"
        className="text-3xl font-bold tracking-tight text-neutral-900 mb-3"
      >
        AI ROI Estimator
      </h2>
      <p className="text-sm leading-relaxed text-gray-600 mb-8 max-w-3xl">
        Estimate the first-year value of time your team could reclaim. Enter
        your own assumptions; this is an opportunity estimate, not a promise of
        savings or business results.
      </p>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="grid sm:grid-cols-2 gap-5">
          {assumptions.map((assumption) => (
            <div key={assumption.key}>
              <label
                htmlFor={`roi-${assumption.key}`}
                className="block text-sm font-medium text-neutral-800 mb-2"
              >
                {assumption.label}
              </label>
              <input
                id={`roi-${assumption.key}`}
                type="number"
                min="0"
                step={assumption.step}
                inputMode="decimal"
                value={values[assumption.key]}
                onChange={(event) =>
                  setValues((current) => ({
                    ...current,
                    [assumption.key]: event.target.value,
                  }))
                }
                placeholder={assumption.placeholder}
                className="w-full p-3 border border-gray-300 bg-gray-50 text-sm focus:border-amber-700 focus:outline-none"
              />
            </div>
          ))}
        </div>

        <div
          aria-live="polite"
          className="bg-neutral-900 text-white p-6 md:p-8 flex flex-col justify-center"
        >
          {hasCoreInputs ? (
            <>
              <p className="text-xs uppercase tracking-[0.2em] text-amber-400 mb-2">
                Estimated annual value of reclaimed capacity
              </p>
              <p className="text-4xl md:text-5xl font-light mb-6">
                {formatCurrency(annualCapacityValue)}
              </p>
              <div className="grid sm:grid-cols-2 gap-4 border-t border-white/20 pt-5">
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400">
                    Estimated first-year cost
                  </p>
                  <p className="text-xl mt-1">{formatCurrency(firstYearCost)}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400">
                    Net capacity value, year one
                  </p>
                  <p className="text-xl mt-1">
                    {formatCurrency(firstYearNetValue)}
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-300 mt-5">
                {firstYearRoi === null
                  ? "Add a software or implementation cost to estimate ROI."
                  : `Estimated first-year ROI: ${firstYearRoi.toFixed(0)}%`}
              </p>
            </>
          ) : (
            <p className="text-gray-300 leading-relaxed">
              Add the team size, weekly time savings, and hourly labor cost to
              see an estimate. Your inputs stay in this browser and aren&apos;t
              submitted.
            </p>
          )}
        </div>
      </div>

      <p className="text-xs text-gray-500 mt-5">
        Time value is calculated as people × hours saved per week × hourly labor
        cost × 52 weeks. It represents potential capacity value, not guaranteed
        cash savings.
      </p>
    </section>
  );
}
