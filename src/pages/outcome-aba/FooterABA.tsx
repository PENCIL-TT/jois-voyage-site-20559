import { Link } from "react-router-dom";
import logo from "@/assets/jois-logo.png";
import { NAV_ITEMS } from "./constants";

interface FooterABAProps {
  onNavigate: (id: string) => void;
}

const FooterABA = ({ onNavigate }: FooterABAProps) => {
  return (
    <footer className="bg-[#0B3641] text-white/85 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/15">
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-xl p-1.5">
              <img src={logo} alt="JOIS Logo" className="h-9 w-auto" />
            </div>
            <div>
              <p className="font-heading text-lg font-bold text-white leading-tight">
                JOIS - Outcome ABA
              </p>
              <p className="text-xs text-white/70">
                Child Development and therapy centre
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="text-white/80 hover:text-white transition-colors"
              >
                {item.label}
              </button>
            ))}
            <Link
              to="/"
              className="text-white/80 hover:text-white transition-colors"
            >
              JOIS School
            </Link>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
          <p>
            © {new Date().getFullYear()} JOIS - Outcome ABA. All rights
            reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              to="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-and-conditions"
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterABA;
