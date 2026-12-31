import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_person_using_calculator from "../../assets/images/services/person-using-calculator.jpg";

function PersonalTaxReturns() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Personal Tax Returns | KL Accountants";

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
                src={img_person_using_calculator}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#071729]/90 via-[#071729]/60 to-[#071729]/10" />

              <div className="relative z-10 w-full p-6 sm:p-8 md:p-10 lg:p-12">
                <h1 className="max-w-[650px] text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-white sm:text-[34px] md:text-[40px] lg:text-[46px]">
                  Personal Tax Returns for Individuals and Sole Traders
                </h1>
              </div>
            </section>
          </div>

          {/* Main Content */}
          <div className="mx-auto w-full max-w-[900px] py-8 sm:py-10 md:py-12 lg:py-10">
            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The most common taxpayers are individuals who are employees on
                  Pay As You Go (PAYG) wages. Your employer will withhold tax
                  for you and pay this to the Australian Taxation Office (ATO).
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  If you are a sole trader operating under your name, you need
                  to register for an Australian Business Number (ABN). This is
                  to identify your business and complete your tax return. You
                  can also register for a business name, but this is optional.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  If your turnover each year is over $75,000 you are legally
                  required to register for Goods and Services Tax (GST) and
                  forward GST payments to the ATO. This is reported in a
                  Business Activity Statement (BAS) that is lodged either
                  annually, quarterly or monthly due to the size of your
                  turnover.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The ATO applies Pay As You Go (PAYG) tax instalments each
                  quarter to businesses to help smooth the cash flow of your tax
                  payments and avoid a large lump sum tax amount after the end
                  of the financial year. You can vary down these instalments if
                  trading conditions are less profitable than the previous year.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Deductions are available to employees and to sole traders,
                  including simplified small business rules on deductions.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  If you are a sole trader, you are responsible to pay
                  superannuation into your own super fund. If you have no other
                  employees, as a sole trader you are not required to lodge
                  Single Touch Payroll reporting.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  As a professional tax agent firm we can help you with advice,
                  preparation and lodgment of your tax returns and BASs.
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

export default PersonalTaxReturns;
