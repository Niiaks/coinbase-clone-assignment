import { useState, useEffect } from "react";
import { BiUpArrowAlt } from "react-icons/bi";

import phoneImage from "../assets/coinbase_phone_image.avif";
import powerfulToolsImage from "../assets/coinbase_powerful_tools_image.avif";
import tradeSuccessfulImage from "../assets/coibase_trade_successful.avif";
import baseUpImage from "../assets/base_up.avif";
import roundedCoinsImage from "../assets/rouded coins.avif";

import { getAllCryptos, getTopGainers, getNewListings } from "../api";

import { COLOR_MAP } from "../data/homeData";

// Convert API crypto object to the display format used by the UI
function formatCrypto(crypto, index) {
  return {
    id: crypto._id || index,
    name: crypto.name,
    symbol: crypto.symbol,
    price: `$${crypto.price.toLocaleString()}`,
    change:
      crypto.change24h === 0
        ? "--"
        : `${crypto.change24h > 0 ? "+" : ""}${crypto.change24h}%`,
    isPositive: crypto.change24h >= 0,
    image: crypto.image,
  };
}

function Home() {
  const [activeTab, setActiveTab] = useState("tradable");
  const [tabData, setTabData] = useState({
    tradable: [],
    gainers: [],
    new: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [all, gainers, newListings] = await Promise.all([
          getAllCryptos(),
          getTopGainers(),
          getNewListings(),
        ]);
        setTabData({
          tradable: all.map(formatCrypto),
          gainers: gainers.map(formatCrypto),
          new: newListings.map(formatCrypto),
        });
      } catch (err) {
        console.error("Failed to fetch crypto data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="flex flex-col w-full text-[#0a0b0d] bg-white m-0 p-0 overflow-x-hidden">
      {/* 1. Hero Section: Phone left, text right */}
      <section className="w-full px-6 sm:px-8 lg:px-12 xl:px-16 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="md:w-1/2 flex flex-col items-start justify-center order-2 md:order-1">
          <img
            src={phoneImage}
            alt="Coinbase Phone App"
            className="w-full max-w-105 sm:max-w-120 lg:max-w-140 xl:max-w-155 drop-shadow-2xl rounded-[56px] object-contain mx-auto md:mx-0"
          />
          <p className="text-[12px] text-[#5b616e] font-normal mt-6 text-left w-full pl-0 md:pl-4">
            Stocks and prediction markets not available in your jurisdiction.
          </p>
        </div>
        <div className="md:w-1/2 flex flex-col items-start order-1 md:order-2">
          <h1 className="text-[52px] sm:text-[60px] lg:text-[76px] font-bold leading-[1.05] mb-4 tracking-[-0.04em] text-[#0a0b0d]">
            The future of finance is here
          </h1>
          <p className="text-[20px] text-[#5b616e] mb-8 font-normal leading-relaxed">
            Trade crypto and more on a platform you can trust.
          </p>
          <div className="flex w-full flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 max-w-lg">
            <input
              type="email"
              placeholder="satoshi@nakamato.com"
              className="px-5 py-4 border border-gray-300 rounded-lg w-full grow text-[17px] outline-none focus:border-[#0052FF] placeholder-[#8a919e] hover:border-gray-400 transition"
            />
            <button className="bg-[#0052FF] text-white px-8 py-4 rounded-full font-semibold text-[17px] hover:bg-[#003ecb] transition-all duration-150 shrink-0 whitespace-nowrap">
              Sign up
            </button>
          </div>
        </div>
      </section>

      {/* 2. Explore / Content Left, Table Right */}
      <section className="w-full bg-[#f5f7fa] py-20 px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14">
          <div className="lg:w-[56%] xl:w-[55%] flex flex-col items-start justify-center">
            <h2 className="text-[36px] md:text-[44px] font-semibold mb-4 tracking-[-0.02em] leading-[1.1] text-[#0a0b0d]">
              Explore crypto like Bitcoin, Ethereum, and Dogecoin.
            </h2>
            <p className="text-[18px] text-[#5b616e] mb-8 font-normal leading-relaxed">
              Simply and securely buy, sell, and manage hundreds of
              cryptocurrencies.
            </p>
            <button className="bg-[#0a0b0d] text-white px-7 py-3.5 rounded-full font-semibold text-[16px] hover:bg-[#1e2025] transition-all duration-150">
              Explore more assets
            </button>
          </div>

          <div className="lg:w-[44%] xl:w-[45%] w-full flex justify-end">
            <div className="w-full max-w-4xl rounded-[30px] overflow-hidden shadow-2xl bg-[#0b0f14] text-white border border-white/10 px-6 sm:px-8 py-8 sm:py-10">
              <div className="flex items-center gap-8 text-sm font-semibold mb-8">
                <button
                  className={`px-4 py-2 rounded-full transition ${activeTab === "tradable" ? "bg-[#1b2330] text-white" : "text-white/60 hover:text-white"}`}
                  onClick={() => setActiveTab("tradable")}
                >
                  Tradable
                </button>
                <button
                  className={`px-4 py-2 rounded-full transition ${activeTab === "gainers" ? "bg-[#1b2330] text-white" : "text-white/60 hover:text-white"}`}
                  onClick={() => setActiveTab("gainers")}
                >
                  Top gainers
                </button>
                <button
                  className={`px-4 py-2 rounded-full transition ${activeTab === "new" ? "bg-[#1b2330] text-white" : "text-white/60 hover:text-white"}`}
                  onClick={() => setActiveTab("new")}
                >
                  New on Coinbase
                </button>
              </div>

              {loading ? (
                <div className="flex flex-col space-y-8 py-4">
                  <p className="text-white/50 text-center">Loading...</p>
                </div>
              ) : (
                <div className="flex flex-col space-y-8">
                  {tabData[activeTab].map((asset) => {
                    const colors = COLOR_MAP[asset.symbol] || {
                      bg: "bg-white/10",
                      text: "text-white",
                    };
                    const isNeutral = asset.change === "--";

                    return (
                      <div
                        key={`${activeTab}-${asset.id}`}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-4 sm:gap-5">
                          {asset.image ? (
                            <img
                              src={asset.image}
                              alt={asset.name}
                              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover"
                            />
                          ) : (
                            <div
                              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center ${colors.bg} ${colors.text} font-bold text-xl sm:text-2xl`}
                            >
                              {asset.symbol?.[0]}
                            </div>
                          )}
                          <div>
                            <div className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
                              {asset.name}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-1">
                          <div className="text-2xl sm:text-3xl font-medium text-white">
                            {asset.price}
                          </div>
                          <div
                            className={`flex items-center gap-1 text-lg font-semibold ${isNeutral ? "text-white/50" : asset.isPositive === false ? "text-[#f87171]" : "text-green-400"}`}
                          >
                            {!isNeutral && (
                              <BiUpArrowAlt
                                className={`text-xl ${asset.isPositive === false ? "rotate-180" : ""}`}
                              />
                            )}
                            <span>{asset.change}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Powerful Tools (Left Image, Right Text) */}
      <section className="w-full px-6 sm:px-8 lg:px-12 xl:px-44 py-24 flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2 w-full flex justify-center">
          <img
            src={powerfulToolsImage}
            alt="Powerful Trading Tools"
            className="w-full max-w-125 object-contain rounded-[56px]  shadow-lg"
          />
        </div>
        <div className="md:w-1/2 flex flex-col items-start justify-center">
          <h2 className="text-[40px] md:text-[48px] font-bold leading-[1.1] mb-6 tracking-[-0.03em] text-[#0a0b0d]">
            Powerful tools, designed for the advanced trader.
          </h2>
          <p className="text-[18px] text-[#5b616e] mb-8 font-normal leading-relaxed">
            Powerful analytical tools with the safety and security of Coinbase
            deliver the ultimate trading experience. Tap into sophisticated
            charting capabilities, real-time order books, and deep liquidity
            across hundreds of markets.
          </p>
          <button className="bg-[#0a0b0d] text-white px-8 py-4 rounded-full font-semibold text-[16px] hover:bg-[#1e2025] transition-all duration-150">
            Start trading
          </button>
        </div>
      </section>

      {/* 4. Coinbase One (Left Info, Right Image) */}
      <section className="w-full px-6 sm:px-8 lg:px-12 xl:xl:px-44 py-24 flex flex-col md:flex-row items-center gap-16 border-t border-gray-100">
        <div className="md:w-1/2 flex flex-col items-start">
          <div className="bg-[#ffffff] text-[#919191] text-lg font-normal px-3 py-1 rounded-xl mb-6 flex flex-row items-center gap-2 border border-[#ececec]">
            <span className="text-[#2944f0]">C</span>
            Coinbase One
          </div>
          <h2 className="text-[40px] md:text-[48px] font-bold leading-[1.1] mb-6 tracking-[-0.03em] text-[#0a0b0d]">
            Zero trading fees, more rewards.
          </h2>
          <p className="text-[18px] text-[#5b616e] mb-8 font-normal leading-relaxed">
            Get more out of crypto with one membership: zero trading fees,
            boosted rewards, priority support, and more.
          </p>
          <button className="bg-[#0a0b0d] text-white px-8 py-4 rounded-full font-semibold text-[16px] hover:bg-[#1e2025] transition-all duration-150">
            Claim free trial
          </button>
        </div>
        <div className="md:w-1/2 w-full flex justify-center">
          <img
            src={tradeSuccessfulImage}
            alt="Trade Successful"
            className="w-full max-w-112.5 object-contain"
          />
        </div>
      </section>

      {/* 5. Base App (Left Image, Right Info) */}
      <section className="w-full px-6 sm:px-8 lg:px-12 xl:xl:px-44 py-24 flex flex-col md:flex-row items-center gap-16 border-t border-gray-100">
        <div className="md:w-1/2 w-full flex justify-center">
          <img
            src={baseUpImage}
            alt="Base App"
            className="w-full max-w-125 object-contain drop-shadow-xl rounded-xl"
          />
        </div>
        <div className="md:w-1/2 flex flex-col items-start">
          <div className="bg-[#ffffff] text-[#919191] text-lg font-normal px-3 py-1 rounded-xl mb-6 flex items-center gap-2 border border-[#ececec]">
            {" "}
            <span className="text-[#2944f0]">C</span>
            BASE APP
          </div>
          <h2 className="text-[40px] md:text-[48px] font-bold leading-[1.1] mb-6 tracking-[-0.03em] text-[#0a0b0d]">
            Countless ways to earn crypto with the Base App.
          </h2>
          <p className="text-[18px] text-[#5b616e] mb-8 font-normal leading-relaxed">
            An everything app to trade, create, discover, and chat, all in one
            place.
          </p>
          <button className="bg-[#0a0b0d] text-white px-8 py-4 rounded-full font-semibold text-[16px] hover:bg-[#e5e5e5] transition-all duration-150">
            Learn more
          </button>
        </div>
      </section>

      {/* 6. Learn Section */}
      <section className="w-full bg-[#f7f9fc] py-24">
        <div className="px-6 sm:px-8 lg:px-12 xl:px-44">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="max-w-3xl">
              <h2 className="text-[52px] sm:text-[60px] xl:text-[64px] font-semibold leading-[1.05] text-[#0A0B0D]">
                New to crypto?
                <br />
                Learn some crypto basics
              </h2>
            </div>
            <div className="max-w-xl">
              <p className="text-[18px] text-[#5B616E] leading-relaxed">
                Beginner guides, practical tips, and market updates for
                first-timers, experienced investors, and everyone in between.
              </p>
              <button className="mt-6 bg-[#0a0b0d] text-white px-7 py-3.5 rounded-full font-semibold text-[16px] hover:bg-[#1e2025] transition-all duration-150">
                Read more
              </button>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            <div className="bg-white rounded-3xl overflow-hidden flex flex-col">
              <div className="h-[210px] bg-black flex items-center justify-center">
                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#1d4ed8] to-[#60a5fa] flex items-center justify-center text-white text-3xl font-bold">
                  $USDC
                </div>
              </div>
              <div className="pt-6 px-6 pb-8">
                <h3 className="text-[24px] font-semibold text-[#0A0B0D] leading-[1.3] mb-3">
                  What is a crypto wallet?
                </h3>
                <p className="text-[16px] text-[#5B616E] leading-relaxed">
                  Everything you need to know about setting up and using a
                  crypto wallet.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden flex flex-col">
              <div className="h-[210px] bg-[#0b5cff] flex items-center justify-center">
                <div className="w-28 h-20 bg-white rounded-2xl flex items-center justify-center text-[#0b5cff] font-bold text-xl">
                  Banking
                </div>
              </div>
              <div className="pt-6 px-6 pb-8">
                <h3 className="text-[24px] font-semibold text-[#0A0B0D] leading-[1.3] mb-3">
                  How to send crypto
                </h3>
                <p className="text-[16px] text-[#5B616E] leading-relaxed">
                  A step-by-step guide to sending crypto to friends and family
                  around the world.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden flex flex-col">
              <div className="h-[210px] bg-[#e5e7eb] flex items-center justify-center">
                <div className="w-28 h-28 rounded-full bg-white shadow-inner flex items-center justify-center text-[#0A0B0D] font-bold text-xl">
                  ✋💰
                </div>
              </div>
              <div className="pt-6 px-6 pb-8">
                <h3 className="text-[24px] font-semibold text-[#0A0B0D] leading-[1.3] mb-3">
                  What is a blockchain?
                </h3>
                <p className="text-[16px] text-[#5B616E] leading-relaxed">
                  The technology behind Bitcoin, Ethereum, and thousands of
                  other digital currencies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA / Take control of your money */}
      <section className="w-full bg-white py-24">
        <div className="px-6 sm:px-8 lg:px-12 xl:px-16 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2 flex flex-col items-start">
            <h2 className="text-[40px] md:text-[52px] font-bold leading-[1.1] mb-4 tracking-[-0.03em] text-[#0a0b0d]">
              Take control of your money
            </h2>
            <p className="text-[18px] text-[#5b616e] mb-8 font-normal">
              Start your portfolio today and discover crypto
            </p>
            <div className="flex w-full flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 max-w-lg">
              <input
                type="email"
                placeholder="satoshi@nakamato.com"
                className="px-5 py-4 border border-gray-300 rounded-lg w-full grow text-[17px] outline-none focus:border-[#0052FF] placeholder-[#8a919e] hover:border-gray-400 transition"
              />
              <button className="bg-[#0052FF] text-white px-8 py-4 rounded-full font-semibold text-[17px] hover:bg-[#003ecb] transition-all duration-150 shrink-0 whitespace-nowrap">
                Sign up
              </button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img
              src={roundedCoinsImage}
              alt="Crypto coins"
              className="w-full max-w-112.5 object-contain drop-shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* 8. Disclaimer / Legal Text */}
      <section className="w-full bg-white border-t border-gray-100 pt-16 pb-8">
        <div className="px-6 sm:px-8 lg:px-12 xl:px-16 text-center flex flex-col items-center">
          <p className="text-[13px] text-[#8a919e] font-medium leading-relaxed mb-4 max-w-3xl">
            DEX trading is offered by Coinbase Bermuda Technologies Ltd.
          </p>
          <p className="text-[13px] text-[#a1a7b3]  font-normal max-w-3xl">
            Products and features may not be available in all regions.
            Information is for informational purposes only, and is not (i) an
            offer, or solicitation of an offer, to invest in, or to buy or sell,
            any interests or shares, or to participate in any investment or
            trading strategy or (ii) intended to provide accounting, legal, or
            tax advice, or investment recommendations. Trading cryptocurrency
            comes with risk. Past performance does not guarantee future results.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;
