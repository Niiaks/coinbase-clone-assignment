import { useState, useEffect } from "react";
import { BiUpArrowAlt } from "react-icons/bi";
import { getAllCryptos, addCrypto } from "../api";

function Explore() {
  const [cryptos, setCryptos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    symbol: "",
    price: "",
    image: "",
    change24h: "",
  });
  const [formMsg, setFormMsg] = useState({ text: "", isError: false });
  const [submitting, setSubmitting] = useState(false);

  async function fetchCryptos() {
    try {
      const data = await getAllCryptos();
      setCryptos(data);
    } catch (err) {
      console.error("Failed to fetch cryptos:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCryptos();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormMsg({ text: "", isError: false });
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        price: parseFloat(form.price),
        change24h: parseFloat(form.change24h),
      };
      const { ok, data } = await addCrypto(payload);
      if (ok) {
        setFormMsg({ text: "Crypto added successfully!", isError: false });
        setForm({ name: "", symbol: "", price: "", image: "", change24h: "" });
        setShowForm(false);
        fetchCryptos();
      } else {
        setFormMsg({ text: data.message || "Failed to add crypto", isError: true });
      }
    } catch {
      setFormMsg({ text: "Something went wrong", isError: true });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-bold mb-2">Explore Crypto</h1>
          <p className="text-gray-500">
            Discover all tradable assets on Coinbase.
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-[#0052FF] text-white px-6 py-3 rounded-full font-semibold text-[15px] hover:bg-[#003ecb] transition-colors"
        >
          {showForm ? "Cancel" : "+ Add Crypto"}
        </button>
      </div>

      {/* Add Crypto Form */}
      {showForm && (
        <div className="bg-[#f5f7fa] rounded-2xl p-8 mb-10">
          <h2 className="text-xl font-semibold mb-6">Add New Cryptocurrency</h2>

          {formMsg.text && (
            <p
              className={`text-sm px-4 py-2 rounded-xl mb-4 ${
                formMsg.isError
                  ? "text-red-600 bg-red-50"
                  : "text-green-600 bg-green-50"
              }`}
            >
              {formMsg.text}
            </p>
          )}

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div>
              <label className="block text-sm text-gray-500 mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="e.g. Bitcoin"
                className="w-full h-[48px] px-4 rounded-xl border border-gray-300 outline-none focus:border-[#0052FF] transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-500 mb-1">Symbol</label>
              <input
                type="text"
                name="symbol"
                value={form.symbol}
                onChange={handleChange}
                required
                placeholder="e.g. BTC"
                className="w-full h-[48px] px-4 rounded-xl border border-gray-300 outline-none focus:border-[#0052FF] transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-500 mb-1">Price ($)</label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                required
                step="any"
                placeholder="e.g. 67432.15"
                className="w-full h-[48px] px-4 rounded-xl border border-gray-300 outline-none focus:border-[#0052FF] transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-500 mb-1">
                24h Change (%)
              </label>
              <input
                type="number"
                name="change24h"
                value={form.change24h}
                onChange={handleChange}
                required
                step="any"
                placeholder="e.g. +2.5"
                className="w-full h-[48px] px-4 rounded-xl border border-gray-300 outline-none focus:border-[#0052FF] transition-colors"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm text-gray-500 mb-1">
                Image URL
              </label>
              <input
                type="url"
                name="image"
                value={form.image}
                onChange={handleChange}
                required
                placeholder="https://example.com/coin.png"
                className="w-full h-[48px] px-4 rounded-xl border border-gray-300 outline-none focus:border-[#0052FF] transition-colors"
              />
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={submitting}
                className="bg-[#0a0b0d] text-white px-8 py-3 rounded-full font-semibold text-[15px] hover:bg-[#1e2025] transition-colors disabled:opacity-50"
              >
                {submitting ? "Adding..." : "Add Cryptocurrency"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Crypto List */}
      {loading ? (
        <p className="text-gray-500 text-center py-12">Loading cryptos...</p>
      ) : cryptos.length === 0 ? (
        <p className="text-gray-500 text-center py-12">
          No cryptocurrencies found.
        </p>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-[2fr_1fr_1fr] sm:grid-cols-[2fr_1fr_1fr_1fr] px-6 py-4 border-b border-gray-100 text-sm font-medium text-gray-400">
            <span>Name</span>
            <span className="text-right">Price</span>
            <span className="text-right">24h Change</span>
            <span className="text-right hidden sm:block">Symbol</span>
          </div>

          {/* Rows */}
          {cryptos.map((crypto) => {
            const isPositive = crypto.change24h >= 0;
            const isNeutral = crypto.change24h === 0;

            return (
              <div
                key={crypto._id}
                className="grid grid-cols-[2fr_1fr_1fr] sm:grid-cols-[2fr_1fr_1fr_1fr] px-6 py-5 border-b border-gray-50 hover:bg-[#f9fafb] transition-colors items-center"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={crypto.image}
                    alt={crypto.name}
                    className="w-10 h-10 rounded-full object-cover"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                  <div>
                    <p className="font-semibold text-[#0a0b0d]">
                      {crypto.name}
                    </p>
                    <p className="text-sm text-gray-400">{crypto.symbol}</p>
                  </div>
                </div>
                <div className="text-right font-medium">
                  ${crypto.price.toLocaleString()}
                </div>
                <div
                  className={`text-right font-semibold flex items-center justify-end gap-1 ${
                    isNeutral
                      ? "text-gray-400"
                      : isPositive
                        ? "text-green-500"
                        : "text-red-500"
                  }`}
                >
                  {!isNeutral && (
                    <BiUpArrowAlt
                      className={`text-lg ${!isPositive ? "rotate-180" : ""}`}
                    />
                  )}
                  {isNeutral
                    ? "--"
                    : `${isPositive ? "+" : ""}${crypto.change24h}%`}
                </div>
                <div className="text-right text-gray-400 font-medium hidden sm:block">
                  {crypto.symbol}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Explore;
