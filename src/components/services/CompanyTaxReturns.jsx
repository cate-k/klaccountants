import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_people_talking from "../../assets/images/services/people-talking.jpg";

function CompanyTaxReturns() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Company Tax Returns | KL Accountants";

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
                src={img_people_talking}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#071729]/90 via-[#071729]/60 to-[#071729]/10" />

              <div className="relative z-10 w-full p-6 sm:p-8 md:p-10 lg:p-12">
                <h1 className="max-w-[650px] text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-white sm:text-[34px] md:text-[40px] lg:text-[46px]">
                  Company Structure and Company Tax Returns
                </h1>
              </div>
            </section>
          </div>

          {/* Main Content */}
          <div className="mx-auto w-full max-w-[900px] py-8 sm:py-10 md:py-12 lg:py-10">
            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  A proprietary limited (Pty Ltd) company is a separate legal
                  entity from its owners, so the shareholders have limited
                  liability for the company's debts. The company can raise more
                  capital by issuing new shares to new members, especially if
                  you wish to expand beyond your family circle. This means the
                  company is a good structure for asset protection and raising
                  capital. Also the tax rate is lower for companies than for
                  most salaried taxpayers, and profits can be retained in the
                  company to fund continued growth.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  A trading company (one that is running a business) in
                  Australia is taxed at a flat rate of 25%, whereas an
                  investment company (with passive income) is taxed at 30%.
                  Owners can be paid with wages, director fees or fully franked
                  dividends.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Company tax returns are lodged annually, normally by 15 May
                  after the end of the previous financial year, if a tax agent
                  is lodging the tax return.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Companies with one or more employees are required to file
                  electronic Single Touch Payroll (STP) to report on income, tax
                  and superannuation details.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  As a registered tax agent, we can help you with setting up
                  your company, regular BAS and STP reporting, complete your
                  annual financial statements and tax return for Tax Office
                  lodgment.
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

export default CompanyTaxReturns;
