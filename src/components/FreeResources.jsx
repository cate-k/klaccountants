import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./sub-components/Navbar";
import Footer from "./sub-components/Footer";

function FreeResources() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Free Resources | KL Accountants";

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
          <div className="mx-auto w-full max-w-[900px] py-12 sm:py-14 md:py-16 lg:py-20">
            <section className="mb-8 sm:mb-9 md:mb-10">
              <h1 className="mb-4 text-[28px] leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[32px] md:text-[35px] lg:text-[38px]">
                Free Resources
              </h1>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Tools and Calculators
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <a
                    href="https://www.ato.gov.au/Rates/Individual-income-tax-rates/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#054383] underline underline-offset-4 hover:text-[#033466] hover:no-underline"
                  >
                    ATO Tax Rates for Individuals
                  </a>
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <a
                    href="https://www.abr.business.gov.au/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#054383] underline underline-offset-4 hover:text-[#033466] hover:no-underline"
                  >
                    ABN Lookup
                  </a>
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">
                    Depreciation Reports for Your Investment Property
                  </span>
                  <br />
                  Discounted fees are available for our clients from:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <a
                      href="https://www.washingtonbrown.com.au/public/static/quickquote/?RID=K2B9UEF2BZ"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#054383] underline underline-offset-4 hover:text-[#033466] hover:no-underline"
                    >
                      Washington Brown
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://duotax.com.au/forms/start/?rid=0012t000008AZlCAAW"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#054383] underline underline-offset-4 hover:text-[#033466] hover:no-underline"
                    >
                      Duo Tax Property Group
                    </a>
                  </li>
                </ul>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <a
                    href="https://moneysmart.gov.au/home-loans/mortgage-calculator"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#054383] underline underline-offset-4 hover:text-[#033466] hover:no-underline"
                  >
                    Home Loans Calculator
                  </a>
                  <br />
                  How much can I borrow? What will my repayments be? How can I
                  repay my loan sooner?
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <a
                    href="https://moneysmart.gov.au/budgeting/compound-interest-calculator"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#054383] underline underline-offset-4 hover:text-[#033466] hover:no-underline"
                  >
                    Compound Interest Calculator
                  </a>
                  <br />
                  How the magic of compounding grows your wealth.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <a
                    href="https://moneysmart.gov.au/managing-debt/net-worth-calculator"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#054383] underline underline-offset-4 hover:text-[#033466] hover:no-underline"
                  >
                    Net Worth Calculator
                  </a>
                  <br />
                  Work out your financial position and net worth.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <a
                    href="https://moneysmart.gov.au/managed-funds-and-etfs/managed-funds-fee-calculator"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#054383] underline underline-offset-4 hover:text-[#033466] hover:no-underline"
                  >
                    Managed Funds Fee Calculator
                  </a>
                  <br />
                  How fees and costs will affect your investment.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <a
                    href="https://moneysmart.gov.au/retirement-income/retirement-planner"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#054383] underline underline-offset-4 hover:text-[#033466] hover:no-underline"
                  >
                    Retirement Planner Calculator
                  </a>
                  <br />
                  Find out your income when you retire.
                </p>

                {/* Disclaimer */}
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

export default FreeResources;
