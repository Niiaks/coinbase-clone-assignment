import { useState } from "react";
import { BiSearch, BiCheck } from "react-icons/bi";
import { LANGUAGES } from "../../data/navData";

function LanguagePanel({ onMouseEnter, onMouseLeave }) {
  const [selected, setSelected] = useState("English – Global");
  const [query, setQuery] = useState("");

  const filtered = LANGUAGES.filter(
    (l) =>
      l.language.toLowerCase().includes(query.toLowerCase()) ||
      l.region.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div
      className="absolute right-0 top-full mt-6 w-85 bg-white border border-[#e8e8e8] rounded-2xl shadow-xl overflow-hidden z-50"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="px-5 pt-5 pb-3">
        <h2 className="text-[16px] font-semibold text-[#0a0b0d] mb-4">
          Language and region
        </h2>

        {/* Search */}
        <div className="flex items-center gap-2 bg-[#f5f7fa] border border-[#e8e8e8] rounded-xl px-3 h-10">
          <BiSearch className="w-4 h-4 text-gray-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="bg-transparent text-sm text-[#0a0b0d] placeholder-gray-400 outline-none w-full"
          />
        </div>
      </div>

      {/* Language List */}
      <ul className="max-h-80 overflow-y-auto px-2 pb-3">
        {filtered.map((item) => {
          const key = `${item.language} – ${item.region}`;
          const isActive = selected === key;
          return (
            <li key={key}>
              <button
                onClick={() => setSelected(key)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-colors hover:bg-[#f2f2f2] `}
              >
                <div>
                  <p className={`text-sm font-medium text-[#0a0b0d]`}>
                    {item.language}
                  </p>
                  <p className="text-xs text-gray-400">{item.region}</p>
                </div>
                {isActive && (
                  <BiCheck className="w-5 h-5 text-[#068a25] shrink-0" />
                )}
              </button>
            </li>
          );
        })}
        {filtered.length === 0 && (
          <li className="px-3 py-4 text-sm text-gray-400 text-center">
            No results found
          </li>
        )}
      </ul>
    </div>
  );
}

export default LanguagePanel;
