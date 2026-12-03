import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";

import {
  Download,
  CalendarDays,
  AlertTriangle,
  TrendingUp,
  Package,
  FileSpreadsheet,
} from "lucide-react";

// Chart Data

const movementData = [
  { month: "May", stockIn: 20000, stockOut: 80000 },
  { month: "Jun", stockIn: 120000, stockOut: 50000 },
  { month: "Jul", stockIn: 45000, stockOut: 95000 },
  { month: "Aug", stockIn: 110000, stockOut: 70000 },
  { month: "Sep", stockIn: 75000, stockOut: 130000 },
  { month: "Oct", stockIn: 130000, stockOut: 65000 },
];

const comparisonData = [
  { month: "May", stockIn: 115000, stockOut: 100000 },
  { month: "Jun", stockIn: 135000, stockOut: 82000 },
  { month: "Jul", stockIn: 145000, stockOut: 75000 },
  { month: "Aug", stockIn: 125000, stockOut: 110000 },
];

const fabricData = [
  {
    id: 1,
    name: "Cotton Twill",
    category: "Cotton",
    opening: 12500,
    inflow: 4200,
    outflow: 2890,
    current: 13810,
    status: "Optimal",
    color: "#D6C9A9",
  },
  {
    id: 2,
    name: "Silk Charmeuse",
    category: "Silk",
    opening: 8400,
    inflow: 1200,
    outflow: 950,
    current: 8650,
    status: "Low",
    color: "#C6B9A4",
  },
  {
    id: 3,
    name: "Linen Blend",
    category: "Linen",
    opening: 15200,
    inflow: 3100,
    outflow: 4000,
    current: 14300,
    status: "Optimal",
    color: "#C4B69A",
  },
  {
    id: 4,
    name: "Wool Suiting",
    category: "Wool",
    opening: 5000,
    inflow: 800,
    outflow: 1500,
    current: 4300,
    status: "Critical",
    color: "#202F49",
  },
  {
    id: 5,
    name: "Denim Indigo",
    category: "Denim",
    opening: 11000,
    inflow: 2500,
    outflow: 1800,
    current: 11700,
    status: "Optimal",
    color: "#304B75",
  },
  {
    id: 6,
    name: "Rayon Voile",
    category: "Voile",
    opening: 11000,
    inflow: 2500,
    outflow: 1800,
    current: 11700,
    status: "Optimal",
    color: "#D7D0B8",
  },
];

const lowStockData = [
  {
    name: "Wool Suiting",
    stock: 4300,
    minimum: 5000,
    percentage: 86,
    status: "Critical",
  },
  {
    name: "Silk Charmeuse",
    stock: 8650,
    minimum: 9000,
    percentage: 96,
    status: "Low",
  },
  {
    name: "Polyester Blend",
    stock: 1200,
    minimum: 3000,
    percentage: 40,
    status: "Critical",
  },
];

const formatNumber = (value: number) => value.toLocaleString("en-IN");

export default function Reports() {
  const [dateRange, setDateRange] = useState("Oct 1 - Oct 31, 2023");
  const [period, setPeriod] = useState("Monthly");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredFabrics = fabricData.filter((fabric) => {
    const matchesSearch = fabric.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = category === "All" || fabric.category === category;

    return matchesSearch && matchesCategory;
  });

  const handleExport = () => {
    const headers = [
      "ID",
      "Fabric Name",
      "Category",
      "Opening Stock",
      "Inflow",
      "Outflow",
      "Current Stock",
      "Status",
    ];

    const rows = filteredFabrics.map((item) => [
      item.id,
      item.name,
      item.category,
      item.opening,
      item.inflow,
      item.outflow,
      item.current,
      item.status,
    ]);

    const csv = [headers.join(","), ...rows.map((row) => row.join(","))].join(
      "\n",
    );

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "texmind-stock-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const totalStock = fabricData.reduce((sum, item) => sum + item.current, 0);

  const criticalCount = lowStockData.filter(
    (item) => item.status === "Critical",
  ).length;

  return (
    <div className="min-h-screen bg-[#F3F6FA] p-4 sm:p-5 lg:p-2">
      {/* HEADER */}

      <div
        className="mb-5 flex flex-col justify-between gap-4
        lg:flex-row lg:items-center"
      >
        <div>
          <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">
            Reports & Analytics
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Comprehensive textile inventory reports and insights
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label
            className="input input-bordered flex h-10
            items-center gap-2 rounded-lg border-slate-200
            bg-white px-3"
          >
            <CalendarDays size={15} className="text-slate-400" />

            <input
              type="text"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-36 bg-transparent text-xs
                text-slate-600 outline-none"
            />
          </label>

          <button
            onClick={handleExport}
            className="btn h-10 min-h-0 border-none
              bg-[#10294B] px-4 text-xs text-white
              hover:bg-[#1C3C65]"
          >
            <Download size={15} />
            Export Report
          </button>
        </div>
      </div>

      {/* CHARTS */}

      <div className="mb-5 grid grid-cols-1 gap-4 xl:grid-cols-[1.55fr_1fr]">
        {/* STOCK MOVEMENT AREA CHART */}

        <section
          className="card rounded-xl border border-slate-200
          bg-white shadow-sm"
        >
          <div className="p-4 pb-0">
            <h2 className="text-sm font-bold text-slate-800">
              Stock Movement Over Time
            </h2>

            <div className="mt-2 flex flex-wrap gap-4">
              <span className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="h-2 w-2 rounded-full bg-[#4387C7]" />
                Stock In
              </span>

              <span className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="h-2 w-2 rounded-full bg-[#24A88B]" />
                Stock Out
              </span>
            </div>
          </div>

          <div className="h-[260px] w-full p-3">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={movementData}
                margin={{
                  top: 10,
                  right: 10,
                  left: -15,
                  bottom: 0,
                }}
              >
                <defs>
                  <linearGradient
                    id="stockInGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#4387C7" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#4387C7" stopOpacity={0.01} />
                  </linearGradient>

                  <linearGradient
                    id="stockOutGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#24A88B" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#24A88B" stopOpacity={0.01} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E9EEF4"
                />

                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11, fill: "#94A3B8" }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tickFormatter={(value) => `${value / 1000}k`}
                  tick={{ fontSize: 10, fill: "#94A3B8" }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  formatter={(value) =>
                    `${Number(value).toLocaleString("en-IN")} m`
                  }
                  contentStyle={{
                    borderRadius: 10,
                    border: "1px solid #E2E8F0",
                    fontSize: 12,
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="stockIn"
                  name="Stock In"
                  stroke="#4387C7"
                  strokeWidth={2}
                  fill="url(#stockInGradient)"
                  activeDot={{ r: 5 }}
                />

                <Area
                  type="monotone"
                  dataKey="stockOut"
                  name="Stock Out"
                  stroke="#24A88B"
                  strokeWidth={2}
                  fill="url(#stockOutGradient)"
                  activeDot={{ r: 5 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* STOCK IN VS STOCK OUT */}

        <section
          className="card rounded-xl border border-slate-200
          bg-white shadow-sm"
        >
          <div className="flex items-center justify-between p-4 pb-0">
            <div>
              <h2 className="text-sm font-bold text-slate-800">
                Stock In vs Stock Out
              </h2>

              <div className="mt-2 flex gap-4">
                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                  <span className="h-2 w-2 rounded-full bg-[#4387C7]" />
                  Stock In
                </span>

                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                  <span className="h-2 w-2 rounded-full bg-[#24A88B]" />
                  Stock Out
                </span>
              </div>
            </div>

            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="select select-bordered h-8 min-h-0
                w-24 rounded-lg border-slate-200
                bg-white text-xs"
            >
              <option>Monthly</option>
              <option>Weekly</option>
              <option>Yearly</option>
            </select>
          </div>

          <div className="h-[260px] w-full p-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={comparisonData}
                margin={{
                  top: 10,
                  right: 5,
                  left: -20,
                  bottom: 0,
                }}
                barGap={5}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E9EEF4"
                />

                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11, fill: "#94A3B8" }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tickFormatter={(value) => `${value / 1000}k`}
                  tick={{ fontSize: 10, fill: "#94A3B8" }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  formatter={(value) =>
                    `${Number(value).toLocaleString("en-IN")} m`
                  }
                  contentStyle={{
                    borderRadius: 10,
                    border: "1px solid #E2E8F0",
                    fontSize: 12,
                  }}
                />

                <Bar
                  dataKey="stockIn"
                  name="Stock In"
                  fill="#4387C7"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={30}
                />

                <Bar
                  dataKey="stockOut"
                  name="Stock Out"
                  fill="#24A88B"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={30}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* TABLE + LOW STOCK ALERTS */}

      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[1.8fr_0.8fr]">
        {/* FABRIC WISE STOCK REPORT */}

        <section
          className="card min-w-0 overflow-hidden rounded-xl
          border border-slate-200 bg-white shadow-sm"
        >
          <div
            className="flex flex-col justify-between gap-3
            border-b border-slate-100 p-4 sm:flex-row sm:items-center"
          >
            <div>
              <h2 className="text-sm font-bold text-slate-800">
                Fabric-wise Stock Report
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Detailed inventory movement and stock status
              </p>
            </div>

            <div className="flex gap-2">
              <input
                type="search"
                placeholder="Search fabric..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input input-bordered h-9 min-h-0
                  w-full rounded-lg border-slate-200
                  bg-white text-xs sm:w-36"
              />

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="select select-bordered h-9 min-h-0
                  w-28 rounded-lg border-slate-200
                  bg-white text-xs"
              >
                <option value="All">All Categories</option>
                <option value="Cotton">Cotton</option>
                <option value="Silk">Silk</option>
                <option value="Linen">Linen</option>
                <option value="Wool">Wool</option>
                <option value="Denim">Denim</option>
                <option value="Voile">Voile</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="table min-w-[800px]">
              <thead>
                <tr
                  className="bg-slate-50 text-[11px]
                  font-semibold text-slate-500"
                >
                  <th>ID</th>
                  <th>Fabric Name</th>
                  <th>Category</th>
                  <th>Opening Stock</th>
                  <th>Inflow (m)</th>
                  <th>Outflow (m)</th>
                  <th>Current Stock (m)</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredFabrics.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-slate-100
                      text-xs text-slate-600 hover:bg-slate-50"
                  >
                    <td>{item.id}</td>

                    <td>
                      <div className="flex items-center gap-2">
                        <div
                          className="h-8 w-8 shrink-0 rounded-md"
                          style={{ backgroundColor: item.color }}
                        />

                        <span className="font-semibold text-slate-700">
                          {item.name}
                        </span>
                      </div>
                    </td>

                    <td>{item.category}</td>

                    <td>{formatNumber(item.opening)}</td>

                    <td className="font-medium text-emerald-600">
                      {formatNumber(item.inflow)}
                    </td>

                    <td className="font-medium text-orange-600">
                      {formatNumber(item.outflow)}
                    </td>

                    <td className="font-bold text-slate-700">
                      {formatNumber(item.current)}
                    </td>

                    <td>
                      <span
                        className={`badge border-none px-2 py-3
                          text-[10px] font-semibold ${
                            item.status === "Optimal"
                              ? "bg-emerald-50 text-emerald-700"
                              : item.status === "Low"
                                ? "bg-amber-50 text-amber-700"
                                : "bg-red-50 text-red-600"
                          }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {filteredFabrics.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      className="py-10 text-center text-sm text-slate-400"
                    >
                      No fabric records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 p-3">
            <p className="text-xs text-slate-400">
              Showing {filteredFabrics.length} of {fabricData.length} fabrics
            </p>
          </div>
        </section>

        {/* LOW STOCK ALERTS */}

        <section
          className="card rounded-xl border border-slate-200
          bg-white shadow-sm"
        >
          <div className="flex items-center justify-between p-4">
            <div>
              <h2 className="text-sm font-bold text-slate-800">
                Low Stock & Alerts Report
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Inventory requiring attention
              </p>
            </div>

            <span
              className="badge border-none bg-red-50
              text-xs text-red-600"
            >
              {lowStockData.length} items
            </span>
          </div>

          <div className="space-y-3 px-4 pb-4">
            {lowStockData.map((item) => (
              <div
                key={item.name}
                className="rounded-xl border border-slate-100
                  bg-slate-50 p-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      {item.name}
                    </p>

                    <p className="mt-1 text-[11px] text-slate-500">
                      {formatNumber(item.stock)}m / {formatNumber(item.minimum)}
                      m min
                    </p>
                  </div>

                  <span
                    className={`badge border-none text-[10px] ${
                      item.status === "Critical"
                        ? "bg-red-100 text-red-600"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full ${
                      item.status === "Critical" ? "bg-red-400" : "bg-amber-400"
                    }`}
                    style={{
                      width: `${item.percentage}%`,
                    }}
                  />
                </div>

                <p className="mt-2 text-right text-[10px] text-slate-400">
                  {item.percentage}% of minimum level
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-100 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500">Critical Stock Items</p>

                <p className="mt-1 text-xl font-bold text-red-600">
                  {criticalCount}
                </p>
              </div>

              <div className="rounded-xl bg-red-50 p-3">
                <AlertTriangle size={22} className="text-red-500" />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* BOTTOM SUMMARY */}

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div
          className="card rounded-xl border border-slate-200
          bg-white p-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-500">Total Current Stock</p>

            <Package size={18} className="text-blue-500" />
          </div>

          <h3 className="mt-2 text-xl font-bold text-slate-800">
            {formatNumber(totalStock)} m
          </h3>
        </div>

        <div
          className="card rounded-xl border border-slate-200
          bg-white p-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-500">Total Fabric Types</p>

            <FileSpreadsheet size={18} className="text-teal-600" />
          </div>

          <h3 className="mt-2 text-xl font-bold text-slate-800">
            {fabricData.length}
          </h3>
        </div>

        <div
          className="card rounded-xl border border-slate-200
          bg-white p-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-500">Inventory Health</p>

            <TrendingUp size={18} className="text-emerald-600" />
          </div>

          <h3 className="mt-2 text-xl font-bold text-emerald-600">
            {Math.round(
              ((fabricData.length - criticalCount) / fabricData.length) * 100,
            )}
            %
          </h3>
        </div>
      </div>
    </div>
  );
}
