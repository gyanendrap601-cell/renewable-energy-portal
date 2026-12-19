
import { useMemo, useState, useEffect } from "react";
import {
  Sun,
  Zap,
  Leaf,
  MapPin,
  Home,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  PanelsTopLeft,
  Save,
} from "lucide-react";

import { getHouseholds, addEnergyRecord } from "../lib/api";

const panelTypes = {
  TOPCon: {
    efficiency: "High",
    description:
      "High efficiency and strong performance in limited roof space.",
    bestFor: "Maximum efficiency",
  },
  "Mono PERC": {
    efficiency: "High",
    description:
      "A balanced option with good efficiency and established technology.",
    bestFor: "Balanced performance",
  },
  Polycrystalline: {
    efficiency: "Moderate",
    description:
      "A budget-oriented option, generally requiring more roof space.",
    bestFor: "Lower initial budget",
  },
  Bifacial: {
    efficiency: "High",
    description:
      "Can generate additional electricity from reflected light on the rear side when installed appropriately.",
    bestFor: "Suitable reflective installations",
  },
};

const panelComparisons = [
  { name: "Mono PERC", efficiency: "High", price: "Moderate" },
  { name: "TOPCon", efficiency: "Very high", price: "Higher" },
  { name: "Polycrystalline", efficiency: "Moderate", price: "Lower" },
  { name: "Bifacial", efficiency: "High*", price: "Higher" },
];

export default function SolarAdvisor() {
  const [city, setCity] = useState("Bengaluru");
  const [monthlyUnits, setMonthlyUnits] = useState(300);
  const [roofArea, setRoofArea] = useState(50);
  const [priority, setPriority] = useState("both");
  const [powerCuts, setPowerCuts] = useState("rare");
  const [submitted, setSubmitted] = useState(false);

  // Database states
  const [households, setHouseholds] = useState([]);
  const [selectedHouseholdId, setSelectedHouseholdId] = useState("");
  const [loadingHouseholds, setLoadingHouseholds] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState(false);

  // Load households from backend
  useEffect(() => {
    const loadHouseholds = async () => {
      try {
        const data = await getHouseholds();
        setHouseholds(data);

        if (data.length > 0) {
          setSelectedHouseholdId(String(data[0].id));
        }
      } catch (error) {
        console.error("Failed to load households:", error);
        setSaveMessage("Could not load households. Check your backend connection.");
        setSaveError(true);
      } finally {
        setLoadingHouseholds(false);
      }
    };

    loadHouseholds();
  }, []);

  const recommendation = useMemo(() => {
    const monthly = Math.max(0, Number(monthlyUnits) || 0);
    const roof = Math.max(0, Number(roofArea) || 0);

    const annualYieldPerKW = 4.5 * 365 * 0.8;
    const requiredCapacity = (monthly * 12) / annualYieldPerKW;
    const roofCapacity = roof / 10;

    const panelCapacity = 0.55;
    const possiblePanels = Math.floor(roofCapacity / panelCapacity);
    const requiredPanels = Math.ceil(requiredCapacity / panelCapacity);

    const panels = Math.max(
      0,
      Math.min(requiredPanels, possiblePanels)
    );

    const capacity = panels * panelCapacity;
    const annualGeneration = capacity * annualYieldPerKW;
    const annualConsumption = monthly * 12;

    const usableGeneration = Math.min(
      annualGeneration,
      annualConsumption
    );

    let panelType = "Mono PERC";

    if (priority === "price") {
      panelType = "Polycrystalline";
    } else if (priority === "efficiency") {
      panelType = "TOPCon";
    }

    let systemType = "On-grid";
    let costPerKW = 55000;

    if (powerCuts === "sometimes" || powerCuts === "frequent") {
      systemType = "Hybrid";
      costPerKW = 85000;
    }

    const installationCost = capacity * costPerKW;
    const annualSavings = usableGeneration * 7;

    const payback =
      annualSavings > 0 ? installationCost / annualSavings : 0;

    const carbonReduction = annualGeneration * 0.82;

    return {
      panelType,
      systemType,
      panels,
      capacity,
      annualGeneration,
      annualSavings,
      installationCost,
      payback,
      carbonReduction,
      roofLimited: roofCapacity < requiredCapacity,
      usableGeneration,
    };
  }, [monthlyUnits, roofArea, priority, powerCuts]);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setSaveMessage("");
  };

  // Save recommendation in Supabase through FastAPI
  const handleSaveRecommendation = async () => {
    if (!selectedHouseholdId) {
      setSaveMessage("Please select a household first.");
      setSaveError(true);
      return;
    }

    if (recommendation.capacity <= 0) {
      setSaveMessage("A valid system capacity is required before saving.");
      setSaveError(true);
      return;
    }

    try {
      setSaving(true);
      setSaveMessage("");
      setSaveError(false);

      const currentMonth = new Date().toLocaleString("en-IN", {
        month: "long",
        year: "numeric",
      });

      await addEnergyRecord({
        household_id: Number(selectedHouseholdId),
        month: currentMonth,
        energy_generated: Number(
          (recommendation.annualGeneration / 12).toFixed(2)
        ),
        money_saved: Number(
          (recommendation.annualSavings / 12).toFixed(2)
        ),
        carbon_reduced: Number(
          (recommendation.carbonReduction / 12).toFixed(2)
        ),
      });

      setSaveMessage(
        "Solar recommendation saved successfully in the database!"
      );
      setSaveError(false);
    } catch (error) {
      console.error("Error saving recommendation:", error);

      setSaveMessage(
        error.response?.data?.detail ||
          "Failed to save recommendation. Please check your backend."
      );
      setSaveError(true);
    } finally {
      setSaving(false);
    }
  };

  const result = recommendation;
  const selectedPanel = panelTypes[result.panelType];

  return (
    <section
      id="solar-advisor"
      className="bg-[#f8faf9] px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800">
            <Sun size={17} />
            Smart Solar Advisor
          </div>

          <h2 className="text-3xl font-bold leading-tight text-[#123524] sm:text-5xl">
            Find the right solar system
            <span className="text-emerald-600"> for your home.</span>
          </h2>

          <p className="mt-5 leading-7 text-gray-600">
            Answer five simple questions and get an indicative solar
            recommendation based on your electricity usage, roof space
            and requirements.
          </p>
        </div>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-2">
          {/* Questionnaire */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm sm:p-9"
          >
            <h3 className="text-2xl font-bold text-[#123524]">
              Tell us about your property
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Complete these details to generate your recommendation.
            </p>

            <div className="mt-8 space-y-6">
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <MapPin size={17} />
                  1. Which city are you in?
                </label>

                <input
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Enter your city"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <Zap size={17} />
                  2. Monthly electricity consumption (units)
                </label>

                <input
                  required
                  type="number"
                  min="1"
                  value={monthlyUnits}
                  onChange={(e) => setMonthlyUnits(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <Home size={17} />
                  3. Available rooftop area (m²)
                </label>

                <input
                  required
                  type="number"
                  min="1"
                  value={roofArea}
                  onChange={(e) => setRoofArea(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="mb-3 block text-sm font-semibold text-gray-700">
                  4. What is your main priority?
                </label>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    { value: "price", label: "Lower Price" },
                    { value: "efficiency", label: "Efficiency" },
                    { value: "both", label: "Both" },
                  ].map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setPriority(item.value)}
                      className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                        priority === item.value
                          ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                          : "border-gray-200 text-gray-600 hover:border-emerald-300"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-3 block text-sm font-semibold text-gray-700">
                  5. How frequent are power cuts in your area?
                </label>

                <div className="space-y-3">
                  {[
                    { value: "rare", label: "Rarely or never" },
                    { value: "sometimes", label: "Sometimes" },
                    { value: "frequent", label: "Frequently" },
                  ].map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setPowerCuts(item.value)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                        powerCuts === item.value
                          ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                          : "border-gray-200 text-gray-600 hover:border-emerald-300"
                      }`}
                    >
                      {item.label}

                      {powerCuts === item.value && (
                        <CheckCircle2 size={18} />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Select database household */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  6. Select household to save this recommendation
                </label>

                <select
                  value={selectedHouseholdId}
                  onChange={(e) => setSelectedHouseholdId(e.target.value)}
                  disabled={loadingHouseholds || households.length === 0}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-emerald-500 disabled:bg-gray-100"
                >
                  <option value="">
                    {loadingHouseholds
                      ? "Loading households..."
                      : households.length === 0
                        ? "No households registered"
                        : "Select a household"}
                  </option>

                  {households.map((household) => (
                    <option key={household.id} value={household.id}>
                      {household.household_name} (ID: {household.id})
                    </option>
                  ))}
                </select>

                {households.length === 0 && !loadingHouseholds && (
                  <p className="mt-2 text-xs text-amber-600">
                    Register a household in the Community Dashboard first.
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="mt-9 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-4 font-semibold text-white transition hover:bg-emerald-700"
            >
              Generate My Solar Recommendation
              <ArrowRight size={19} />
            </button>
          </form>

          {/* Recommendation */}
          <div className="rounded-3xl bg-[#0b2419] p-7 text-white sm:p-9">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-emerald-300">
                  Your Solar Recommendation
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  {submitted
                    ? "Recommended System"
                    : "Your Potential Setup"}
                </h3>
              </div>

              <div className="rounded-2xl bg-emerald-500/15 p-3">
                <PanelsTopLeft size={30} className="text-emerald-400" />
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-6">
              <p className="text-sm text-emerald-300">
                Recommended Panel Technology
              </p>

              <h4 className="mt-2 text-3xl font-bold">
                {result.panelType}
              </h4>

              <p className="mt-3 text-sm leading-6 text-gray-300">
                {selectedPanel.description}
              </p>

              <p className="mt-3 text-xs font-semibold text-emerald-300">
                Best for: {selectedPanel.bestFor}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/5 p-5">
                <Sun className="text-emerald-400" size={23} />
                <p className="mt-3 text-sm text-gray-400">
                  System Capacity
                </p>
                <p className="mt-1 text-2xl font-bold">
                  {result.capacity.toFixed(2)} kW
                </p>
              </div>

              <div className="rounded-2xl bg-white/5 p-5">
                <ShieldCheck className="text-emerald-400" size={23} />
                <p className="mt-3 text-sm text-gray-400">
                  System Type
                </p>
                <p className="mt-1 text-2xl font-bold">
                  {result.systemType}
                </p>
              </div>

              <div className="rounded-2xl bg-white/5 p-5">
                <PanelsTopLeft className="text-emerald-400" size={23} />
                <p className="mt-3 text-sm text-gray-400">
                  Solar Panels
                </p>
                <p className="mt-1 text-2xl font-bold">
                  {result.panels}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  Approx. 550 W each
                </p>
              </div>

              <div className="rounded-2xl bg-white/5 p-5">
                <Leaf className="text-emerald-400" size={23} />
                <p className="mt-3 text-sm text-gray-400">
                  Annual CO₂ Avoided
                </p>
                <p className="mt-1 text-2xl font-bold">
                  {Math.round(result.carbonReduction).toLocaleString("en-IN")} kg
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4 rounded-2xl bg-white/5 p-6">
              <div className="flex justify-between gap-3">
                <span className="text-sm text-gray-300">
                  Annual Generation
                </span>
                <strong>
                  {Math.round(result.annualGeneration).toLocaleString("en-IN")} units
                </strong>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-sm text-gray-300">
                  Estimated Annual Savings
                </span>
                <strong className="text-emerald-400">
                  {formatCurrency(result.annualSavings)}
                </strong>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-sm text-gray-300">
                  Estimated Installation Cost
                </span>
                <strong>
                  {formatCurrency(result.installationCost)}
                </strong>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-sm text-gray-300">
                  Estimated Payback
                </span>
                <strong>
                  {result.payback > 0
                    ? `${result.payback.toFixed(1)} years`
                    : "Not available"}
                </strong>
              </div>
            </div>

            {result.roofLimited && (
              <p className="mt-5 text-sm text-amber-300">
                Your available roof area limits the system size. A site
                assessment is needed to confirm the usable installation area.
              </p>
            )}

            {result.capacity === 0 && (
              <p className="mt-5 text-sm text-amber-300">
                Enter a larger usable rooftop area or check your input values
                to receive a system recommendation.
              </p>
            )}

            {/* Save recommendation */}
            <button
              type="button"
              onClick={handleSaveRecommendation}
              disabled={
                saving ||
                loadingHouseholds ||
                households.length === 0 ||
                result.capacity <= 0
              }
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-4 font-semibold text-[#071b13] transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save size={19} />
              {saving ? "Saving..." : "Save Recommendation to Database"}
            </button>

            {saveMessage && (
              <p
                className={`mt-4 rounded-xl p-3 text-sm ${
                  saveError
                    ? "bg-red-500/10 text-red-300"
                    : "bg-emerald-500/10 text-emerald-300"
                }`}
              >
                {saveMessage}
              </p>
            )}

            <a
              href="#installers"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/40 px-6 py-4 font-semibold text-emerald-300 transition hover:bg-emerald-500/10"
            >
              Find Nearby Solar Installers
              <ArrowRight size={19} />
            </a>

            <p className="mt-4 text-xs leading-5 text-gray-400">
              Indicative estimates only. The ₹7/unit tariff and installation
              cost assumptions are illustrative. Actual panel output,
              pricing, savings, battery requirements and payback depend on
              site conditions and installer quotations. Subsidies are not
              included or guaranteed. Grid-connected systems generally
              shut down during outages unless designed with suitable backup.
            </p>
          </div>
        </div>

        {/* Panel comparison */}
        <div className="mt-16 overflow-hidden rounded-3xl border border-gray-200 bg-white">
          <div className="p-7 sm:p-9">
            <h3 className="text-2xl font-bold text-[#123524]">
              Compare Solar Panel Technologies
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              A quick comparison to help understand the available options.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-137.5 text-left">
              <thead className="bg-[#f8faf9] text-sm text-gray-600">
                <tr>
                  <th className="px-7 py-4">Panel Technology</th>
                  <th className="px-7 py-4">Relative Efficiency</th>
                  <th className="px-7 py-4">Relative Price</th>
                </tr>
              </thead>

              <tbody>
                {panelComparisons.map((panel) => (
                  <tr key={panel.name} className="border-t border-gray-100">
                    <td className="px-7 py-5 font-semibold text-[#123524]">
                      {panel.name}
                    </td>
                    <td className="px-7 py-5 text-gray-600">
                      {panel.efficiency}
                    </td>
                    <td className="px-7 py-5 text-gray-600">
                      {panel.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="px-7 pb-6 text-xs text-gray-500">
            *Bifacial output depends on rear-side light exposure and
            installation conditions. Actual performance and pricing vary by
            manufacturer and product.
          </p>
        </div>
      </div>
    </section>
  );
}
