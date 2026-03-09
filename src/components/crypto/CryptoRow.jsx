function CryptoRow({ crypto, index, isDark = false }) {
  const rowStyles = isDark
    ? "border-b border-white/10 hover:bg-white/5"
    : "border-b border-gray-100 hover:bg-gray-50";

  const indexColor = isDark ? "text-white/50" : "text-gray-400";
  const badgeBg = isDark
    ? "bg-white/10 text-white"
    : "bg-blue-100 text-[#0052FF]";
  const nameColor = isDark ? "text-white" : "text-gray-900";
  const symbolColor = isDark ? "text-white/60" : "text-gray-500";
  const priceColor = isDark ? "text-white" : "text-gray-900";
  const marketCapColor = isDark ? "text-white" : "text-gray-900";
  const buttonClasses = isDark
    ? "bg-white text-black px-4 py-2 rounded-full font-semibold text-[14px] hover:bg-white/90 transition"
    : "bg-[#0052FF] text-white px-4 py-2 rounded-full font-semibold text-[14px] hover:bg-[#0040CB] transition";

  return (
    <tr className={`${rowStyles} transition cursor-pointer group`}>
      <td className="px-6 py-4">
        <div className="flex items-center">
          <span className={`${indexColor} w-6 text-sm`}>{index}</span>
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 shrink-0 ${badgeBg}`}
          >
            {crypto.symbol[0]}
          </div>
          <div className="flex items-center">
            <span className={`font-semibold text-[16px] mr-2 ${nameColor}`}>
              {crypto.name}
            </span>
            <span className={`text-[16px] ${symbolColor}`}>
              {crypto.symbol}
            </span>
          </div>
        </div>
      </td>
      <td
        className={`px-6 py-4 text-[16px] font-semibold text-right ${priceColor}`}
      >
        {crypto.price}
      </td>
      <td
        className={`px-6 py-4 text-[16px] font-semibold text-right ${crypto.isPositive ? "text-[#4ade80]" : "text-[#f87171]"}`}
      >
        {crypto.change}
      </td>
      <td
        className={`px-6 py-4 text-[16px] font-semibold text-right ${marketCapColor}`}
      >
        --
      </td>
      <td className="px-6 py-4 text-right">
        <button
          className={`${buttonClasses} opacity-0 group-hover:opacity-100`}
        >
          Buy {crypto.symbol}
        </button>
      </td>
    </tr>
  );
}

export default CryptoRow;
