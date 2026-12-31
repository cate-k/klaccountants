import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  HiArrowRight,
  HiOutlineBanknotes,
  HiOutlineDocumentText,
} from "react-icons/hi2";
import Navbar from "./sub-components/Navbar";
import Footer from "./sub-components/Footer";

import img_laptop from "../assets/images/person-typing.jpg";
import img_group_of_coworkers from "../assets/images/group-of-coworkers.jpg";
import img_person_working from "../assets/images/person-working.jpg";
import img_office_environment from "../assets/images/office-environment.jpg";

function Services() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Services | KL Accountants";

    // Automatically scroll to top on page load
    window.scrollTo(0, 0);

    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [location]);

  return (
    <div>
      <div className="min-h-screen bg-white font-geist">
        <Navbar />

        {/* Services Hero Section */}
        <section className="w-full overflow-hidden bg-white">
          {/* Mobile Layout */}
          <div className="flex flex-col md:hidden">
            <div className="w-full px-3 pt-3">
              <img
                src={img_laptop}
                alt="Person typing on laptop"
                className="h-[210px] w-full rounded-xl object-cover object-center"
              />
            </div>

            <div className="px-5 pb-12 pt-6">
              <h1 className="mb-5 text-[28px] font-semibold leading-[1.3] tracking-tight text-[#151515]">
                Our Services
              </h1>

              <p className="text-[15px] leading-[1.65] text-gray-800">
                A professional accounting team will bring you high end
                customised service, with a fully dedicated adviser to take the
                compliance burden off your shoulders so that you can focus on
                what really matters to keep your business growing, or to enjoy
                your life.
              </p>

              <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  to="/contact-us"
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#054383] px-7 py-3 text-sm text-white transition-all duration-300 hover:bg-[#043568] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#054383] focus:ring-offset-2 sm:w-auto"
                >
                  Contact Us
                </Link>

                <a
                  href="https://www.bark.com/en/au/company/kl-accountants-pty-ltd/wygZR/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center rounded-full border border-[#054383] bg-white px-7 py-3 text-sm text-[#054383] transition-all duration-300 hover:bg-[#054383] hover:text-white hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#054383] focus:ring-offset-2 sm:w-auto"
                >
                  See Our Reviews on Bark.com
                </a>
              </div>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="relative hidden min-h-[480px] w-full items-center overflow-hidden bg-gray-900 md:flex lg:min-h-[520px]">
            <img
              src={img_laptop}
              alt="Person typing on laptop"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />

            <div className="relative z-10 mx-auto w-full max-w-7xl px-10 py-20 lg:px-16">
              <div className="max-w-2xl">
                <h1 className="mb-6 text-4xl font-light tracking-tight text-white lg:text-5xl">
                  Our Services
                </h1>

                <p className="max-w-xl text-[15px] leading-[1.65] text-white lg:text-base">
                  A professional accounting team will bring you high end
                  customised service, with a fully dedicated adviser to take the
                  compliance burden off your shoulders so that you can focus on
                  what really matters to keep your business growing, or to enjoy
                  your life.
                </p>

                <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <Link
                    to="/contact-us"
                    className="inline-flex items-center justify-center rounded-full bg-[#054383] px-8 py-3 text-sm text-white transition-all duration-300 hover:bg-[#043568] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#054383]"
                  >
                    Contact Us
                  </Link>

                  <a
                    href="https://www.bark.com/en/au/company/kl-accountants-pty-ltd/wygZR/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-white bg-white/10 px-8 py-3 text-sm text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-[#054383] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#054383]"
                  >
                    See Our Reviews on Bark.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* More Information Section */}
        <section className="w-full bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-24 xl:gap-28 lg:px-12 lg:py-20">
            {/* Image - Top Position on Mobile, Right Position on Desktop */}
            <div className="order-1 w-full lg:order-2">
              <img
                src={img_group_of_coworkers}
                alt="People collaborating in a professional office"
                className="h-[230px] w-full rounded-lg object-cover object-center sm:h-[320px] lg:h-[430px]"
              />
            </div>

            {/* Content and Links */}
            <div className="order-2 w-full lg:order-1">
              <h2 className="mb-3 text-3xl font-light leading-tight tracking-tight text-[#151515] sm:mb-5 sm:text-4xl lg:mb-9 lg:text-5xl">
                More Information
              </h2>

              <div className="w-full">
                {[
                  {
                    title:
                      "Personal Tax Returns for Individuals and Sole Traders",
                    href: "/services/personal-tax-returns",
                  },
                  {
                    title:
                      "Small Business Accounting and Tax, including Business Activity Statements (BAS) and Single Touch Payroll (STP)",
                    href: "/services/small-business-accounting",
                  },
                  {
                    title: "Company Structure and Company Tax Returns",
                    href: "/services/company-tax-returns",
                  },
                  {
                    title: "Trust Tax Returns",
                    href: "/services/trust-tax-returns",
                  },
                  {
                    title:
                      "Self-Managed Superannuation Funds (SMSFs) Accounting and Compliance",
                    href: "/services/smsfs",
                  },
                ].map((item, index) => (
                  <Link
                    key={index}
                    to={item.href}
                    className="group flex w-full items-center justify-between gap-4 border-b border-[#151515]/20 py-5 text-[#151515] transition-colors duration-300 hover:border-[#054383] hover:text-[#054383] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#054383] sm:py-6"
                  >
                    <span className="text-sm sm:text-base">{item.title}</span>

                    <HiArrowRight
                      className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-2"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* We Help You With Section */}
        <section className="w-full overflow-hidden bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-16 xl:gap-20 lg:px-12 lg:py-24">
            <div className="relative order-1 mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none">
              <img
                src={img_person_working}
                alt="Professional working at computer"
                className="h-[300px] w-full rounded-lg object-cover object-center sm:h-[400px] lg:h-[480px]"
              />
            </div>

            <div className="order-2 w-full">
              <h2 className="mb-5 text-3xl font-light leading-tight tracking-tight text-[#151515] sm:text-4xl lg:text-[42px]">
                We Help You With
              </h2>

              <div className="space-y-6 sm:space-y-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#054383] text-[#054383]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </div>

                  <p className="text-sm leading-[1.65] text-gray-600 sm:text-[15px]">
                    Accounting and tax returns
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#054383] text-[#054383]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </div>

                  <p className="text-sm leading-[1.65] text-gray-600 sm:text-[15px]">
                    Year-end tax planning strategies to reduce your tax
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#054383] text-[#054383]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </div>

                  <p className="text-sm leading-[1.65] text-gray-600 sm:text-[15px]">
                    Claiming deductions on work, business or investment property
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#054383] text-[#054383]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </div>

                  <p className="text-sm leading-[1.65] text-gray-600 sm:text-[15px]">
                    Advice on issues related to cloud accounting
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#054383] text-[#054383]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </div>

                  <p className="text-sm leading-[1.65] text-gray-600 sm:text-[15px]">
                    Capital gains tax advice - on sale of business, property,
                    shares, gold, crypto assets, etc.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#054383] text-[#054383]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </div>

                  <p className="text-sm leading-[1.65] text-gray-600 sm:text-[15px]">
                    Companies and trusts
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#054383] text-[#054383]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </div>

                  <p className="text-sm leading-[1.65] text-gray-600 sm:text-[15px]">
                    Business consulting - from start up to growth, sale of
                    business and finally, wind up
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#054383] text-[#054383]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </div>

                  <p className="text-sm leading-[1.65] text-gray-600 sm:text-[15px]">
                    Superannuation advice, including setting up a new SMSF
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#054383] text-[#054383]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </div>

                  <p className="text-sm leading-[1.65] text-gray-600 sm:text-[15px]">
                    Deceased estates and their beneficiaries
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* We Can Help Small Businesses With Section */}
        <section className="relative w-full overflow-hidden bg-white">
          <img
            src={img_office_environment}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Light Overlay */}
          <div className="absolute inset-0 bg-white/85" />

          <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <h2 className="mb-12 text-center text-3xl font-semibold leading-tight tracking-tight text-[#054383] sm:mb-16 sm:text-4xl lg:text-[42px]">
              We Can Help Small Businesses With
            </h2>

            <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-16">
              <div className="flex flex-col items-center text-center">
                <div className="mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#054383] text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                </div>
                <h3 className="mb-3 text-xl font-semibold leading-snug text-[#151515]">
                  Business & Tax Advice
                </h3>
                <p className="max-w-sm text-[15px] leading-[1.7] text-gray-800">
                  Business and tax advice, including structuring and tax
                  planning.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#054383] text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                </div>
                <h3 className="mb-3 text-xl font-semibold leading-snug text-[#151515]">
                  BAS Preparation & Lodgement
                </h3>
                <p className="max-w-sm text-[15px] leading-[1.7] text-gray-800">
                  Preparing and lodging Business Activity Statements.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#054383] text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                </div>
                <h3 className="mb-3 text-xl font-semibold leading-snug text-[#151515]">
                  Income Tax Returns
                </h3>
                <p className="max-w-sm text-[15px] leading-[1.7] text-gray-800">
                  Preparing and lodging income tax returns for companies,
                  trusts, partnerships, individuals and SMSFs.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#054383] text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                </div>
                <h3 className="mb-3 text-xl font-semibold leading-snug text-[#151515]">
                  Cloud Accounting Solutions
                </h3>
                <p className="max-w-sm text-[15px] leading-[1.7] text-gray-800">
                  Advice on cloud accounting systems such as Xero, QuickBooks
                  and other accounting software.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#054383] text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                </div>
                <h3 className="mb-3 text-xl font-semibold leading-snug text-[#151515]">
                  Single Touch Payroll
                </h3>
                <p className="max-w-sm text-[15px] leading-[1.7] text-gray-800">
                  Accurate and timely Single Touch Payroll reporting for your
                  business.
                </p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="mb-6 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#054383] text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                </div>
                <h3 className="mb-3 text-xl font-semibold leading-snug text-[#151515]">
                  Superannuation Advice
                </h3>
                <p className="max-w-sm text-[15px] leading-[1.7] text-gray-800">
                  Professional superannuation advice to help you plan for the
                  future.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Alliance Partners Section */}
        <section className="w-full bg-white">
          <div className="mx-auto max-w-7xl px-5 pt-16 pb-6 sm:px-8 sm:pt-20 sm:pb-8 lg:px-12 lg:pt-24 lg:pb-10">
            <h2 className="mx-auto mb-10 max-w-4xl text-center text-3xl font-semibold leading-tight tracking-tight text-[#054383] sm:mb-14 sm:text-4xl lg:text-[42px]">
              Our Network of Alliance Partners Will Also Help You With
            </h2>

            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
              <div className="flex min-h-[300px] flex-col border border-gray-200 border-b-[3px] border-b-[#054383] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
                <div className="mb-7 flex h-16 w-16 shrink-0 items-center justify-center bg-[#F3F5F9] text-[#054383]">
                  <HiOutlineBanknotes className="h-8 w-8" aria-hidden="true" />
                </div>

                <h3 className="mb-3 text-base font-semibold leading-snug text-[#054383]">
                  Property, Vehicle & Business Finance
                </h3>

                <p className="text-[14px] leading-[1.7] text-gray-700 sm:text-[15px]">
                  Your financing needs: to buy a property, buy a motor vehicle
                  or grow your business.
                </p>
              </div>

              <div className="flex min-h-[300px] flex-col border border-gray-200 border-b-[3px] border-b-[#054383] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
                <div className="mb-7 flex h-16 w-16 shrink-0 items-center justify-center bg-[#F3F5F9] text-[#054383]">
                  <HiOutlineDocumentText
                    className="h-8 w-8"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mb-3 text-base font-semibold leading-snug text-[#054383]">
                  Estate & Succession Planning
                </h3>

                <p className="text-[14px] leading-[1.7] text-gray-700 sm:text-[15px]">
                  Estate planning to give you more control of your assets during
                  your life, provide care if you are disabled, and allow your
                  wealth to transfer to whom you want at the lowest cost.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Disclaimer Section */}
        <main className="w-full px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          <div className="mx-auto w-full max-w-[900px] py-12 sm:py-14 md:py-16 lg:py-20">
            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <div className="space-y-5 sm:space-y-6">
                <p className="text-[11px] leading-[1.7] text-[#17283D] sm:text-[12px] md:text-[13px]">
                  This website is published by KL Accountants Pty Ltd. Ken Koh
                  AR 430565 is an authorised representative of Wealth Today Pty
                  Ltd (ABN 62 133 393 263), AFSL 340289. The information
                  contained in this website and any of the resources available
                  through it including eBooks, fact sheets and seminars
                  ('Content') has been prepared for general information purposes
                  only and is not (and cannot be construed or relied upon as)
                  personal advice. No investment objectives, financial
                  circumstances or needs of any individual have been taken into
                  consideration in the preparation of the Content. Financial
                  products entail risk of loss, may rise and fall, and are
                  impacted by a range of market and economic factors, and you
                  should always obtain professional advice to ensure trading or
                  investing in such products is suitable for your circumstances.
                </p>

                <p className="text-[11px] leading-[1.7] text-[#17283D] sm:text-[12px] md:text-[13px]">
                  Under no circumstances will any of KL Accountants Pty Ltd,
                  Wealth Today Pty Ltd, its officers, representatives,
                  associates or agents be liable for any loss or damage, whether
                  direct, incidental or consequential, caused by reliance on or
                  use of the Content. This Content is restricted to Australian
                  residents and is for the intended recipient only. From time to
                  time, our associates may hold interests in or transact in
                  companies or products mentioned herein, and may receive fees
                  or other benefits, in connection with the making of any
                  recommendation or facilitating a transaction in such companies
                  or products.
                </p>
              </div>
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default Services;
