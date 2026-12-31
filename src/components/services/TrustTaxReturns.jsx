import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_laptop_on_table from "../../assets/images/services/laptop-on-table.jpg";

function TrustTaxReturns() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Trust Tax Returns | KL Accountants";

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
                src={img_laptop_on_table}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#071729]/90 via-[#071729]/60 to-[#071729]/10" />

              <div className="relative z-10 w-full p-6 sm:p-8 md:p-10 lg:p-12">
                <h1 className="max-w-[650px] text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-white sm:text-[34px] md:text-[40px] lg:text-[46px]">
                  Trust Tax Returns
                </h1>
              </div>
            </section>
          </div>

          {/* Main Content */}
          <div className="mx-auto w-full max-w-[900px] py-8 sm:py-10 md:py-12 lg:py-10">
            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Trusts are used mainly for asset protection and tax
                  minimisation by distributing profit to beneficiaries. Trusts
                  can be classified as:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    Discretionary Trusts (commonly called Family Trusts), where
                    distributions to beneficiaries is variable, at the
                    discretion of the trustee.
                  </li>
                  <li>
                    Unit Trusts, where distributions to beneficiaries are in a
                    fixed proportion.
                  </li>
                </ul>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The trustee, which can be individuals or a company, controls
                  the trust and holds the assets in trust for the beneficiaries,
                  who are entitled to receive a benefit from the income and/or
                  capital. Discretionary trusts can also stream certain types of
                  income and capital to different beneficiaries, if the trust
                  deed allows: such as dividends and franking credits to one
                  beneficiary and capital gains to another.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The trust files a tax return each year by 15 May. Trust tax
                  law is changing, so you should obtain up to date relevant
                  advice.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  We can explain the different types of trust and trustee
                  structures to you, and help you set up your trust. We also
                  help with the ongoing accounting and tax compliance for your
                  trust.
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

export default TrustTaxReturns;
