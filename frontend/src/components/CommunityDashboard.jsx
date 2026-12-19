
import { useEffect, useMemo, useState } from "react";
import {
  Users,
  Sun,
  Zap,
  IndianRupee,
  Leaf,
  Plus,
  Trash2,
  Download,
  RefreshCw,
} from "lucide-react";

import {
  getHouseholds,
  addHousehold,
  deleteHousehold,
  getEnergyRecords,
} from "../lib/api";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const PIE_COLORS = ["#16a34a", "#d1d5db"];

export default function CommunityDashboard() {
  const [households, setHouseholds] = useState([]);
  const [energyRecords, setEnergyRecords] = useState([]);

  const [houseName, setHouseName] = useState("");
  const [units, setUnits] = useState("");
  const [solar, setSolar] = useState("false");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    try {
      setError("");

      const [householdData, energyData] = await Promise.all([
        getHouseholds(),
        getEnergyRecords(),
      ]);

      setHouseholds(
        householdData.map((h) => ({
          id: h.id,
          name: h.household_name,
          units: Number(h.monthly_units),
          solar: h.solar_installed,
        }))
      );

      setEnergyRecords(energyData);
    } catch (err) {
      console.error("Dashboard loading error:", err);
      setError("Unable to load dashboard data. Check that your backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const stats = useMemo(() => {
    const totalHouseholds = households.length;

    const solarHouseholds = households.filter(
      (h) => h.solar
    ).length;

    const totalUnits = households.reduce(
      (sum, h) => sum + h.units,
      0
    );

    const totalGenerated = energyRecords.reduce(
      (sum, r) => sum + Number(r.energy_generated),
      0
    );

    const totalSavings = energyRecords.reduce(
      (sum, r) => sum + Number(r.money_saved),
      0
    );

    const totalCarbon = energyRecords.reduce(
      (sum, r) => sum + Number(r.carbon_reduced),
      0
    );

    return {
      totalHouseholds,
      solarHouseholds,
      totalUnits,
      totalGenerated,
      totalSavings,
      totalCarbon,
    };
  }, [households, energyRecords]);

  const solarData = [
    {
      name: "Solar Installed",
      value: stats.solarHouseholds,
    },
    {
      name: "Not Installed",
      value: stats.totalHouseholds - stats.solarHouseholds,
    },
  ];

  const monthlySavings = useMemo(() => {
    const grouped = {};

    energyRecords.forEach((record) => {
      const month = record.month;

      grouped[month] =
        (grouped[month] || 0) + Number(record.money_saved);
    });

    return Object.entries(grouped).map(([month, savings]) => ({
      month,
      savings,
    }));
  }, [energyRecords]);

  const handleAddHousehold = async (e) => {
    e.preventDefault();

    if (!houseName.trim() || !units || Number(units) <= 0) {
      setError("Enter a valid household name and monthly units.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await addHousehold({
        household_name: houseName.trim(),
        monthly_units: Number(units),
        solar_installed: solar === "true",
        community_id: null,
      });

      setHouseName("");
      setUnits("");
      setSolar("false");

      await loadDashboard();
    } catch (err) {
      console.error(err);
      setError("Unable to add household. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteHousehold = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this household?"
    );

    if (!confirmed) return;

    try {
      setError("");
      await deleteHousehold(id);
      await loadDashboard();
    } catch (err) {
      console.error(err);
      setError("Unable to delete household.");
    }
  };

  const downloadReport = () => {
    const headers = [
      "Household Name",
      "Monthly Units",
      "Solar Installed",
    ];

    const rows = households.map((h) => [
      h.name,
      h.units,
      h.solar ? "Yes" : "No",
    ]);

    const csv = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "community-energy-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <section id="community" className="py-24 text-center">
        <RefreshCw className="mx-auto mb-3 animate-spin" />
        <p>Loading community dashboard...</p>
      </section>
    );
  }

  return (
    <section
      id="community"
      className="bg-slate-50 px-5 py-20 md:px-12"
    >
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-green-600">
              Community overview
            </p>

            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Community Energy Dashboard
            </h2>

            <p className="mt-2 text-slate-600">
              Monitor household participation and renewable energy impact.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={loadDashboard}
              className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold hover:bg-slate-100"
            >
              <RefreshCw size={17} />
              Refresh
            </button>

            <button
              onClick={downloadReport}
              className="flex items-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white hover:bg-green-700"
            >
              <Download size={17} />
              Download Report
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Statistics */}
        <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <StatCard
            title="Total Households"
            value={stats.totalHouseholds}
            icon={<Users />}
            color="blue"
          />

          <StatCard
            title="Solar Households"
            value={stats.solarHouseholds}
            icon={<Sun />}
            color="green"
          />

          <StatCard
            title="Energy Generated"
            value={`${stats.totalGenerated.toLocaleString("en-IN")} kWh`}
            icon={<Zap />}
            color="yellow"
          />

          <StatCard
            title="Total Money Saved"
            value={`₹${stats.totalSavings.toLocaleString("en-IN")}`}
            icon={<IndianRupee />}
            color="green"
          />

          <StatCard
            title="Carbon Reduced"
            value={`${stats.totalCarbon.toLocaleString("en-IN")} kg`}
            icon={<Leaf />}
            color="emerald"
          />

          <StatCard
            title="Monthly Consumption"
            value={`${stats.totalUnits.toLocaleString("en-IN")} kWh`}
            icon={<Zap />}
            color="purple"
          />

        </div>

        {/* Charts */}
        <div className="mb-10 grid gap-6 lg:grid-cols-2">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-2 text-lg font-bold text-slate-900">
              Monthly Money Savings
            </h3>

            <p className="mb-6 text-sm text-slate-500">
              Savings recorded in the database.
            </p>

            <div className="h-72">
              {monthlySavings.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlySavings}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip
                      formatter={(value) => [
                        `₹${Number(value).toLocaleString("en-IN")}`,
                        "Savings",
                      ]}
                    />
                    <Bar
                      dataKey="savings"
                      fill="#16a34a"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <EmptyChart />
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-2 text-lg font-bold text-slate-900">
              Solar Adoption
            </h3>

            <p className="mb-6 text-sm text-slate-500">
              Household solar installation status.
            </p>

            <div className="h-72">
              {stats.totalHouseholds > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={solarData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="45%"
                      outerRadius={90}
                      label
                    >
                      {solarData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={PIE_COLORS[index]}
                        />
                      ))}
                    </Pie>

                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <EmptyChart />
              )}
            </div>
          </div>

        </div>

        {/* Add Household */}
        <div className="mb-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-green-100 p-3 text-green-700">
              <Plus />
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Add Household
              </h3>
              <p className="text-sm text-slate-500">
                Register a household in your community.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleAddHousehold}
            className="grid gap-4 md:grid-cols-4"
          >
            <input
              type="text"
              placeholder="Household name"
              value={houseName}
              onChange={(e) => setHouseName(e.target.value)}
              className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-green-500"
              required
            />

            <input
              type="number"
              min="1"
              placeholder="Monthly units (kWh)"
              value={units}
              onChange={(e) => setUnits(e.target.value)}
              className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-green-500"
              required
            />

            <select
              value={solar}
              onChange={(e) => setSolar(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-green-500"
            >
              <option value="false">Solar Not Installed</option>
              <option value="true">Solar Installed</option>
            </select>

            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-60"
            >
              {saving ? "Adding..." : "Add Household"}
            </button>
          </form>
        </div>

        {/* Household Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Registered Households
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Household information retrieved from your database.
              </p>
            </div>

            <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
              {households.length} households
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Household</th>
                  <th className="px-6 py-4">Monthly Units</th>
                  <th className="px-6 py-4">Solar Status</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {households.length > 0 ? (
                  households.map((household) => (
                    <tr
                      key={household.id}
                      className="border-t border-slate-100 hover:bg-slate-50"
                    >
                      <td className="px-6 py-4">{household.id}</td>

                      <td className="px-6 py-4 font-semibold text-slate-900">
                        {household.name}
                      </td>

                      <td className="px-6 py-4">
                        {household.units} kWh
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            household.solar
                              ? "bg-green-100 text-green-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {household.solar ? "Installed" : "Not Installed"}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <button
                          onClick={() =>
                            handleDeleteHousehold(household.id)
                          }
                          className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                          title="Delete household"
                        >
                          <Trash2 size={17} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-10 text-center text-slate-500"
                    >
                      No households registered yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>

        <p className="mt-5 text-xs text-slate-500">
          Energy figures are based on records stored in the database.
          Values represent demo data where applicable.
        </p>

      </div>
    </section>
  );
}

function StatCard({ title, value, icon, color }) {
  const colors = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    yellow: "bg-yellow-100 text-yellow-600",
    emerald: "bg-emerald-100 text-emerald-600",
    purple: "bg-purple-100 text-purple-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className={`rounded-xl p-3 ${colors[color]}`}>
          {icon}
        </div>
      </div>

      <h3 className="text-2xl font-bold text-slate-900">
        {value}
      </h3>
    </div>
  );
}

function EmptyChart() {
  return (
    <div className="flex h-full items-center justify-center text-sm text-slate-400">
      No data available yet.
    </div>
  );
}
