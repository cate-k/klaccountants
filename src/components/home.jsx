import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  HiOutlineAcademicCap,
  HiOutlineArrowPath,
  HiOutlineBanknotes,
  HiOutlineBriefcase,
  HiOutlineBuildingOffice2,
  HiOutlineBuildingStorefront,
  HiOutlineChatBubbleLeftRight,
  HiOutlineClipboardDocumentCheck,
  HiOutlineDocumentCheck,
  HiOutlineLightBulb,
  HiOutlinePhone,
  HiOutlineUserCircle,
  HiOutlineUserGroup,
} from "react-icons/hi2";
import Navbar from "./sub-components/Navbar";
import TestimonialsSection from "./sub-components/TestimonialsSection";
import Footer from "./sub-components/Footer";

import logo_google from "../assets/images/google-logo.png";
import logo_tax_practitioners from "../assets/images/tax-practitioners-board-logo.png";
import badge_xero from "../assets/images/xero-badge.png";
import badge_quickbooks from "../assets/images/quickbooks-platinum-tier-badge.png";
import img_home_page_hero from "../assets/images/people-talking.jpg";
import img_florist from "../assets/images/florist.jpg";
import img_person_on_phone from "../assets/images/person-on-phone.jpg";

function Home() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "Tax Accountant Melbourne and Australia-Wide | KL Accountants";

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

        {/* Hero Section */}
        <section className="relative w-full overflow-hidden bg-white">
          {/* Desktop Background Image */}
          <div className="absolute inset-0 hidden md:block">
            <img
              src={img_home_page_hero}
              alt="Professional consultation"
              className="h-full w-full object-cover object-center"
            />

            {/* White Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/40 to-transparent" />
          </div>

          {/* Mobile Image */}
          <div className="relative mx-auto w-full px-3 pt-3 md:hidden">
            <img
              src={img_home_page_hero}
              alt="Professional consultation"
              className="aspect-[16/9] w-full rounded-xl object-cover object-center"
            />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 mx-auto flex min-h-0 max-w-[1440px] items-center px-5 pt-6 pb-10 sm:px-8 sm:pt-8 md:min-h-[750px] md:px-12 md:py-12 lg:px-16 xl:px-20">
            <div className="w-full md:max-w-[570px] lg:max-w-[590px]">
              <h1 className="mb-5 font-semibold text-[32px] leading-[1.2] tracking-tight text-[#222222] sm:text-[40px] md:text-[44px] lg:text-[48px]">
                Maximise your income, minimise your stress.
              </h1>

              <p className="mb-6 text-[15px] leading-[1.65] text-[#222222] sm:text-base">
                We help the serious career person, business owner, property or
                SMSF investor reduce their tax and restructure to build wealth
                through personalised attention from an expert tax strategist. If
                you value straight talking, clear explanations, and fast
                response within 24 hours to your enquiry, then book a
                consultation today.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 lg:flex-nowrap">
                {/* Book a Consultation */}
                <a
                  href="https://calendly.com/ken-x1q/complimentary-consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] w-full shrink-0 items-center justify-center rounded-full bg-[#054383] px-5 py-2.5 text-sm text-white transition-all duration-300 hover:bg-[#033466] hover:shadow-md sm:w-auto"
                >
                  Book a Consultation
                </a>

                {/* Google Reviews */}
                <a
                  href="https://share.google/4CvPiQbQhps0MoRB5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] w-full shrink-0 items-center justify-center rounded-full border-2 border-[#054383] px-5 py-2.5 text-sm font-medium text-[#054383] transition-all duration-300 hover:bg-[#054383] hover:text-white sm:w-auto"
                >
                  See Our Google Reviews
                </a>

                {/* Bark.com Reviews */}
                <a
                  href="https://www.bark.com/en/au/company/kl-accountants-pty-ltd/wygZR/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] w-full shrink-0 items-center justify-center rounded-full border-2 border-[#054383] px-5 py-2.5 text-sm font-medium text-[#054383] transition-all duration-300 hover:bg-[#054383] hover:text-white sm:w-auto"
                >
                  See Our Bark.com Reviews
                </a>
              </div>

              {/* Google Reviews & Accreditation Badges */}
              <div className="mt-6 flex flex-col items-start gap-4 md:flex-row md:flex-nowrap md:items-center md:gap-5">
                {/* Google Reviews */}
                <a
                  href="https://share.google/4CvPiQbQhps0MoRB5"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit shrink-0 items-center overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md"
                >
                  <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center bg-white sm:h-[82px] sm:w-[82px]">
                    <img
                      src={logo_google}
                      alt="Google"
                      className="h-10 w-10 object-contain sm:h-12 sm:w-12"
                    />
                  </div>

                  <div className="flex flex-col justify-center border-l border-gray-100 px-4 py-3 sm:px-5">
                    <span className="text-sm leading-tight text-gray-600">
                      Google
                    </span>

                    <div className="flex items-center gap-2">
                      <span className="text-xl font-semibold leading-tight text-gray-700 sm:text-2xl">
                        5.0
                      </span>

                      <span
                        className="whitespace-nowrap text-lg leading-tight tracking-[-1px] text-[#FF9900] sm:text-xl"
                        aria-label="5 out of 5 stars"
                      >
                        ★★★★★
                      </span>
                    </div>
                  </div>
                </a>

                {/* Accreditation Badges */}
                <div className="flex flex-wrap items-center gap-4 sm:gap-5 md:flex-nowrap">
                  <img
                    src={logo_tax_practitioners}
                    alt="Tax Practitioners Board"
                    className="h-16 w-auto max-w-[135px] object-contain sm:h-20 sm:max-w-[155px]"
                  />

                  <img
                    src={badge_xero}
                    alt="Xero Badge"
                    className="h-16 w-auto max-w-[135px] object-contain sm:h-20 sm:max-w-[155px]"
                  />

                  <img
                    src={badge_quickbooks}
                    alt="QuickBooks Platinum Tier"
                    className="h-16 w-auto max-w-[135px] object-contain sm:h-20 sm:max-w-[155px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who We Help Section */}
        <section className="w-full bg-white px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
            {/* Left Image */}
            <div className="relative w-full overflow-hidden">
              <img
                src={img_florist}
                alt="Business owner working in her florist shop"
                className="h-[320px] w-full object-cover object-center sm:h-[420px] lg:h-[560px]"
              />
            </div>

            {/* Right Content */}
            <div className="w-full">
              <h2 className="mb-5 text-[36px] font-semibold leading-tight tracking-tight text-[#054383] sm:text-[42px] md:text-[46px] lg:text-[42px] xl:text-[46px]">
                Who We Help.
              </h2>

              <p className="mb-8 max-w-[550px] text-[15px] leading-[1.7] text-[#444444] sm:text-base">
                We provide personalised accounting and tax services to help
                individuals, professionals and businesses achieve their
                financial goals.
              </p>

              {/* Categories */}
              <div className="flex flex-col gap-6 sm:gap-7">
                {/* Individuals and Families */}
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#054383]">
                    <HiOutlineUserGroup className="h-5 w-5 text-[#054383]" />
                  </div>

                  <div>
                    <h3 className="mb-1 text-[16px] font-semibold text-[#054383] sm:text-[17px]">
                      Individuals and Families
                    </h3>
                    <p className="text-[14px] leading-[1.7] text-[#444444] sm:text-[15px]">
                      Tax returns, investment income and tax planning for the
                      year ahead.
                    </p>
                  </div>
                </div>

                {/* Sole Traders */}
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#054383]">
                    <HiOutlineBriefcase className="h-5 w-5 text-[#054383]" />
                  </div>

                  <div>
                    <h3 className="mb-1 text-[16px] font-semibold text-[#054383] sm:text-[17px]">
                      Sole Traders, Self-Employed and Contractors
                    </h3>
                    <p className="text-[14px] leading-[1.7] text-[#444444] sm:text-[15px]">
                      Tax, GST, BAS and keeping your records on track.
                    </p>
                  </div>
                </div>

                {/* Property Investors */}
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#054383]">
                    <HiOutlineBuildingOffice2 className="h-5 w-5 text-[#054383]" />
                  </div>

                  <div>
                    <h3 className="mb-1 text-[16px] font-semibold text-[#054383] sm:text-[17px]">
                      Property Investors
                    </h3>
                    <p className="text-[14px] leading-[1.7] text-[#444444] sm:text-[15px]">
                      Rental deductions, selling a property and capital gains
                      tax, including for foreign investors. Also CGT for share
                      market and crypto investors.
                    </p>
                  </div>
                </div>

                {/* Business Owners */}
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#054383]">
                    <HiOutlineBuildingStorefront className="h-5 w-5 text-[#054383]" />
                  </div>

                  <div>
                    <h3 className="mb-1 text-[16px] font-semibold text-[#054383] sm:text-[17px]">
                      Business Owners
                    </h3>
                    <p className="text-[14px] leading-[1.7] text-[#444444] sm:text-[15px]">
                      Company, trust and partnership accounting - financial
                      statements, tax and BAS; ASIC and ATO services, Xero and
                      QuickBooks. Structuring advice to set up companies and
                      trusts to minimise tax and protect assets.
                    </p>
                  </div>
                </div>

                {/* SMSF Trustees */}
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#054383]">
                    <HiOutlineBanknotes className="h-5 w-5 text-[#054383]" />
                  </div>

                  <div>
                    <h3 className="mb-1 text-[16px] font-semibold text-[#054383] sm:text-[17px]">
                      SMSF Trustees
                    </h3>
                    <p className="text-[14px] leading-[1.7] text-[#444444] sm:text-[15px]">
                      SMSF set up, annual accounts, tax returns and compliance.
                    </p>
                  </div>
                </div>

                {/* Estate and Retirement Planning */}
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#054383]">
                    <HiOutlineDocumentCheck className="h-5 w-5 text-[#054383]" />
                  </div>

                  <div>
                    <h3 className="mb-1 text-[16px] font-semibold text-[#054383] sm:text-[17px]">
                      Estate and Retirement Planning
                    </h3>
                    <p className="text-[14px] leading-[1.7] text-[#444444] sm:text-[15px]">
                      Estate and retirement planning from a tax perspective,
                      including deceased estates, working together with your
                      lawyer and financial planner.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-[1440px]">
            {/* Section Heading */}
            <div className="mb-10 text-center sm:mb-12">
              <h2 className="text-[34px] font-semibold leading-tight tracking-tight text-[#054383] sm:text-[42px] md:text-[46px]">
                How It Works.
              </h2>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {/* Step 1 */}
              <div className="group flex min-h-[280px] flex-col border border-[#EAEAEA] border-b-[3px] border-b-[#054383] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
                <div className="mb-7 flex h-[68px] w-[68px] items-center justify-center bg-[#F3F5FA]">
                  <HiOutlineChatBubbleLeftRight className="h-9 w-9 text-[#173D70]" />
                </div>

                <h3 className="mb-3 text-[17px] font-semibold leading-snug text-[#054383]">
                  Talk to us.
                </h3>

                <p className="text-[15px] leading-[1.6] text-[#444444]">
                  Book a free consultation or send a message. Works for clients
                  anywhere in Australia: phone, email or online meeting. We
                  reply within one business day.
                </p>
              </div>

              {/* Step 2 */}
              <div className="group flex min-h-[280px] flex-col border border-[#EAEAEA] border-b-[3px] border-b-[#054383] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
                <div className="mb-7 flex h-[68px] w-[68px] items-center justify-center bg-[#F3F5FA]">
                  <HiOutlineClipboardDocumentCheck className="h-9 w-9 text-[#173D70]" />
                </div>

                <h3 className="mb-3 text-[17px] font-semibold leading-snug text-[#054383]">
                  We prepare, you approve.
                </h3>

                <p className="text-[15px] leading-[1.6] text-[#444444]">
                  We explain the result in plain English, then lodge when you
                  have reviewed.
                </p>
              </div>

              {/* Step 3 */}
              <div className="group flex min-h-[280px] flex-col border border-[#EAEAEA] border-b-[3px] border-b-[#054383] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
                <div className="mb-7 flex h-[68px] w-[68px] items-center justify-center bg-[#F3F5FA]">
                  <HiOutlineArrowPath className="h-9 w-9 text-[#173D70]" />
                </div>

                <h3 className="mb-3 text-[17px] font-semibold leading-snug text-[#054383]">
                  We keep you up to date.
                </h3>

                <p className="text-[15px] leading-[1.6] text-[#444444]">
                  We keep you informed about new laws and provide ongoing advice
                  to help deliver the best tax outcome.
                </p>
              </div>

              {/* Step 4 */}
              <div className="group flex min-h-[280px] flex-col border border-[#EAEAEA] border-b-[3px] border-b-[#054383] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8">
                <div className="mb-7 flex h-[68px] w-[68px] items-center justify-center bg-[#F3F5FA]">
                  <HiOutlinePhone className="h-9 w-9 text-[#173D70]" />
                </div>

                <h3 className="mb-3 text-[17px] font-semibold leading-snug text-[#054383]">
                  Questions, answered.
                </h3>

                <p className="text-[15px] leading-[1.6] text-[#444444]">
                  We respond to your questions throughout the year.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Clients Stay with Us Section */}
        <section className="relative w-full overflow-hidden bg-[#F7F9FA] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          {/* Subtle Background Decoration */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full bg-[#054383]/[0.035] blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-[#054383]/[0.06] blur-3xl" />

          <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 xl:gap-20">
            {/* Left Heading Area */}
            <div className="flex flex-col justify-start lg:sticky lg:top-24 lg:h-fit">
              <span className="mb-4 text-sm font-semibold uppercase tracking-[1.5px] text-[#054383]">
                The Difference We Make
              </span>

              <h2 className="mb-6 max-w-[560px] text-[38px] font-semibold leading-[1.15] tracking-tight text-[#292F30] sm:text-[46px] md:text-[52px] lg:text-[54px] xl:text-[60px]">
                Why Clients Stay with Us
              </h2>

              <p className="max-w-[510px] text-[16px] leading-[1.8] text-[#444444] sm:text-[17px]">
                We believe great accounting is about more than numbers. It's
                about building lasting relationships, understanding your goals
                and being there when you need us.
              </p>

              <div className="mt-8 h-[3px] w-16 rounded-full bg-[#054383]" />
            </div>

            {/* Right Timeline Area */}
            <div className="relative">
              {/* Vertical Timeline Line */}
              <div className="absolute bottom-12 left-[29px] top-12 w-px bg-[#054383]/60 sm:left-[35px]" />

              <div className="flex flex-col gap-10 sm:gap-12">
                {/* Benefit 1 */}
                <div className="relative flex items-start gap-5 sm:gap-8">
                  <div className="relative z-10 flex h-[60px] w-[60px] shrink-0 items-center justify-center bg-white shadow-sm ring-1 ring-gray-100 sm:h-[72px] sm:w-[72px]">
                    <HiOutlineUserCircle className="h-9 w-9 text-[#054383] sm:h-11 sm:w-11" />
                  </div>

                  <div className="flex-1 pt-1">
                    <h3 className="mb-3 text-[19px] font-semibold leading-snug text-[#292F30] sm:text-[21px]">
                      One Accountant Who Knows Your Situation
                    </h3>

                    <p className="text-[14px] leading-[1.8] text-[#444444] sm:text-[15px]">
                      You deal with the same experienced professional and small
                      team year after year.
                    </p>
                  </div>
                </div>

                {/* Benefit 2 */}
                <div className="relative flex items-start gap-5 sm:gap-8">
                  <div className="relative z-10 flex h-[60px] w-[60px] shrink-0 items-center justify-center bg-white shadow-sm ring-1 ring-gray-100 sm:h-[72px] sm:w-[72px]">
                    <HiOutlineChatBubbleLeftRight className="h-9 w-9 text-[#054383] sm:h-11 sm:w-11" />
                  </div>

                  <div className="flex-1 pt-1">
                    <h3 className="mb-3 text-[19px] font-semibold leading-snug text-[#292F30] sm:text-[21px]">
                      Clear Answers, Fast
                    </h3>

                    <p className="text-[14px] leading-[1.8] text-[#444444] sm:text-[15px]">
                      Calls taken promptly, and written replies within 24 hours.
                    </p>
                  </div>
                </div>

                {/* Benefit 3 */}
                <div className="relative flex items-start gap-5 sm:gap-8">
                  <div className="relative z-10 flex h-[60px] w-[60px] shrink-0 items-center justify-center bg-white shadow-sm ring-1 ring-gray-100 sm:h-[72px] sm:w-[72px]">
                    <HiOutlineLightBulb className="h-9 w-9 text-[#054383] sm:h-11 sm:w-11" />
                  </div>

                  <div className="flex-1 pt-1">
                    <h3 className="mb-3 text-[19px] font-semibold leading-snug text-[#292F30] sm:text-[21px]">
                      Advice, Not Just Compliance
                    </h3>

                    <p className="text-[14px] leading-[1.8] text-[#444444] sm:text-[15px]">
                      We look at your structure, tax position and plans, not
                      only this year's return.
                    </p>
                  </div>
                </div>

                {/* Benefit 4 */}
                <div className="relative flex items-start gap-5 sm:gap-8">
                  <div className="relative z-10 flex h-[60px] w-[60px] shrink-0 items-center justify-center bg-white shadow-sm ring-1 ring-gray-100 sm:h-[72px] sm:w-[72px]">
                    <HiOutlineAcademicCap className="h-9 w-9 text-[#054383] sm:h-11 sm:w-11" />
                  </div>

                  <div className="flex-1 pt-1">
                    <h3 className="mb-3 text-[19px] font-semibold leading-snug text-[#292F30] sm:text-[21px]">
                      Experience You Can Rely On
                    </h3>

                    <p className="text-[14px] leading-[1.8] text-[#444444] sm:text-[15px]">
                      Our principal has over 25 years' experience in financial
                      services, public accounting and tax.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <TestimonialsSection />

        {/* Discovery Call CTA Section */}
        <section className="w-full bg-white px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-8 overflow-hidden rounded-[24px] bg-[#F3F4F5] px-6 py-10 sm:px-10 sm:py-12 md:px-12 lg:flex-row lg:justify-start lg:gap-12 lg:px-16 lg:py-12">
            {/* Left Content */}
            <div className="w-full lg:max-w-[750px] xl:max-w-[780px] lg:flex-1">
              <h2 className="mb-5 text-[34px] font-semibold leading-[1.15] tracking-tight text-[#292F30] sm:text-[42px] md:text-[48px] lg:text-[54px]">
                Not sure where to start?
              </h2>

              <p className="mb-7 text-[16px] leading-[1.7] text-[#333333] sm:text-[18px]">
                Book a free discovery call to discuss your financial and
                accounting needs, understand your situation, and identify the
                next steps with clear, practical advice.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                {/* Consultation Button */}
                <a
                  href="https://calendly.com/ken-x1q/complimentary-consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#054383] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#033466] hover:shadow-md"
                >
                  Book a Consultation
                </a>

                {/* Phone Button */}
                <a
                  href="tel:+61404362268"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-[#054383] bg-transparent px-6 py-3 text-sm font-semibold text-[#054383] transition-all duration-300 hover:bg-[#054383] hover:text-white"
                >
                  <HiOutlinePhone className="h-5 w-5" />
                  0404 362 268
                </a>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative flex w-full max-w-[340px] shrink-0 items-center justify-center py-3 sm:max-w-[380px] lg:w-[32%] lg:max-w-[380px]">
              {/* Offset Background */}
              <div className="absolute bottom-0 left-[8%] h-[88%] w-[82%] translate-x-[-6px] translate-y-[5px] rounded-sm bg-[#054383]" />

              <img
                src={img_person_on_phone}
                alt="Professional speaking on the phone"
                className="relative z-10 aspect-[3/4] w-[82%] max-h-[360px] rounded-sm object-cover object-center shadow-sm"
              />
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}

export default Home;
