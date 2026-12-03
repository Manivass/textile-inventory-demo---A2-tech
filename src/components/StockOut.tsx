import { useMemo, useState } from "react";
import {
  PackageMinus,
  Search,
  CalendarDays,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

type Fabric = {
  id: string;
  name: string;
  sku: string;
  stock: number;
  price: number;
  image: string;
};

type StockOutTransaction = {
  id: string;
  date: string;
  fabric: string;
  sku: string;
  customer: string;
  quantity: number;
  price: number;
  status: "Delivered" | "Pending";
};

const initialFabrics: Fabric[] = [
  {
    id: "1",
    name: "Cotton Denim (12oz)",
    sku: "FAB001",
    stock: 2450,
    price: 14,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=100",
  },
  {
    id: "2",
    name: "Silk Charmeuse",
    sku: "FAB012",
    stock: 1200,
    price: 30,
    image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=100",
  },
  {
    id: "3",
    name: "Linen Blend",
    sku: "FAB005",
    stock: 950,
    price: 15,
    image: "https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?w=100",
  },
  {
    id: "4",
    name: "Cotton Twill",
    sku: "FAB008",
    stock: 1800,
    price: 18,
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=100",
  },
];

const initialTransactions: StockOutTransaction[] = [
  {
    id: "TX08193",
    date: "08 Nov 2023, 10:15 AM",
    fabric: "Cotton Denim",
    sku: "FAB001",
    customer: "Abraham Fashion Co.",
    quantity: 50,
    price: 14,
    status: "Delivered",
  },
  {
    id: "TX08192",
    date: "08 Nov 2023, 09:45 AM",
    fabric: "Silk Charmeuse",
    sku: "FAB012",
    customer: "Bella Textiles",
    quantity: 120,
    price: 30,
    status: "Delivered",
  },
  {
    id: "TX08191",
    date: "07 Nov 2023, 02:30 PM",
    fabric: "Linen Blend",
    sku: "FAB005",
    customer: "Zara Home",
    quantity: 75,
    price: 15,
    status: "Delivered",
  },
];

export default function StockOut() {
  const [fabrics, setFabrics] = useState(initialFabrics);
  const [transactions, setTransactions] = useState(initialTransactions);

  const [fabricId, setFabricId] = useState("1");
  const [customer, setCustomer] = useState("Abraham Fashion Co.");
  const [quantity, setQuantity] = useState("50");
  const [price, setPrice] = useState("14.00");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [error, setError] = useState("");

  const selectedFabric = fabrics.find((fabric) => fabric.id === fabricId);

  const availableStock = selectedFabric?.stock ?? 0;

  const totalAmount = Number(quantity || 0) * Number(price || 0);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const matchesSearch =
        item.id.toLowerCase().includes(search.toLowerCase()) ||
        item.fabric.toLowerCase().includes(search.toLowerCase()) ||
        item.customer.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [transactions, search, statusFilter]);

  const handleFabricChange = (id: string) => {
    setFabricId(id);

    const fabric = fabrics.find((item) => item.id === id);

    if (fabric) {
      setPrice(fabric.price.toFixed(2));
    }

    setError("");
  };

  const clearForm = () => {
    setFabricId(fabrics[0]?.id ?? "");
    setCustomer("");
    setQuantity("");
    setPrice("");
    setError("");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedFabric) {
      setError("Please select a fabric.");
      return;
    }

    const qty = Number(quantity);
    const sellingPrice = Number(price);

    if (!customer.trim()) {
      setError("Please enter customer name.");
      return;
    }

    if (!Number.isFinite(qty) || qty <= 0) {
      setError("Quantity must be greater than zero.");
      return;
    }

    if (qty > availableStock) {
      setError(`Only ${availableStock} meters available.`);
      return;
    }

    if (!Number.isFinite(sellingPrice) || sellingPrice <= 0) {
      setError("Enter a valid selling price.");
      return;
    }

    const now = new Date();

    const formattedDate = now.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    const newTransaction: StockOutTransaction = {
      id: `TX${Date.now().toString().slice(-5)}`,
      date: `${formattedDate}, ${now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })}`,
      fabric: selectedFabric.name,
      sku: selectedFabric.sku,
      customer: customer.trim(),
      quantity: qty,
      price: sellingPrice,
      status: "Delivered",
    };

    setFabrics((prev) =>
      prev.map((item) =>
        item.id === fabricId ? { ...item, stock: item.stock - qty } : item,
      ),
    );

    setTransactions((prev) => [newTransaction, ...prev]);

    clearForm();
  };

  return (
    <div className="min-h-screen bg-[#F3F6FA] p-4 sm:p-6 lg:p-2">
      {/* PAGE HEADER */}

      <div className="mb-6">
        <h1 className="text-xl font-bold text-slate-800">Stock Out</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage fabric dispatches and customer orders
        </p>
      </div>

      {/* MAIN CONTENT */}

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[380px_minmax(0,1fr)]">
        {/* LEFT - NEW STOCK OUT FORM */}

        <section
          className="card rounded-2xl border border-slate-200
          bg-white shadow-sm"
        >
          <div className="border-b border-slate-100 p-4">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-orange-50 p-2">
                <PackageMinus size={20} className="text-orange-600" />
              </div>

              <div>
                <h2 className="font-bold text-slate-800">
                  New Stock Out Transaction
                </h2>
                <p className="text-xs text-slate-400">
                  Issue fabrics to customers
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 p-4">
            {/* FABRIC SELECTOR */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Fabric Selector
              </label>

              <select
                value={fabricId}
                onChange={(e) => handleFabricChange(e.target.value)}
                className="select select-bordered h-11 min-h-0
                  w-full rounded-lg border-slate-200 bg-white
                  text-sm text-slate-700"
              >
                {fabrics.map((fabric) => (
                  <option key={fabric.id} value={fabric.id}>
                    {fabric.name} ({fabric.sku})
                  </option>
                ))}
              </select>

              {selectedFabric && (
                <div className="mt-2 flex items-center gap-2">
                  <img
                    src={selectedFabric.image}
                    alt={selectedFabric.name}
                    className="h-9 w-9 rounded-md object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-slate-700">
                      {selectedFabric.name}
                    </p>
                    <p className="text-xs text-slate-400">
                      {selectedFabric.sku}
                    </p>
                  </div>

                  <span
                    className="badge border-none bg-emerald-50
                    text-[10px] text-emerald-700"
                  >
                    {availableStock.toLocaleString("en-IN")} m available
                  </span>
                </div>
              )}
            </div>

            {/* CUSTOMER */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Customer Name
              </label>

              <input
                type="text"
                required
                placeholder="Enter customer name"
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                className="input input-bordered h-11 w-full
                  rounded-lg border-slate-200 bg-white
                  text-sm text-slate-700"
              />
            </div>

            {/* QUANTITY */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Quantity to Issue
              </label>

              <div className="join flex w-full">
                <input
                  type="number"
                  min="1"
                  max={availableStock}
                  required
                  placeholder="Enter quantity"
                  value={quantity}
                  onChange={(e) => {
                    setQuantity(e.target.value);
                    setError("");
                  }}
                  className="input input-bordered join-item
                    h-11 min-w-0 flex-1 rounded-l-lg
                    border-slate-200 bg-white text-sm text-slate-700"
                />

                <span
                  className="join-item flex items-center
                  rounded-r-lg border border-l-0 border-slate-200
                  bg-slate-100 px-4 text-xs text-slate-500"
                >
                  meters
                </span>
              </div>

              {Number(quantity) > availableStock && (
                <p className="mt-1 text-xs text-red-500">
                  Quantity exceeds available stock.
                </p>
              )}
            </div>

            {/* SELLING PRICE */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Selling Price / Meter
              </label>

              <div className="relative">
                <span
                  className="absolute left-3 top-1/2
                  -translate-y-1/2 text-sm text-slate-400"
                >
                  $
                </span>

                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  required
                  placeholder="Enter selling price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="input input-bordered h-11 w-full
                    rounded-lg border-slate-200 bg-white
                    pl-8 text-sm text-slate-700"
                />
              </div>
            </div>

            {/* ERROR MESSAGE */}

            {error && (
              <div
                className="flex items-center gap-2 rounded-lg
                bg-red-50 p-3 text-xs text-red-600"
              >
                <AlertCircle size={16} />
                {error}
              </div>
            )}

            {/* TOTAL AMOUNT */}

            <div
              className="rounded-xl border border-slate-200
              bg-slate-50 p-4 text-center"
            >
              <p className="text-xs font-medium text-slate-500">Total Amount</p>

              <h2 className="mt-1 text-2xl font-bold text-slate-800">
                $
                {totalAmount.toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}{" "}
                USD
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                {Number(quantity || 0).toLocaleString("en-IN")} meters × $
                {Number(price || 0).toFixed(2)}
              </p>
            </div>

            {/* SUBMIT */}

            <button
              type="submit"
              disabled={!selectedFabric || availableStock === 0}
              className="btn h-11 w-full border-none
                bg-[#078B83] text-white
                hover:bg-[#06766F] disabled:bg-slate-300"
            >
              <CheckCircle2 size={17} />
              Process Stock Out
            </button>
          </form>
        </section>

        {/* RIGHT - RECENT STOCK OUTS */}

        <section
          className="card min-w-0 overflow-hidden rounded-2xl
          border border-slate-200 bg-white shadow-sm"
        >
          {/* HEADER */}

          <div
            className="flex flex-col justify-between gap-3
            border-b border-slate-100 p-4 sm:flex-row sm:items-center"
          >
            <div>
              <h2 className="font-bold text-slate-800">Recent Stock Outs</h2>

              <p className="mt-1 text-xs text-slate-400">
                Track dispatched fabric transactions
              </p>
            </div>

            <div className="flex gap-2">
              <label
                className="input input-bordered flex h-10
                min-w-0 flex-1 items-center gap-2
                rounded-lg border-slate-200 bg-white sm:w-40 sm:flex-none"
              >
                <Search size={16} className="text-slate-400" />

                <input
                  type="search"
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full min-w-0 text-xs text-slate-700"
                />
              </label>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="select select-bordered h-10 min-h-0
                  w-28 rounded-lg border-slate-200
                  bg-white text-xs"
              >
                <option value="All">All Status</option>
                <option value="Delivered">Delivered</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
          </div>

          {/* TABLE */}

          <div className="overflow-x-auto">
            <table className="table min-w-[850px]">
              <thead>
                <tr
                  className="bg-slate-50 text-xs
                  font-semibold text-slate-500"
                >
                  <th>Transaction ID</th>
                  <th>Date</th>
                  <th>Fabric</th>
                  <th>Customer</th>
                  <th>Qty (m)</th>
                  <th>Total Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.map((item) => {
                  const fabricInfo = fabrics.find((f) => f.sku === item.sku);

                  return (
                    <tr
                      key={item.id}
                      className="border-b border-slate-100
                        text-xs text-slate-600 hover:bg-slate-50"
                    >
                      <td className="font-semibold text-slate-700">
                        {item.id}
                      </td>

                      <td className="whitespace-nowrap">{item.date}</td>

                      <td>
                        <div className="flex items-center gap-2">
                          {fabricInfo && (
                            <img
                              src={fabricInfo.image}
                              alt={item.fabric}
                              className="h-9 w-9 rounded-md object-cover"
                            />
                          )}

                          <div>
                            <p className="font-semibold text-slate-700">
                              {item.fabric}
                            </p>
                            <p className="text-[10px] text-slate-400">
                              {item.sku}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="max-w-32">
                        <span className="line-clamp-2">{item.customer}</span>
                      </td>

                      <td className="font-medium text-slate-700">
                        {item.quantity}m
                      </td>

                      <td className="font-semibold text-slate-700">
                        $
                        {(item.quantity * item.price).toLocaleString("en-US", {
                          minimumFractionDigits: 2,
                        })}
                      </td>

                      <td>
                        <span
                          className={`badge border-none px-2 py-3
                          text-[10px] font-semibold ${
                            item.status === "Delivered"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}

                {filteredTransactions.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-14 text-center text-sm text-slate-400"
                    >
                      No stock out transactions found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* FOOTER */}

          <div
            className="flex flex-col justify-between gap-3
            border-t border-slate-100 p-4 sm:flex-row sm:items-center"
          >
            <p className="text-xs text-slate-400">
              Showing {filteredTransactions.length} of {transactions.length}{" "}
              transactions
            </p>

            <div className="flex items-center gap-2">
              <button className="btn btn-sm btn-square btn-ghost" disabled>
                ‹
              </button>

              <span className="text-xs font-semibold text-slate-600">1</span>

              <button className="btn btn-sm btn-square btn-ghost" disabled>
                ›
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
