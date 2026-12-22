"use client";

import { FormEvent, useState } from "react";

const businessAreas = [
  "Operations and workflows",
  "Sales and marketing",
  "Customer support",
  "Finance and administration",
  "IT and knowledge management",
] as const;

const useCases: Record<(typeof businessAreas)[number], string> = {
  "Operations and workflows":
    "Start with a repetitive handoff: classify incoming requests, extract details from documents, or make standard operating procedures easier to search.",
  "Sales and marketing":
    "Start with research and drafting: summarize account context, prepare first-draft outreach, or organize inbound leads for human follow-up.",
  "Customer support":
    "Start with agent assistance: retrieve approved answers, summarize conversations, or draft responses for a person to review.",
  "Finance and administration":
    "Start with document assistance: extract invoice or form details and route exceptions for human approval.",
  "IT and knowledge management":
    "Start with internal knowledge: help staff find approved documentation or summarize and classify support requests.",
};

const riskGuidance: Record<string, string> = {
  general:
    "Use approved information sources and have a person review outputs before relying on them.",
  internal:
    "Set access controls and retention rules before using internal business information.",
  sensitive:
    "Begin with a privacy and security review. Keep sensitive data out of public AI tools until safeguards are approved.",
};

export default function AIOpportunityAssessment() {
  const [businessArea, setBusinessArea] = useState("");
  const [workFrequency, setWorkFrequency] = useState("");
  const [dataReadiness, setDataReadiness] = useState("");
  const [rolloutStage, setRolloutStage] = useState("");
  const [informationRisk, setInformationRisk] = useState("");
  const [showResult, setShowResult] = useState(false);

  const opportunityScore = Math.round(
    (((Number(workFrequency) + Number(dataReadiness) + Number(rolloutStage)) /
      7) *
      100),
  );

  const handleAssessment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setShowResult(true);
  };

  return (
    <section
      id="ai-fit"
      aria-labelledby="ai-fit-heading"
      className="bg-[#FAF9F6] border border-[#B87333]/30 p-6 md:p-10"
    >
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-700 mb-3">
        Where does AI fit in your business?
      </p>
      <h2
        id="ai-fit-heading"
        className="text-3xl font-bold tracking-tight text-neutral-900 mb-3"
      >
        Find a practical place to start
      </h2>
      <p className="text-sm leading-relaxed text-gray-600 mb-8 max-w-3xl">
        Answer five quick questions for an initial opportunity snapshot. This
        directional self-assessment runs in your browser and does not send or
        save your answers.
      </p>

      <form onSubmit={handleAssessment} className="space-y-5">
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="ai-fit-area"
              className="block text-sm font-medium text-neutral-800 mb-2"
            >
              Which area would you like to improve?
            </label>
            <select
              id="ai-fit-area"
              required
              value={businessArea}
              onChange={(event) => {
                setBusinessArea(event.target.value);
                setShowResult(false);
              }}
              className="w-full p-3 border border-gray-300 bg-white text-sm focus:border-amber-700 focus:outline-none"
            >
              <option value="">Choose a business area...</option>
              {businessAreas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="ai-fit-frequency"
              className="block text-sm font-medium text-neutral-800 mb-2"
            >
              How often does the task repeat?
            </label>
            <select
              id="ai-fit-frequency"
              required
              value={workFrequency}
              onChange={(event) => {
                setWorkFrequency(event.target.value);
                setShowResult(false);
              }}
              className="w-full p-3 border border-gray-300 bg-white text-sm focus:border-amber-700 focus:outline-none"
            >
              <option value="">Choose frequency...</option>
              <option value="0">Occasionally</option>
              <option value="1">Weekly</option>
              <option value="2">Daily</option>
              <option value="3">Many times each day</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="ai-fit-data"
              className="block text-sm font-medium text-neutral-800 mb-2"
            >
              How ready is the information this task uses?
            </label>
            <select
              id="ai-fit-data"
              required
              value={dataReadiness}
              onChange={(event) => {
                setDataReadiness(event.target.value);
                setShowResult(false);
              }}
              className="w-full p-3 border border-gray-300 bg-white text-sm focus:border-amber-700 focus:outline-none"
            >
              <option value="">Choose data readiness...</option>
              <option value="0">Mostly paper or scattered across systems</option>
              <option value="1">Some information is digital and organized</option>
              <option value="2">Information is digital and consistently managed</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="ai-fit-stage"
              className="block text-sm font-medium text-neutral-800 mb-2"
            >
              What is your next step?
            </label>
            <select
              id="ai-fit-stage"
              required
              value={rolloutStage}
              onChange={(event) => {
                setRolloutStage(event.target.value);
                setShowResult(false);
              }}
              className="w-full p-3 border border-gray-300 bg-white text-sm focus:border-amber-700 focus:outline-none"
            >
              <option value="">Choose a goal...</option>
              <option value="0">Explore possible applications</option>
              <option value="1">Run a limited, measured pilot</option>
              <option value="2">Scale a use case that is already proven</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="ai-fit-risk"
            className="block text-sm font-medium text-neutral-800 mb-2"
          >
            What kind of information is involved?
          </label>
          <select
            id="ai-fit-risk"
            required
            value={informationRisk}
            onChange={(event) => {
              setInformationRisk(event.target.value);
              setShowResult(false);
            }}
            className="w-full p-3 border border-gray-300 bg-white text-sm focus:border-amber-700 focus:outline-none"
          >
            <option value="">Choose the closest fit...</option>
            <option value="general">Public or non-sensitive information</option>
            <option value="internal">Internal business information</option>
            <option value="sensitive">
              Customer, personal, financial, or regulated information
            </option>
          </select>
        </div>

        <button
          type="submit"
          className="bg-neutral-900 text-white px-7 py-4 font-bold uppercase tracking-widest text-xs hover:bg-neutral-700 transition"
        >
          Show my opportunity snapshot
        </button>
      </form>

      {showResult && (
        <div
          role="status"
          aria-live="polite"
          className="mt-8 border-t border-[#B87333]/30 pt-7"
        >
          <div className="grid md:grid-cols-[auto_1fr] gap-6 items-start">
            <div className="bg-neutral-900 text-white p-5 text-center min-w-36">
              <p className="text-4xl font-light">{opportunityScore}</p>
              <p className="text-[10px] uppercase tracking-widest text-amber-300 mt-1">
                Opportunity signal / 100
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-amber-700 mb-2">
                Suggested starting point · {businessArea}
              </p>
              <p className="text-sm leading-relaxed text-neutral-700">
                {useCases[businessArea as (typeof businessAreas)[number]]}
              </p>
              <p className="text-sm leading-relaxed text-neutral-700 mt-3">
                <strong>Guardrail:</strong> {riskGuidance[informationRisk]}
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-5">
            The score is a simple planning signal based on task frequency,
            information readiness, and rollout stage—not an audit, forecast, or
            substitute for a security review.
          </p>
          <a
            href="#audit"
            className="inline-block mt-5 text-sm font-bold text-amber-800 underline underline-offset-4"
          >
            Discuss this opportunity with Brownstone
          </a>
        </div>
      )}
    </section>
  );
}
