import { useState } from "react";
import { Link } from "react-router-dom";
import { HiPhone, HiBars3, HiXMark, HiArrowRight } from "react-icons/hi2";

import logo from "../../assets/images/logo.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "About Us", path: "/about-us" },
    { name: "Blog", path: "/blog" },
    { name: "Services", path: "/services" },
    { name: "FAQs", path: "/faqs" },
    { name: "Free Resources", path: "/free-resources" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="w-full font-geist">
      {/* Banner */}
      <div className="w-full bg-[#054383] text-white">
        <div className="mx-auto flex min-h-[54px] max-w-[1440px] items-center justify-end gap-4 px-5 py-3 sm:px-8 lg:px-12">
          <a className="flex items-center gap-2 text-sm tracking-wide transition-opacity sm:text-base">
            <HiPhone className="h-5 w-5 shrink-0" />
            <span>0404 362 268 - Talk to an Expert</span>
          </a>
        </div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 w-full bg-white shadow-sm">
        <div className="mx-auto flex min-h-[85px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          {/* Logo */}
          <Link to="/" onClick={closeMenu} className="shrink-0">
            <img
              src={logo}
              alt="KL Accountants"
              className="h-auto w-[150px] object-contain sm:w-[175px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-5 2xl:gap-7">
            <ul className="flex items-center gap-5 2xl:gap-7">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="whitespace-nowrap text-sm font-medium text-gray-800 transition-colors duration-200 hover:text-[#054383] 2xl:text-base"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Desktop Contact Us Button */}
            <Link
              to="/contact-us"
              className="group flex shrink-0 items-center gap-3 rounded-full bg-[#054383] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#032f5d]"
            >
              <span>Contact Us</span>

              <HiArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>

          {/* Mobile / Tablet Hamburger Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-[#054383] transition-colors hover:bg-gray-100 xl:hidden"
          >
            {menuOpen ? (
              <HiXMark className="h-7 w-7" />
            ) : (
              <HiBars3 className="h-7 w-7" />
            )}
          </button>
        </div>

        {/* Mobile / Tablet Dropdown Menu */}
        {menuOpen && (
          <div className="absolute left-0 top-full w-full border-t border-gray-100 bg-white shadow-lg xl:hidden">
            <ul className="flex flex-col px-5 py-4 sm:px-8">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    onClick={closeMenu}
                    className="block border-b border-gray-100 py-3 text-base font-medium text-gray-800 transition-colors hover:text-[#054383]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}

              {/* Contact Us - Normal Link on Mobile */}
              <li>
                <Link
                  to="/contact-us"
                  onClick={closeMenu}
                  className="block py-3 text-base font-medium text-gray-800 transition-colors hover:text-[#054383]"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
