import { useState } from "react";
import {
  CalendarDays,
  PackagePlus,
  Search,
  RotateCcw,
  Check,
  ChevronDown,
  Filter,
  Download,
} from "lucide-react";

type Transaction = {
  id: number;
  invoice: string;
  fabric: string;
  supplier: string;
  quantity: number;
  price: number;
  date: string;
  status: "Verified" | "Pending";
};

const initialTransactions: Transaction[] = [
  {
    id: 1,
    invoice: "TXN105",
    fabric: "Cotton Voile Floral",
    supplier: "Texile Mills",
    quantity: 1500,
    price: 52.5,
    date: "10/26/2023",
    status: "Verified",
  },
  {
    id: 2,
    invoice: "TXN104",
    fabric: "Linen Blend",
    supplier: "Global Fibers",
    quantity: 800,
    price: 45,
    date: "10/25/2023",
    status: "Verified",
  },
  {
    id: 3,
    invoice: "TXN103",
    fabric: "Silk Satin",
    supplier: "Silk Traders",
    quantity: 450,
    price: 95,
    date: "10/25/2023",
    status: "Pending",
  },
  {
    id: 4,
    invoice: "TXN102",
    fabric: "Silk Satin",
    supplier: "Texile Mills",
    quantity: 600,
    price: 90,
    date: "10/24/2023",
    status: "Verified",
  },
  {
    id: 5,
    invoice: "TXN101",
    fabric: "Cotton Twill",
    supplier: "Silkway Inc",
    quantity: 450,
    price: 38,
    date: "10/23/2023",
    status: "Verified",
  },
  {
    id: 6,
    invoice: "TXN100",
    fabric: "Linen Blend",
    supplier: "Global Fibers",
    quantity: 800,
    price: 42,
    date: "10/22/2023",
    status: "Pending",
  },
];

const fabrics = [
  "Cotton Voile - Blue Floral",
  "Linen Blend",
  "Silk Satin",
  "Cotton Twill",
  "Wool Suiting",
  "Denim Indigo",
];

const suppliers = [
  "Texile Mills Ltd.",
  "Global Fibers",
  "Silk Traders",
  "Silkway Inc.",
  "Rayon Chen",
];

const inputClass =
  "select select-bordered h-11 min-h-0 w-full rounded-lg border-slate-200 bg-white text-sm text-slate-700 focus:border-teal-600 focus:outline-none";

const fieldClass =
  "input input-bordered h-11 w-full rounded-lg border-slate-200 bg-white text-sm text-slate-700 focus:border-teal-600 focus:outline-none";

export default function StockIn() {
  const [transactions, setTransactions] =
    useState<Transaction[]>(initialTransactions);

  const [fabric, setFabric] = useState(fabrics[0]);
  const [supplier, setSupplier] = useState(suppliers[0]);
  const [quantity, setQuantity] = useState("1500");
  const [price, setPrice] = useState("52.50");
  const [invoice, setInvoice] = useState("TXN-09412");
  const [date, setDate] = useState("2023-10-26");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const total = Number(quantity || 0) * Number(price || 0);

  const totalMeters = transactions.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  const totalPurchase = transactions.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0,
  );

  const filteredTransactions = transactions.filter((item) => {
    const matchesSearch =
      item.invoice.toLowerCase().includes(search.toLowerCase()) ||
      item.fabric.toLowerCase().includes(search.toLowerCase()) ||
      item.supplier.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const clearForm = () => {
    setFabric(fabrics[0]);
    setSupplier(suppliers[0]);
    setQuantity("");
    setPrice("");
    setInvoice("");
    setDate("2023-10-26");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newTransaction: Transaction = {
      id: Date.now(),
      invoice,
      fabric,
      supplier,
      quantity: Number(quantity),
      price: Number(price),
      date: date.split("-").reverse().join("/"),
      status: "Verified",
    };

    setTransactions((prev) => [newTransaction, ...prev]);

    clearForm();
  };

  return (
    <div className="min-h-screen bg-[#F3F6FA] p-4 sm:p-6 lg:px-4 lg:py-2">
      {/* PAGE HEADER */}

      <div className="mb-6">
        <h1 className="text-xl font-bold text-slate-800">Stock Receiving</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage incoming fabric inventory and supplier purchases
        </p>
      </div>

      {/* MAIN GRID */}

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[0.85fr_1.5fr]">
        {/* LEFT - STOCK RECEIVING FORM */}

        <section
          className="card rounded-2xl border border-slate-200
          bg-white shadow-sm"
        >
          <div className="border-b border-slate-100 p-5">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-teal-50 p-2">
                <PackagePlus size={20} className="text-teal-700" />
              </div>

              <div>
                <h2 className="font-bold text-slate-800">Receive New Stock</h2>
                <p className="text-xs text-slate-400">
                  Enter incoming stock details
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 p-5">
            {/* FABRIC */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Fabric
              </label>

              <select
                value={fabric}
                onChange={(e) => setFabric(e.target.value)}
                className={inputClass}
              >
                {fabrics.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* SUPPLIER */}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Supplier
              </label>

              <select
                value={supplier}
                onChange={(e) => setSupplier(e.target.value)}
                className={inputClass}
              >
                {suppliers.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* QUANTITY AND PRICE */}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Quantity in Meters
                </label>

                <input
                  type="number"
                  min="1"
                  required
                  placeholder="Enter quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className={fieldClass}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Cost Per Meter (₹)
                </label>

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  placeholder="Enter price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className={fieldClass}
                />
              </div>
            </div>

            {/* INVOICE AND DATE */}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Invoice Number
                </label>

                <input
                  type="text"
                  required
                  placeholder="TXN-00001"
                  value={invoice}
                  onChange={(e) => setInvoice(e.target.value)}
                  className={fieldClass}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Date Picker
                </label>

                <label
                  className="input input-bordered flex h-11 w-full
                  items-center gap-2 rounded-lg border-slate-200 bg-white
                  focus-within:border-teal-600"
                >
                  <CalendarDays size={17} className="text-slate-400" />

                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full min-w-0 bg-transparent text-sm text-slate-700 outline-none"
                  />
                </label>
              </div>
            </div>

            {/* TOTAL */}

            <div
              className="rounded-xl border border-teal-100
              bg-teal-50 p-4"
            >
              <p className="text-xs font-semibold text-teal-700">
                Total Purchase Amount
              </p>

              <h2 className="mt-1 text-2xl font-bold text-slate-800">
                ₹
                {total.toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </h2>

              <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-600">
                <span>
                  Total: {Number(quantity || 0).toLocaleString("en-IN")} m
                </span>
                <span>Rate: ₹{Number(price || 0).toFixed(2)}</span>
              </div>
            </div>

            {/* BUTTONS */}

            <div className="flex flex-col-reverse gap-3 sm:flex-row">
              <button
                type="button"
                onClick={clearForm}
                className="btn h-11 flex-1 border-slate-200
                  bg-white text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw size={16} />
                Clear Form
              </button>

              <button
                type="submit"
                className="btn h-11 flex-1 border-none
                  bg-[#078B83] text-white hover:bg-[#06766F]"
              >
                <Check size={17} />
                Confirm Stock In
              </button>
            </div>
          </form>
        </section>

        {/* RIGHT - TRANSACTIONS */}

        <section
          className="card min-w-0 overflow-hidden rounded-2xl
          border border-slate-200 bg-white shadow-sm"
        >
          {/* TABLE HEADER */}

          <div
            className="flex flex-col justify-between gap-4
            border-b border-slate-100 p-5 sm:flex-row sm:items-center"
          >
            <div>
              <h2 className="font-bold text-slate-800">
                Recent Stock-In Transactions
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Track all incoming inventory records
              </p>
            </div>

            <div className="flex gap-2">
              <label
                className="input input-bordered flex h-10
                min-w-0 flex-1 items-center gap-2 rounded-lg
                border-slate-200 bg-white sm:w-40 sm:flex-none"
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
                  w-28 rounded-lg border-slate-200 bg-white text-xs"
              >
                <option value="All">All Status</option>
                <option value="Verified">Verified</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
          </div>

          {/* TABLE */}

          <div className="overflow-x-auto">
            <table className="table min-w-[760px]">
              <thead>
                <tr
                  className="bg-slate-50 text-xs font-semibold
                  uppercase text-slate-500"
                >
                  <th>#</th>
                  <th>Invoice ID</th>
                  <th>Fabric Name</th>
                  <th>Supplier</th>
                  <th>Qty (m)</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.map((item, index) => (
                  <tr
                    key={item.id}
                    className="border-b border-slate-100
                      text-xs text-slate-600 hover:bg-slate-50"
                  >
                    <td>{index + 1}</td>

                    <td className="font-semibold text-slate-700">
                      {item.invoice}
                    </td>

                    <td>
                      <div className="flex items-center gap-2">
                        <div
                          className="flex h-9 w-9 shrink-0
                          items-center justify-center rounded-lg
                          bg-teal-50 text-teal-700"
                        >
                          <PackagePlus size={17} />
                        </div>

                        <span className="font-medium text-slate-700">
                          {item.fabric}
                        </span>
                      </div>
                    </td>

                    <td>{item.supplier}</td>

                    <td className="font-semibold text-slate-700">
                      {item.quantity.toLocaleString("en-IN")}
                    </td>

                    <td className="font-medium text-slate-700">
                      ₹{(item.quantity * item.price).toLocaleString("en-IN")}
                    </td>

                    <td className="whitespace-nowrap">{item.date}</td>

                    <td>
                      <span
                        className={`badge border-none px-2 py-3
                        text-[10px] font-semibold ${
                          item.status === "Verified"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-amber-50 text-amber-600"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {filteredTransactions.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      className="py-14 text-center text-sm text-slate-400"
                    >
                      No transactions found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* TABLE FOOTER */}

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

      {/* SUMMARY CARDS */}

      <div
        className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2
        lg:grid-cols-3"
      >
        <div
          className="card rounded-xl border border-slate-200
          bg-white p-5 shadow-sm"
        >
          <p className="text-sm text-slate-500">Total Purchase Amount</p>

          <h3 className="mt-2 text-2xl font-bold text-slate-800">
            ₹{totalPurchase.toLocaleString("en-IN")}
          </h3>

          <p className="mt-1 text-xs text-emerald-600">
            Across all transactions
          </p>
        </div>

        <div
          className="card rounded-xl border border-slate-200
          bg-white p-5 shadow-sm"
        >
          <p className="text-sm text-slate-500">Total Stock Received</p>

          <h3 className="mt-2 text-2xl font-bold text-slate-800">
            {totalMeters.toLocaleString("en-IN")} m
          </h3>

          <p className="mt-1 text-xs text-slate-400">Total meters received</p>
        </div>

        <div
          className="card rounded-xl border border-slate-200
          bg-white p-5 shadow-sm"
        >
          <p className="text-sm text-slate-500">Verified Transactions</p>

          <h3 className="mt-2 text-2xl font-bold text-slate-800">
            {transactions.filter((t) => t.status === "Verified").length}
          </h3>

          <p className="mt-1 text-xs text-emerald-600">Successfully received</p>
        </div>
      </div>
    </div>
  );
}
