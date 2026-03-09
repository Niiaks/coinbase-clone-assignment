import FeatureItem from "./FeatureItem";
import logo from "../../assets/coinbase_logo.svg";

const MENU_DATA = {
  Individuals: {
    left: [
      {
        title: "Buy and sell",
        subtitle: "Buy, sell, and use crypto",
        icon: "💱",
      },
      {
        title: "Base App",
        subtitle: "Post, earn, trade, and chat, all in one place",
        icon: "📱",
      },
      {
        title: "Coinbase One",
        subtitle: "Get zero trading fees and more",
        icon: "⭐",
      },
      {
        title: "Private Client",
        subtitle: "For trusts, family offices, UHNWIs",
        icon: "🔒",
      },
      { title: "Onchain", subtitle: "", icon: "🔗" },
    ],
    right: [
      {
        title: "Advanced",
        subtitle: "Professional-grade trading tools",
        icon: "📊",
      },
      {
        title: "Earn",
        subtitle: "Stake your crypto and earn rewards",
        icon: "💰",
      },
      {
        title: "Coinbase Wealth",
        subtitle: "Institutional-grade services for UHNW",
        icon: "🏦",
      },
      {
        title: "Credit Card",
        subtitle: "Earn up to 4% bitcoin back",
        icon: "💳",
      },
      { title: "Debit Card", subtitle: "", icon: "🪙" },
    ],
    hero: {
      heading: "System Update 2025",
      subheading: "The next chapter of Coinbase. Live on X 12/17.",
      link: "Learn more",
    },
  },
  Businesses: {
    left: [
      {
        title: "Commerce",
        subtitle: "Accept crypto payments online",
        icon: "🛒",
      },
      {
        title: "Payments",
        subtitle: "Send and receive global payments",
        icon: "💸",
      },
      {
        title: "Onramp",
        subtitle: "Fiat-to-crypto conversion APIs",
        icon: "🔄",
      },
    ],
    right: [
      {
        title: "Token Manager",
        subtitle: "Create and manage your tokens",
        icon: "🪙",
      },
      {
        title: "Asset Listings",
        subtitle: "List your token on Coinbase",
        icon: "📋",
      },
    ],
    hero: {
      heading: "Coinbase for Business",
      subheading: "Accept crypto payments and grow your business globally.",
      link: "Learn more",
    },
  },
  Institutions: {
    left: [
      {
        title: "Prime",
        subtitle: "Institutional trading and custody",
        icon: "🏛️",
      },
      {
        title: "Exchange",
        subtitle: "Deep liquidity spot markets",
        icon: "📈",
      },
      {
        title: "Staking",
        subtitle: "Earn rewards on institutional scale",
        icon: "💎",
      },
    ],
    right: [
      {
        title: "International Exchange",
        subtitle: "Global market access",
        icon: "🌐",
      },
      {
        title: "Derivatives Exchange",
        subtitle: "Trade derivatives products",
        icon: "📉",
      },
      {
        title: "Verified Pools",
        subtitle: "Compliant DeFi liquidity",
        icon: "🔐",
      },
    ],
    hero: {
      heading: "Institutional Solutions",
      subheading: "Enterprise-grade infrastructure for digital assets.",
      link: "Learn more",
    },
  },
  Developers: {
    left: [
      {
        title: "Developer Platform",
        subtitle: "Build apps on Coinbase",
        icon: "⚡",
      },
      { title: "Base", subtitle: "Build on Ethereum L2", icon: "🔵" },
      { title: "Wallets", subtitle: "Smart wallet integrations", icon: "👛" },
    ],
    right: [
      {
        title: "OnchainKit",
        subtitle: "Build onchain applications fast",
        icon: "🧰",
      },
      {
        title: "Data API",
        subtitle: "Access blockchain data at scale",
        icon: "🗄️",
      },
      {
        title: "AgentKit",
        subtitle: "AI-powered blockchain interactions",
        icon: "🤖",
      },
    ],
    hero: {
      heading: "Build with Coinbase",
      subheading: "APIs, SDKs, and tools to build the future of finance.",
      link: "Learn more",
    },
  },
  Company: {
    left: [
      { title: "About", subtitle: "Learn about our mission", icon: "ℹ️" },
      { title: "Careers", subtitle: "Join the Coinbase team", icon: "💼" },
      { title: "Blog", subtitle: "Latest news and updates", icon: "📝" },
    ],
    right: [
      { title: "Press", subtitle: "Media resources and contacts", icon: "📰" },
      { title: "Security", subtitle: "How we protect your assets", icon: "🛡️" },
      { title: "Investors", subtitle: "Shareholder information", icon: "📊" },
    ],
    hero: {
      heading: "About Coinbase",
      subheading: "Creating an open financial system for the world.",
      link: "Learn more",
    },
  },
};

function MegaMenu({ activeKey }) {
  const data = MENU_DATA[activeKey];
  if (!data) return null;

  return (
    <div className="absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-2xl z-50">
      <div className="max-w-7xl mx-auto px-8 lg:px-10 py-10">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Left: Feature Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
              <div className="flex flex-col">
                {data.left.map((item) => (
                  <FeatureItem
                    key={item.title}
                    title={item.title}
                    subtitle={item.subtitle}
                    icon={item.icon}
                  />
                ))}
              </div>
              <div className="flex flex-col">
                {data.right.map((item) => (
                  <FeatureItem
                    key={item.title}
                    title={item.title}
                    subtitle={item.subtitle}
                    icon={item.icon}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right: Hero Announcement */}
          <div className="lg:w-85 xl:w-95 shrink-0">
            <div className="flex items-start gap-5 p-6 rounded-2xl bg-[#f7f9fc] border border-gray-100">
              {/* Blue gradient icon */}
              <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-[#0052FF] to-[#003ecb] flex items-center justify-center shrink-0 shadow-lg">
                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center">
                  <img src={logo} alt="Coinbase" className="h-4" />
                </div>
              </div>
              {/* Text */}
              <div className="flex flex-col gap-2">
                <h3 className="text-[18px] font-bold text-[#0a0b0d] leading-tight">
                  {data.hero.heading}
                </h3>
                <p className="text-[14px] text-[#5b616e] leading-relaxed">
                  {data.hero.subheading}
                </p>
                <span className="text-[14px] font-bold text-[#0a0b0d] underline underline-offset-2 cursor-pointer hover:text-[#0052FF] transition-colors duration-150 mt-1">
                  {data.hero.link}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MegaMenu;
