import { BiGlobe } from "react-icons/bi";
import { FaTwitter, FaLinkedinIn, FaInstagram, FaTiktok } from "react-icons/fa";
import logo from "../../assets/coinbase_logo.svg";

import {
  company,
  learn,
  individuals,
  businesses,
  institutions,
  developers,
  support,
  assetPrices,
  stockPrices,
  linkHeading,
  linkBase,
} from "../../data/footerData";

function Column({ title, links }) {
  return (
    <div>
      <h3 className={linkHeading}>{title}</h3>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.text} className={linkBase}>
            <a href={link.href}>{link.text}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-[#f7f9fc] text-[#0a0b0d] pt-20 pb-10">
      <div className="px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-x-12 lg:gap-x-24 gap-y-12 items-start">
          <div className="flex flex-col items-start text-left">
            <img src={logo} alt="Coinbase" className="h-7.5 w-auto mb-2" />
          </div>

          <div>
            <Column title="Company" links={company} />
            <div className="mt-8">
              <Column title="Learn" links={learn} />
            </div>
          </div>

          <div>
            <Column title="Individuals" links={individuals} />
            <div className="mt-8">
              <Column title="Businesses" links={businesses} />
            </div>
            <div className="mt-8">
              <Column title="Institutions" links={institutions} />
            </div>
          </div>

          <div>
            <Column title="Developers" links={developers} />
          </div>

          <div>
            <Column title="Support" links={support} />
            <div className="mt-8">
              <Column title="Asset prices" links={assetPrices} />
            </div>
            <div className="mt-8">
              <Column title="Stock prices" links={stockPrices} />
            </div>
          </div>
        </div>

        <div className="mt-14 flex justify-center xl:justify-start gap-11 text-black">
          <FaTwitter className="w-4 h-4 hover:text-[#0a0b0d] cursor-pointer transition-colors" />
          <FaLinkedinIn className="w-4 h-4 hover:text-[#0a0b0d] cursor-pointer transition-colors" />
          <FaInstagram className="w-4 h-4 hover:text-[#0a0b0d] cursor-pointer transition-colors" />
          <FaTiktok className="w-4 h-4 hover:text-[#0a0b0d] cursor-pointer transition-colors" />
        </div>

        <div className="border-t border-[#d1d5db] mt-10 pt-8 pb-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-[14px] text-[#8a919e] text-lg">
            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 justify-center sm:justify-start text-center sm:text-left">
              <span className="text-black text-sm">
                © {new Date().getFullYear()} Coinbase
              </span>
              <span className="hidden sm:inline text-[#5b5b5b] text-lg">•</span>
              <span className="hover:underline cursor-pointer text-[#5b5b5b] text-lg">
                Privacy
              </span>
              <span className="hidden sm:inline text-[#5b5b5b] text-lg">•</span>
              <span className="hover:underline cursor-pointer text-[#5b5b5b] text-lg">
                Terms & Conditions
              </span>
            </div>
            <div className="flex items-center justify-center sm:justify-end gap-2 text-[#5b616e] text-lg">
              <BiGlobe className="w-4 h-4" />
              <span>Global</span>
              <span className="text-[#d1d5db]">•</span>
              <span>English</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
