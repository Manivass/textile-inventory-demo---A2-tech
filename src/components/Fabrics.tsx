import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  X,
  LayoutDashboard,
  Shirt,
  Package,
  Users,
  ShoppingBag,
  ChartNoAxesColumn,
  Settings,
  UserCircle,
  ChevronDown,
} from "lucide-react";

type Fabric = {
  id: number;
  name: string;
  sku: string;
  category: string;
  color: string;
  stock: number;
  price: number;
  image: string;
  composition: string;
  weight: string;
  width: string;
  origin: string;
  moq: string;
};

const initialFabrics: Fabric[] = [
  {
    id: 1,
    name: "Silk Blossom",
    sku: "TF-SKU-001",
    category: "Silk",
    color: "Teal Floral",
    stock: 1250,
    price: 45,
    image: "https://images.unsplash.com/photo-1604881988758-f76ad2f7aac1?w=300",
    composition: "100% Silk",
    weight: "16mm",
    width: "140cm",
    origin: "Italy",
    moq: "5m",
  },
  {
    id: 2,
    name: "Linen Weave",
    sku: "TF-SKU-004",
    category: "Linen",
    color: "Natural Beige",
    stock: 890,
    price: 28.5,
    image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=300",
    composition: "100% Linen",
    weight: "180 GSM",
    width: "150cm",
    origin: "India",
    moq: "10m",
  },
  {
    id: 3,
    name: "Wool Suiting",
    sku: "TF-SKU-009",
    category: "Wool",
    color: "Charcoal Grey",
    stock: 420,
    price: 35,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300",
    composition: "100% Wool",
    weight: "220 GSM",
    width: "145cm",
    origin: "Australia",
    moq: "5m",
  },
  {
    id: 4,
    name: "Denim Classic",
    sku: "TF-SKU-010",
    category: "Denim",
    color: "Indigo Blue",
    stock: 650,
    price: 32,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300",
    composition: "98% Cotton, 2% Elastane",
    weight: "320 GSM",
    width: "150cm",
    origin: "India",
    moq: "10m",
  },
  {
    id: 5,
    name: "Cotton Premium",
    sku: "TF-SKU-012",
    category: "Cotton",
    color: "Natural Beige",
    stock: 780,
    price: 22,
    image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=300",
    composition: "100% Cotton",
    weight: "160 GSM",
    width: "140cm",
    origin: "India",
    moq: "5m",
  },
  {
    id: 6,
    name: "Silk Charmeuse",
    sku: "TF-SKU-015",
    category: "Silk",
    color: "Ivory",
    stock: 95,
    price: 52,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300",
    composition: "100% Silk",
    weight: "19mm",
    width: "140cm",
    origin: "Italy",
    moq: "5m",
  },
  {
    id: 7,
    name: "Cotton Twill",
    sku: "TF-SKU-018",
    category: "Cotton",
    color: "Charcoal",
    stock: 320,
    price: 25,
    image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=300",
    composition: "100% Cotton",
    weight: "200 GSM",
    width: "150cm",
    origin: "India",
    moq: "10m",
  },
  {
    id: 8,
    name: "Wool Blend",
    sku: "TF-SKU-020",
    category: "Wool",
    color: "Navy Blue",
    stock: 560,
    price: 40,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300",
    composition: "80% Wool, 20% Polyester",
    weight: "240 GSM",
    width: "145cm",
    origin: "Australia",
    moq: "5m",
  },
];

const categories = [
  "All Fabrics",
  "Cotton",
  "Linen",
  "Silk",
  "Wool",
  "Denim",
  "Knits - Silk",
];

export default function Fabrics() {
  const [fabrics, setFabrics] = useState(initialFabrics);
  const [activeCategory, setActiveCategory] = useState("All Fabrics");
  const [search, setSearch] = useState("");
  const [selectedFabric, setSelectedFabric] = useState<Fabric | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingFabric, setEditingFabric] = useState<Fabric | null>(null);

  const filteredFabrics = useMemo(() => {
    return fabrics.filter((fabric) => {
      const matchesCategory =
        activeCategory === "All Fabrics" ||
        (activeCategory === "Knits - Silk"
          ? fabric.category === "Silk"
          : fabric.category === activeCategory);

      const matchesSearch =
        fabric.name.toLowerCase().includes(search.toLowerCase()) ||
        fabric.sku.toLowerCase().includes(search.toLowerCase()) ||
        fabric.category.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [fabrics, activeCategory, search]);

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const fabric: Fabric = {
      id: editingFabric?.id ?? Date.now(),
      name: String(form.get("name")),
      sku: String(form.get("sku")),
      category: String(form.get("category")),
      color: String(form.get("color")),
      stock: Number(form.get("stock")),
      price: Number(form.get("price")),
      image:
        editingFabric?.image ||
        "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=300",
      composition: String(form.get("composition") || "100% Cotton"),
      weight: String(form.get("weight") || "180 GSM"),
      width: String(form.get("width") || "140cm"),
      origin: String(form.get("origin") || "India"),
      moq: String(form.get("moq") || "5m"),
    };

    if (editingFabric) {
      setFabrics((prev) =>
        prev.map((item) => (item.id === editingFabric.id ? fabric : item)),
      );
    } else {
      setFabrics((prev) => [fabric, ...prev]);
    }

    setShowForm(false);
    setEditingFabric(null);
  };

  const openEdit = (fabric: Fabric) => {
    setEditingFabric(fabric);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-[#F3F6FA]">
      {/* PAGE HEADER */}

      <div
        className="mb-7 flex flex-col justify-between gap-4
        lg:flex-row lg:items-center"
      >
        <h1 className="text-2xl font-bold text-slate-800">
          Fabrics Management
        </h1>

        <div className="flex items-center gap-3">
          <label
            className="input input-bordered flex h-11
            min-w-0 flex-1 items-center gap-2 rounded-xl
            border-slate-200 bg-white lg:w-[420px] lg:flex-none"
          >
            <Search size={19} className="text-slate-400" />

            <input
              type="search"
              placeholder="Search fabrics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="grow text-sm text-slate-700 placeholder:text-slate-400"
            />
          </label>

          <button className="btn btn-ghost btn-circle hidden sm:flex">
            <UserCircle size={24} className="text-slate-600" />
          </button>
        </div>
      </div>

      {/* FILTERS */}

      <div
        className="mb-6 flex flex-wrap items-center
        justify-between gap-4"
      >
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`btn btn-sm rounded-full px-4 font-medium
                ${
                  activeCategory === category
                    ? "border-[#078B83] bg-[#078B83] text-white hover:bg-[#06766F]"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#078B83] hover:bg-white"
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        <button
          onClick={() => {
            setEditingFabric(null);
            setShowForm(true);
          }}
          className="btn h-11 border-none bg-[#078B83]
            px-5 text-white hover:bg-[#06766F]"
        >
          <Plus size={19} />
          Add New Fabric
        </button>
      </div>

      {/* INVENTORY TABLE */}

      <div
        className="card overflow-hidden rounded-2xl
        border border-slate-200 bg-white shadow-sm"
      >
        <div className="flex items-center justify-between p-4 sm:px-5">
          <h2 className="text-base font-bold text-slate-800">
            Fabric Inventory
            <span className="ml-2 text-sm font-normal text-slate-400">
              ({filteredFabrics.length} items)
            </span>
          </h2>
        </div>

        <div className="overflow-x-auto px-4 pb-4 sm:px-5">
          <table className="table min-w-[950px]">
            <thead>
              <tr
                className="bg-slate-100 text-xs font-semibold
                text-slate-700"
              >
                <th className="rounded-tl-lg">Fabric Thumb</th>
                <th>Fabric Name</th>
                <th>SKU</th>
                <th>Category</th>
                <th>Color</th>
                <th>Stock</th>
                <th>Price per Meter</th>
                <th className="rounded-tr-lg text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredFabrics.map((fabric) => (
                <tr
                  key={fabric.id}
                  className="border-b border-slate-100
                    text-sm text-slate-700 transition
                    hover:bg-[#F0F7FA]"
                >
                  <td>
                    <img
                      src={fabric.image}
                      alt={fabric.name}
                      className="h-11 w-11 rounded-lg border
                        border-slate-200 object-cover"
                    />
                  </td>

                  <td className="font-semibold text-slate-800">
                    {fabric.name}
                  </td>

                  <td className="text-slate-500">{fabric.sku}</td>

                  <td>{fabric.category}</td>

                  <td>
                    <div className="flex items-center gap-2">
                      <img
                        src={fabric.image}
                        alt=""
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                      <span>{fabric.color}</span>
                    </div>
                  </td>

                  <td className="font-medium">
                    {fabric.stock.toLocaleString()} m
                  </td>

                  <td className="font-medium">${fabric.price.toFixed(2)}</td>

                  <td>
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => setSelectedFabric(fabric)}
                        className="btn btn-ghost btn-sm btn-square
                          text-slate-600 hover:text-[#078B83]"
                        title="View fabric"
                      >
                        <Eye size={18} />
                      </button>

                      <button
                        onClick={() => openEdit(fabric)}
                        className="btn btn-ghost btn-sm btn-square
                          text-slate-600 hover:text-blue-600"
                        title="Edit fabric"
                      >
                        <Pencil size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredFabrics.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    No fabrics found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* FABRIC DETAILS MODAL */}

      {selectedFabric && (
        <div className="modal modal-open z-[60] p-3">
          <div className="modal-box max-w-2xl rounded-2xl bg-white p-0">
            <div
              className="flex items-center justify-between
              border-b border-slate-200 px-5 py-4"
            >
              <h3 className="font-bold text-slate-800">
                Fabric Details - {selectedFabric.name}
              </h3>

              <button
                onClick={() => setSelectedFabric(null)}
                className="btn btn-ghost btn-sm btn-square"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid gap-5 p-5 sm:grid-cols-2">
              <div className="space-y-4">
                <div className="flex gap-3">
                  <img
                    src={selectedFabric.image}
                    alt={selectedFabric.name}
                    className="h-24 w-24 rounded-xl object-cover"
                  />

                  <div className="space-y-1 text-sm">
                    <p className="font-bold text-slate-800">
                      {selectedFabric.name}
                    </p>
                    <p className="text-slate-500">SKU: {selectedFabric.sku}</p>
                    <p className="text-slate-500">
                      Category: {selectedFabric.category}
                    </p>
                    <p className="text-slate-500">
                      Composition: {selectedFabric.composition}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold text-slate-800">
                    Specifications
                  </h4>

                  {[
                    ["Weight", selectedFabric.weight],
                    ["Width", selectedFabric.width],
                    ["Origin", selectedFabric.origin],
                    ["MOQ", selectedFabric.moq],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex justify-between py-1.5 text-sm"
                    >
                      <span className="text-slate-500">{label}:</span>
                      <span className="font-medium text-slate-800">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="mb-2 font-semibold text-slate-800">
                    Stock Status
                  </h4>

                  <span
                    className={`badge border-none ${
                      selectedFabric.stock < 150
                        ? "bg-red-50 text-red-600"
                        : "bg-green-50 text-green-600"
                    }`}
                  >
                    {selectedFabric.stock < 150 ? "Low Stock" : "Available"}
                  </span>
                </div>

                <p className="text-sm font-semibold text-slate-800">
                  Price: ${selectedFabric.price.toFixed(2)} / meter
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <img
                  src={selectedFabric.image}
                  alt={selectedFabric.name}
                  className="h-64 w-full rounded-xl object-cover"
                />

                <p className="text-xs text-slate-400">{selectedFabric.color}</p>
              </div>
            </div>

            <div
              className="flex justify-end border-t
              border-slate-200 p-4"
            >
              <button
                onClick={() => setSelectedFabric(null)}
                className="btn btn-sm border-none bg-[#078B83]
                  px-5 text-white hover:bg-[#06766F]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD / EDIT FABRIC MODAL */}

      {showForm && (
        <div className="modal modal-open z-[60] p-3">
          <div className="modal-box max-w-lg rounded-2xl bg-white">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-800">
                {editingFabric ? "Edit Fabric" : "Add New Fabric"}
              </h3>

              <button
                onClick={() => {
                  setShowForm(false);
                  setEditingFabric(null);
                }}
                className="btn btn-ghost btn-sm btn-square"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  { label: "Fabric Name", name: "name", type: "text" },
                  { label: "SKU", name: "sku", type: "text" },
                  { label: "Color", name: "color", type: "text" },
                  { label: "Stock (meters)", name: "stock", type: "number" },
                  { label: "Price per Meter", name: "price", type: "number" },
                  { label: "Composition", name: "composition", type: "text" },
                  { label: "Weight", name: "weight", type: "text" },
                  { label: "Width", name: "width", type: "text" },
                  { label: "Origin", name: "origin", type: "text" },
                  { label: "MOQ", name: "moq", type: "text" },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="label text-sm font-medium text-slate-700">
                      {field.label}
                    </label>

                    <input
                      required
                      name={field.name}
                      type={field.type}
                      step={field.type === "number" ? "any" : undefined}
                      min={field.type === "number" ? "0" : undefined}

                      defaultValue={
                        editingFabric
                          ? String(editingFabric[field.name as keyof Fabric])
                          : ""
                      }
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                      className="input input-bordered h-11 w-full bg-white border border-slate-200"
                    />
                  </div>
                ))}

                <div>
                  <label className="label text-sm font-medium text-slate-700">
                    Category
                  </label>

                  <select
                    name="category"
                    defaultValue={editingFabric?.category || "Cotton"}
                    className="select select-bordered h-11 w-full bg-white border border-slate-200"
                  >
                    <option>Cotton</option>
                    <option>Linen</option>
                    <option>Silk</option>
                    <option>Wool</option>
                    <option>Denim</option>
                  </select>
                </div>
              </div>

              <div className="modal-action">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingFabric(null);
                  }}
                  className="btn btn-ghost border border-slate-300 text-slate-800 hover:bg-slate-600 hover:text-white"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn border-none bg-[#078B83] text-white
                    hover:bg-[#06766F]"
                >
                  {editingFabric ? "Update Fabric" : "Save Fabric"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
