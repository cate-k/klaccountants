import { Link } from "react-router-dom";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa6";
import {
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineMapPin,
} from "react-icons/hi2";

import logo_tax_practitioners from "../../assets/images/tax-practitioners-board-logo.png";
import badge_xero from "../../assets/images/xero-badge.png";
import badge_quickbooks from "../../assets/images/quickbooks-platinum-tier-badge.png";

function Footer() {
  const currentYear = new Date().getFullYear();

  const navigationLinks = [
    { label: "About Us", to: "/about-us" },
    { label: "Blog", to: "/blog" },
    { label: "Services", to: "/services" },
    { label: "FAQs", to: "/faqs" },
    { label: "Free Resources", to: "/free-resources" },
    { label: "Privacy Policy", to: "/privacy-policy" },
  ];

  return (
    <footer className="bg-[#054383] text-white">
      <div className="mx-auto max-w-[1400px] px-6 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_0.5fr] lg:gap-16">
          {/* LEFT COLUMN - LOGOS & REGISTRATION */}
          <div className="flex flex-col items-start">
            {/* Tax Practitioners Logo */}
            <img
              src={logo_tax_practitioners}
              alt="Tax Practitioners Board"
              className="h-36 w-36 object-contain"
            />

            <p className="mt-5 text-sm leading-relaxed sm:text-base">
              Registered Tax Agent No. 25620586
            </p>

            <p className="text-sm leading-relaxed sm:text-base">
              KL Accountants Pty Ltd ACN 618 931 178 as trustee for KLA Unit
              Trust ABN 33 196 881 289.
            </p>

            {/* Accounting Software Badges */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <img
                src={badge_xero}
                alt="Xero Badge"
                className="h-24 w-auto object-contain"
              />

              <img
                src={badge_quickbooks}
                alt="QuickBooks Platinum Tier Badge"
                className="h-24 w-auto object-contain"
              />
            </div>
          </div>

          {/* MIDDLE COLUMN - CONTACT & SOCIALS */}
          <div className="pt-1">
            <h3 className="mb-5 text-xl font-medium">Let's connect</h3>

            <div className="flex flex-col gap-3 text-sm sm:text-base">
              <a
                href="mailto:mail@klaccountants.com.au"
                className="flex items-center gap-3 transition-colors hover:text-gray-300"
              >
                <HiOutlineEnvelope className="h-5 w-5 shrink-0" />
                <span>mail@klaccountants.com.au</span>
              </a>

              <a
                href="tel:61404362268"
                className="flex items-center gap-3 transition-colors hover:text-gray-300"
              >
                <HiOutlinePhone className="h-5 w-5 shrink-0" />
                <span>0404 362 268</span>
              </a>

              <p className="flex items-start gap-3">
                <HiOutlineMapPin className="mt-0.5 h-5 w-5 shrink-0" />
                <span className="leading-relaxed">
                  Ground Floor, 470 St Kilda Road, Melbourne VIC 3004, Australia
                </span>
              </p>
            </div>

            {/* Social Media Links */}
            <div className="mt-7 flex items-center gap-4">
              <a
                href="https://www.facebook.com/KL-Accountants-432814013868876/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#172b3a] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#172b3a] hover:text-white"
              >
                <FaFacebookF className="h-5 w-5" />
              </a>

              <a
                href="https://www.linkedin.com/company/kl-accountants-pty-ltd/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#172b3a] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#172b3a] hover:text-white"
              >
                <FaLinkedinIn className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN - NAVIGATION */}
          <div className="pt-1">
            <h3 className="mb-5 text-xl font-medium">Links</h3>

            <nav
              aria-label="Footer navigation"
              className="flex flex-col items-start gap-2"
            >
              {navigationLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="text-sm transition-colors hover:text-gray-300 hover:underline hover:underline-offset-4 sm:text-base"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-center border-t border-gray-400/50 py-5 text-center sm:py-6">
          <p className="text-xs text-gray-300 sm:text-sm">
            © 2017 - {currentYear} KL Accountants. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
