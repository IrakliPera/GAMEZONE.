import { Gamepad2 } from "lucide-react";
import { Link } from "react-router-dom";

interface FooterProps {
  onNavigate?: () => void;
}

function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="w-full border-t border-white/10 bg-[#06060a]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        {/* BRAND */}
        <div>
          <Link
            to="/"
            onClick={onNavigate}
            className="inline-flex items-center gap-2"
          >
            <Gamepad2 size={28} className="text-purple-500" />

            <h2 className="text-2xl font-black">
              GAME<span className="text-purple-500">ZONE</span>
            </h2>
          </Link>

          <p className="mt-4 max-w-xs text-sm leading-7 text-gray-400">
            Your ultimate destination for gaming equipment, consoles and video
            games.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="mb-4 font-bold">Quick Links</h3>

          <div className="flex flex-col gap-3 text-sm text-gray-400">
            <Link to="/" onClick={onNavigate} className="hover:text-purple-400">
              Home
            </Link>

            <Link
              to="/products"
              onClick={onNavigate}
              className="hover:text-purple-400"
            >
              Products
            </Link>

            <Link
              to="/games"
              onClick={onNavigate}
              className="hover:text-purple-400"
            >
              Games
            </Link>
          </div>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="mb-4 font-bold">Contact</h3>

          <p className="text-sm leading-7 text-gray-400">
            Email: support@gamezone.com
            <br />
            Location: Tbilisi, Georgia
          </p>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-white/10 px-3 py-6 text-center text-sm text-gray-500">
        © 2026 GAMEZONE. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
