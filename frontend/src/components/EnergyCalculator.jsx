
import { useEffect, useMemo, useState } from "react";
import {
  Sun,
  Zap,
  IndianRupee,
  Leaf,
  Calculator,
  MapPin,
  Save,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { getHouseholds, addEnergyRecord } from "../lib/api";

export default function EnergyCalculator() {
  const [city, setCity] = useState("Bengaluru");
  const [units, setUnits] = useState(300);
  const [roofArea, setRoofArea] = useState(100);
  const [households, setHouseholds] = useState([]);
  const [householdId, setHouseholdId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    const loadHouseholds = async () => {
      try {
        const data = await getHouseholds();
        setHouseholds(data);

        if (data.length > 0) {
          setHouseholdId(String(data[0].id));
        }
      } catch (error) {
        console.error("Unable to load households:", error);
        setMessage("Unable to load households. Check your backend.");
        setMessageType("error");
      } finally {
        setLoading(false);
      }
    };

    loadHouseholds();
  }, []);

  const result = useMemo(() => {
    const sunHours = 4.5;
    const performanceRatio = 0.8;
    const tariff = 7;
    const costPerKW = 55000;
    const emissionFactor = 0.82;

    const systemCapacity = Math.min(
      Math.max(Number(roofArea) / 10, 0),
      Number(units) / (sunHours * performanceRatio * 30) || 0
    );

    const dailyGeneration =
      systemCapacity * sunHours * performanceRatio;

    const monthlyGeneration = dailyGeneration * 30;

    const yearlyGeneration = monthlyGeneration * 12;

    const monthlySavings = monthlyGeneration * tariff;

    const yearlySavings = yearlyGeneration * tariff;

    const installationCost = systemCapacity * costPerKW;

    const carbonReduction =
      monthlyGeneration * emissionFactor;

    const paybackPeriod =
      yearlySavings > 0
        ? installationCost / yearlySavings
        : 0;

    const panelCount = Math.ceil(
      (systemCapacity * 1000) / 550
    );

    return {
      systemCapacity,
      dailyGeneration,
      monthlyGeneration,
      yearlyGeneration,
      monthlySavings,
      yearlySavings,
      installationCost,
      carbonReduction,
      paybackPeriod,
      panelCount,
    };
  }, [units, roofArea]);

  const saveCalculation = async () => {
    if (!householdId) {
      setMessage("Please register a household in the Community Dashboard first.");
      setMessageType("error");
      return;
    }

    if (result.systemCapacity <= 0) {
      setMessage("Enter valid electricity usage and roof area.");
      setMessageType("error");
      return;
    }

    try {
      setSaving(true);
      setMessage("");

      const now = new Date();

      const month = now.toLocaleString("en-IN", {
        month: "long",
        year: "numeric",
      });

      await addEnergyRecord({
        household_id: Number(householdId),
        month,
        energy_generated: Number(result.monthlyGeneration.toFixed(2)),
        money_saved: Number(result.monthlySavings.toFixed(2)),
        carbon_reduced: Number(result.carbonReduction.toFixed(2)),
      });

      setMessage("Calculation successfully saved to your database!");
      setMessageType("success");
    } catch (error) {
      console.error("Save calculation error:", error);
      setMessage(
        error.response?.data?.detail ||
        "Unable to save calculation. Please try again."
      );
      setMessageType("error");
    } finally {
      setSaving(false);
    }
  };

  const formatNumber = (value) =>
    Number(value).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  return (
    <section id="calculator" className="bg-white px-5 py-20 md:px-12">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-green-600">
            Renewable energy estimator
          </p>

          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Solar Energy Calculator
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Estimate your solar system capacity, electricity generation,
            financial savings and environmental impact.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">

          {/* Input section */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 md:p-8">

            <div className="mb-7 flex items-center gap-3">
              <div className="rounded-xl bg-green-100 p-3 text-green-700">
                <Calculator size={23} />
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Your Requirements
                </h3>
                <p className="text-sm text-slate-500">
                  Enter your household details.
                </p>
              </div>
            </div>

            <div className="space-y-6">

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  <MapPin className="mr-1 inline" size={16} />
                  City
                </label>

                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Enter your city"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-green-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Monthly Electricity Consumption (kWh)
                </label>

                <input
                  type="number"
                  min="1"
                  value={units}
                  onChange={(e) => setUnits(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-green-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Available Roof Area (m²)
                </label>

                <input
                  type="number"
                  min="1"
                  value={roofArea}
                  onChange={(e) => setRoofArea(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-green-500"
                />
                <p className="mt-2 text-xs text-slate-500">
                  Approximately 10 m² is assumed per kW of solar capacity.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Save calculation for household
                </label>

                <select
                  value={householdId}
                  onChange={(e) => setHouseholdId(e.target.value)}
                  disabled={loading || households.length === 0}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-green-500"
                >
                  <option value="">
                    {loading
                      ? "Loading households..."
                      : households.length === 0
                      ? "No households registered"
                      : "Select household"}
                  </option>

                  {households.map((household) => (
                    <option key={household.id} value={household.id}>
                      {household.household_name} (ID: {household.id})
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={saveCalculation}
                disabled={saving || loading || households.length === 0}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-4 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Save size={19} />
                {saving ? "Saving..." : "Save Calculation to Database"}
              </button>

              {message && (
                <div
                  className={`flex items-start gap-2 rounded-xl p-4 text-sm ${
                    messageType === "success"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {messageType === "success" ? (
                    <CheckCircle size={19} className="shrink-0" />
                  ) : (
                    <AlertCircle size={19} className="shrink-0" />
                  )}
                  {message}
                </div>
              )}
            </div>
          </div>

          {/* Results section */}
          <div className="rounded-3xl bg-slate-900 p-6 text-white md:p-8">

            <div className="mb-7">
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-green-400">
                Your estimated results
              </p>

              <h3 className="text-2xl font-bold">
                Solar System Recommendation
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                Based on your inputs for {city || "your city"}.
              </p>
            </div>

            <div className="mb-7 rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">
                Recommended Solar Capacity
              </p>

              <div className="mt-2 flex items-end gap-2">
                <span className="text-5xl font-bold text-green-400">
                  {formatNumber(result.systemCapacity)}
                </span>
                <span className="mb-1 text-lg text-slate-300">kW</span>
              </div>

              <p className="mt-3 text-sm text-slate-400">
                Approximately {result.panelCount} panels of 550 W each.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">

              <ResultCard
                icon={<Sun />}
                title="Monthly Generation"
                value={`${formatNumber(result.monthlyGeneration)} kWh`}
              />

              <ResultCard
                icon={<IndianRupee />}
                title="Monthly Savings"
                value={`₹${formatNumber(result.monthlySavings)}`}
              />

              <ResultCard
                icon={<Leaf />}
                title="Carbon Reduction"
                value={`${formatNumber(result.carbonReduction)} kg`}
              />

              <ResultCard
                icon={<Zap />}
                title="Installation Cost"
                value={`₹${formatNumber(result.installationCost)}`}
              />

            </div>

            <div className="mt-5 rounded-2xl border border-green-400/20 bg-green-400/10 p-5">
              <p className="text-sm text-green-300">
                Estimated Payback Period
              </p>

              <p className="mt-1 text-3xl font-bold text-white">
                {formatNumber(result.paybackPeriod)} years
              </p>
            </div>

            <div className="mt-5 space-y-2 text-sm text-slate-400">
              <p>
                Daily generation: {formatNumber(result.dailyGeneration)} kWh
              </p>
              <p>
                Annual generation: {formatNumber(result.yearlyGeneration)} kWh
              </p>
              <p>
                Annual savings: ₹{formatNumber(result.yearlySavings)}
              </p>
            </div>

          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Estimates use indicative assumptions: 4.5 peak sun-hours/day,
          80% performance ratio, ₹7/kWh electricity tariff, ₹55,000/kW
          installation cost and 0.82 kg CO₂/kWh. Actual results, costs
          and payback vary by location, system design and tariff.
        </p>

      </div>
    </section>
  );
}

function ResultCard({ icon, title, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="mb-3 text-green-400">
        {icon}
      </div>

      <p className="text-sm text-slate-400">{title}</p>

      <p className="mt-2 text-xl font-bold text-white">
        {value}
      </p>
    </div>
  );
}
