import { useState } from "react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import {
  Package,
  Layers3,
  PackageCheck,
  PackageMinus,
  TrendingUp,
  CalendarDays,
  Plus,
  AlertTriangle,
  ArrowUpRight,
  Search,
  Filter,
  MoreHorizontal,
  Star,
} from "lucide-react";

// ---------------- DATA ----------------

const stockData = [
  { date: "Oct 01", stock: 90000 },
  { date: "Oct 04", stock: 125000 },
  { date: "Oct 07", stock: 105000 },
  { date: "Oct 10", stock: 160000 },
  { date: "Oct 13", stock: 120000 },
  { date: "Oct 16", stock: 145000 },
  { date: "Oct 19", stock: 110000 },
  { date: "Oct 22", stock: 175000 },
  { date: "Oct 25", stock: 130000 },
  { date: "Oct 28", stock: 155000 },
  { date: "Oct 31", stock: 140000 },
];

const fabricData = [
  { name: "Cotton", value: 38, color: "#159B83" },
  { name: "Linen", value: 22, color: "#55B9A5" },
  { name: "Silk", value: 18, color: "#274E83" },
  { name: "Wool", value: 12, color: "#F3A16B" },
  { name: "Polyester", value: 10, color: "#A5B4C7" },
];

const transactions = [
  {
    id: 1,
    fabric: "Cotton Twill",
    type: "Cotton",
    quantity: "125",
    date: "Oct 01, 2023",
    status: "Critical",
    color: "#D6C5A9",
  },
  {
    id: 2,
    fabric: "Silk Charmeuse",
    type: "Silk",
    quantity: "187",
    date: "Oct 01, 2023",
    status: "Critical",
    color: "#D7C6A8",
  },
  {
    id: 3,
    fabric: "Linen Blend",
    type: "Linen",
    quantity: "200",
    date: "Oct 01, 2023",
    status: "Critical",
    color: "#C6B79B",
  },
  {
    id: 4,
    fabric: "Wool Suiting",
    type: "Wool",
    quantity: "2590",
    date: "Oct 01, 2023",
    status: "Normal",
    color: "#172C4A",
  },
  {
    id: 5,
    fabric: "Denim Indigo",
    type: "Cotton",
    quantity: "85",
    date: "Oct 01, 2023",
    status: "Critical",
    color: "#233D70",
  },
  {
    id: 6,
    fabric: "Rayon Voile",
    type: "Voile",
    quantity: "111",
    date: "Oct 01, 2023",
    status: "Critical",
    color: "#D8D0BE",
  },
];

const alerts = [
  { name: "Cotton Twill", level: "critical", percentage: "1%" },
  { name: "Silk Charmeuse", level: "critical", percentage: "3%" },
  { name: "Linen Blend", level: "critical", percentage: "11%" },
];

const suppliers = [
  { name: "Cotton Mills", percentage: "38%", orders: 12, rating: 5 },
  { name: "Linen Blend", percentage: "22%", orders: 8, rating: 4 },
  { name: "Silk Traders", percentage: "18%", orders: 6, rating: 5 },
  { name: "Rayon Chen", percentage: "12%", orders: 5, rating: 4 },
];

// ---------------- MAIN COMPONENT ----------------

export default function Dashboard() {
  const [showTransaction, setShowTransaction] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F7FB]">
      {/* HEADER */}

      <div
        className="mb-6 flex flex-col justify-between gap-4
        md:flex-row md:items-center"
      >
        <div>
          <h1 className="text-xl font-bold text-slate-800 sm:text-2xl">
            Welcome back, Manivass!
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Textile Inventory Overview
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            className="btn btn-sm h-10 border border-slate-200
            bg-white text-slate-600 hover:bg-slate-50"
          >
            <CalendarDays size={16} />
            Oct 01 - Oct 31, 2023
          </button>

          <button
            onClick={() => setShowTransaction(true)}
            className="btn btn-sm h-10 border-none bg-[#102D55]
            text-white hover:bg-blue-900"
          >
            <Plus size={17} />
            Add Transaction
          </button>
        </div>
      </div>

      {/* STATISTICS CARDS */}

      <div
        className="mb-6 grid grid-cols-1 gap-4
        sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          title="Total Fabrics"
          value="412"
          icon={Layers3}
          color="blue"
          trend="+12.5%"
        />

        <StatCard
          title="Total Stock"
          value="32,610 meters"
          icon={Package}
          color="cyan"
          trend="+8.2%"
        />

        <StatCard
          title="Stock In"
          value="4,200 meters"
          icon={PackageCheck}
          color="green"
          trend="+5.4%"
        />

        <StatCard
          title="Stock Out"
          value="2,890 meters"
          icon={PackageMinus}
          color="orange"
          trend="+2.1%"
        />
      </div>

      {/* CHARTS AND ALERTS */}

      <div
        className="mb-6 grid grid-cols-1 gap-4
        xl:grid-cols-12"
      >
        {/* STOCK OVERVIEW */}

        <div
          className="card rounded-2xl border border-slate-200
          bg-white shadow-sm xl:col-span-6"
        >
          <div className="card-body gap-4 p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-bold text-slate-800">Stock Overview</h2>

                <p className="text-xs text-slate-400">
                  Stock Volume (m) over Time
                </p>
              </div>

              <button className="btn btn-xs border-slate-200 bg-slate-400">
                Oct 1-31
              </button>
            </div>

            <div className="h-[230px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stockData}>
                  <defs>
                    <linearGradient
                      id="stockGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#5B9BE8"
                        stopOpacity={0.35}
                      />

                      <stop
                        offset="95%"
                        stopColor="#5B9BE8"
                        stopOpacity={0.02}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E9EEF5"
                  />

                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 10, fill: "#94A3B8" }}
                    axisLine={false}
                    tickLine={false}
                    interval={2}
                  />

                  <YAxis
                    tick={{ fontSize: 10, fill: "#94A3B8" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(value) => `${value / 1000}k`}
                  />

                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #E2E8F0",
                      fontSize: "12px",
                    }}
                  />

                  <Area
                    type="monotone"
                    dataKey="stock"
                    stroke="#4388D5"
                    strokeWidth={2}
                    fill="url(#stockGradient)"
                    activeDot={{ r: 5 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* FABRIC CATEGORY */}

        <div
          className="card rounded-2xl border border-slate-200
          bg-white shadow-sm xl:col-span-3"
        >
          <div className="card-body p-4 sm:p-5">
            <div>
              <h2 className="font-bold text-slate-800">Fabric Category</h2>

              <p className="text-xs text-slate-400">Fabric Stock by Category</p>
            </div>

            <div
              className="flex flex-1 flex-col items-center
              justify-center gap-3 sm:flex-row xl:flex-col"
            >
              <div className="h-[165px] w-full max-w-[190px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={fabricData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={48}
                      outerRadius={76}
                      paddingAngle={3}
                      stroke="none"
                    >
                      {fabricData.map((item) => (
                        <Cell key={item.name} fill={item.color} />
                      ))}
                    </Pie>

                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="flex flex-col gap-2">
                {fabricData.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-2 text-xs"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />

                    <span className="text-slate-600">{item.name}</span>

                    <span className="font-semibold text-slate-800">
                      {item.value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* LOW STOCK ALERTS */}

        <div
          className="card rounded-2xl border border-slate-200
          bg-white shadow-sm xl:col-span-3"
        >
          <div className="card-body p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-800">Low Stock Alerts</h2>

              <span
                className="badge badge-sm bg-orange-50
                text-orange-600 border-none"
              >
                4 items
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {alerts.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-red-100
                    bg-red-50/70 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-slate-700">
                      {item.name}
                    </p>

                    <AlertTriangle size={15} className="text-red-500" />
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <span
                      className="text-[10px] font-medium
                      text-red-500"
                    >
                      {item.level}
                    </span>

                    <span className="text-xs font-bold text-red-600">
                      {item.percentage}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button
              className="btn btn-ghost btn-xs mt-auto bg-white
              text-blue-600"
            >
              View all alerts <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* RECENT TRANSACTIONS AND SUPPLIERS */}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* RECENT TRANSACTIONS */}

        <div
          className="card min-w-0 rounded-2xl border
          border-slate-200 bg-white shadow-sm xl:col-span-9"
        >
          <div className="card-body p-4 sm:p-5">
            <div
              className="flex flex-wrap items-center
              justify-between gap-3"
            >
              <div>
                <h2 className="font-bold text-slate-800">
                  Recent Transactions
                </h2>

                <p className="text-xs text-slate-400">
                  Latest inventory movements
                </p>
              </div>

              <div className="flex gap-2">
                <button className="btn btn-sm btn-ghost">
                  <Filter size={15} />
                  Filter
                </button>

                <button className="btn btn-sm btn-ghost">View All</button>
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <table className="table table-sm min-w-[650px]">
                <thead>
                  <tr className="text-xs text-slate-500">
                    <th>ID</th>
                    <th>Fabric Name</th>
                    <th>Type</th>
                    <th>Quantity (m)</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {transactions.map((item) => (
                    <tr key={item.id} className="text-xs hover:bg-slate-50">
                      <td className="text-slate-500">{item.id}</td>

                      <td>
                        <div className="flex items-center gap-2">
                          <div
                            className="h-8 w-8 shrink-0 rounded-md
                              border border-slate-200"
                            style={{
                              backgroundColor: item.color,
                            }}
                          />

                          <span className="font-semibold text-slate-700">
                            {item.fabric}
                          </span>
                        </div>
                      </td>

                      <td className="text-slate-500">{item.type}</td>

                      <td className="font-medium text-slate-700">
                        {item.quantity}
                      </td>

                      <td className="text-slate-500">{item.date}</td>

                      <td>
                        <span
                          className={`badge badge-sm border-none
                            ${
                              item.status === "Critical"
                                ? "bg-red-50 text-red-600"
                                : "bg-green-50 text-green-600"
                            }`}
                        >
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* TOP SUPPLIERS */}

        <div
          className="card rounded-2xl border border-slate-200
          bg-white shadow-sm xl:col-span-3"
        >
          <div className="card-body p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-bold text-slate-800">Top Suppliers</h2>

                <p className="text-xs text-slate-400">5 suppliers</p>
              </div>

              <button className="btn btn-ghost btn-xs">
                <MoreHorizontal size={19} />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {suppliers.map((supplier) => (
                <div
                  key={supplier.name}
                  className="flex items-center justify-between gap-2"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <div
                      className="flex h-8 w-8 shrink-0
                      items-center justify-center rounded-full
                      bg-orange-50 text-orange-600"
                    >
                      <Package size={16} />
                    </div>

                    <div className="min-w-0">
                      <p
                        className="truncate text-xs font-semibold
                        text-slate-700"
                      >
                        {supplier.name}
                      </p>

                      <div className="mt-1 flex items-center gap-0.5">
                        {Array.from({ length: supplier.rating }).map((_, i) => (
                          <Star
                            key={i}
                            size={10}
                            fill="#F5B942"
                            stroke="#F5B942"
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-xs font-bold text-slate-700">
                      {supplier.percentage}
                    </p>

                    <p className="text-[10px] text-slate-400">
                      {supplier.orders} Orders
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              className="btn btn-ghost btn-xs mt-auto bg-white
              text-blue-600"
            >
              View all suppliers <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* ADD TRANSACTION MODAL */}

      {showTransaction && (
        <div className="modal modal-open ">
          <div className="modal-box max-w-md rounded-2xl bg-white relative">
            <svg
              onClick={() => setShowTransaction(!showTransaction)}
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6 text-slate-800 absolute top-6 right-6 cursor-pointer"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
            <h3 className="text-lg font-bold text-slate-800">
              Add Transaction
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Enter a new inventory transaction.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setShowTransaction(false);
              }}
              className="mt-5 space-y-4 text-black"
            >
              <div>
                <label className="label text-sm font-medium">Fabric Name</label>

                <input
                  required
                  type="text"
                  placeholder="Enter fabric name"
                  className="input input-bordered w-full bg-white"
                />
              </div>

              <div>
                <label className="label text-sm font-medium">
                  Transaction Type
                </label>

                <select className="select select-bordered w-full bg-white">
                  <option>Stock In</option>
                  <option>Stock Out</option>
                </select>
              </div>

              <div>
                <label className="label text-sm font-medium">
                  Quantity (meters)
                </label>

                <input
                  required
                  min="1"
                  type="number"
                  placeholder="Enter quantity"
                  className="input input-bordered w-full bg-white"
                />
              </div>

              <div className="modal-action">
                <button
                  type="button"
                  onClick={() => setShowTransaction(false)}
                  className="btn btn-ghost"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn border-none bg-[#102D55] text-white"
                >
                  Save Transaction
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------- STAT CARD COMPONENT ----------------

function StatCard({
  title,
  value,
  icon: Icon,
  color,
  trend,
}: {
  title: string;
  value: string;
  icon: React.ElementType;
  color: "blue" | "cyan" | "green" | "orange";
  trend: string;
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    cyan: "bg-cyan-50 text-cyan-600",
    green: "bg-emerald-50 text-emerald-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div
      className="card rounded-2xl border border-slate-200
      bg-white shadow-sm transition duration-200
      hover:-translate-y-1 hover:shadow-md"
    >
      <div className="card-body flex-row items-center gap-3 p-4">
        <div
          className={`flex h-11 w-11 shrink-0 items-center
          justify-center rounded-xl ${colors[color]}`}
        >
          <Icon size={22} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-slate-500">{title}</p>

          <h3
            className="mt-1 truncate text-lg font-bold
            text-slate-800"
          >
            {value}
          </h3>
        </div>

        <div
          className="flex items-center gap-1 text-xs
          font-semibold text-emerald-600"
        >
          <TrendingUp size={14} />
          {trend}
        </div>
      </div>
    </div>
  );
}
