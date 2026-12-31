import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_coffee_shop from "../../assets/images/services/coffee-shop.jpg";

function SmallBusinessAccounting() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Small Business Accounting | KL Accountants";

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

        <main className="w-full px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          {/* Banner */}
          <div className="mx-auto w-full max-w-[900px] pt-6 sm:pt-8">
            <section className="relative flex min-h-[280px] items-end overflow-hidden rounded-xl sm:min-h-[340px] md:min-h-[380px] lg:min-h-[420px]">
              <img
                src={img_coffee_shop}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#071729]/90 via-[#071729]/60 to-[#071729]/10" />

              <div className="relative z-10 w-full p-6 sm:p-8 md:p-10 lg:p-12">
                <h1 className="max-w-[650px] text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-white sm:text-[34px] md:text-[40px] lg:text-[46px]">
                  Small Business Accounting and Tax, including Business Activity
                  Statements (BAS) and Single Touch Payroll (STP)
                </h1>
              </div>
            </section>
          </div>

          {/* Main Content */}
          <div className="mx-auto w-full max-w-[900px] py-8 sm:py-10 md:py-12 lg:py-10">
            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  We help you prepare and submit your BAS and STP filings on a
                  monthly, quarterly or annual basis for:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>Goods and Services Tax (GST)</li>
                  <li>PAYG Withholding tax for your employees' wages</li>
                  <li>
                    Pay As You Go (PAYG) Tax Instalments for your business' tax
                  </li>
                </ul>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Whether you keep your business records on spreadsheets or
                  cloud-based accounting software, we can help you with your
                  regular compliance and reporting. We are well versed with
                  various online software such as Xero, Quickbooks, Reckon and
                  MYOB.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">For new businesses,</span> we
                  advise you on the best tax and legal structure for your
                  purposes: as a company, trust, sole trader or partnership. We
                  help you with registering for your ABN, GST and PAYG
                  withholding obligations.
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

export default SmallBusinessAccounting;
