import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-35.jpg";

function BlogPostThirtyFive() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Maximise Your 2025 Tax Refund | KL Accountants";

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
          {/* Blog Header and Banner */}
          <div className="mx-auto w-full max-w-[900px] pt-6 sm:pt-8">
            <p className="mb-3 text-xs font-medium uppercase tracking-[2px] text-[#64748b] sm:text-sm">
              10 June 2025
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              Maximise Your 2025 Tax Refund
            </h1>

            <section className="relative h-[220px] overflow-hidden rounded-xl sm:h-[280px] md:h-[340px] lg:h-[380px]">
              <img
                src={img_blog_post_banner}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            </section>
          </div>

          {/* Main Content */}
          <div className="mx-auto w-full max-w-[900px] pb-12 pt-6 sm:pb-14 md:pb-16 md:pt-8">
            <section className="mb-6 scroll-mt-28 sm:mb-7 md:mb-8">
              <div className="space-y-4 sm:space-y-5">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  You can maximise your tax refund each year by knowing what
                  deductions you can claim:
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                For Individuals
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    Work-related expenses - memberships, subscriptions, tools,
                    protective clothing, etc.
                  </li>
                  <li>
                    Self-education expenses to maintain or improve your
                    income-earning skill
                  </li>
                  <li>
                    Work from home expenses - claim via the fixed cost method or
                    actual cost method (phone, internet, computer consumables,
                    stationery)
                  </li>
                  <li>
                    Car travel expenses - cents per km method or log book method
                    (fuel, insurance, registration, servicing, interest,
                    depreciation)
                  </li>
                  <li>
                    Deductions on investment property - interest, land tax,
                    council and water rates, insurance, repairs and maintenance,
                    depreciation. We can refer you to obtain an ATO compliant
                    depreciation report for your property.
                  </li>
                  <li>
                    Deductions on share investments - margin loan interest,
                    subscriptions.
                  </li>
                  <li>Donations to charity</li>
                </ul>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                For Business Owners
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>Depreciation on assets</li>
                  <li>Bank interest on loans</li>
                  <li>Marketing and advertising</li>
                  <li>Wages and superannuation</li>
                  <li>Accounting and professional advice</li>
                  <li>Software and subscriptions</li>
                  <li>Materials and tools</li>
                  <li>Business travel, including motor vehicles</li>
                </ul>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                How should I keep my records?
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  You can use a digital or paper filing system to store:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>Invoices and receipts</li>
                  <li>
                    Bank statements, dividend and share trading statements,
                    rental property statements, etc.
                  </li>
                  <li>
                    Logbook for your motor vehicle, diary entries for
                    work-from-home hours
                  </li>
                </ul>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                ATO Compliance
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    Keep your tax records for 5 years generally from the time
                    you lodge your return.
                  </li>
                  <li>
                    The ATO is focusing compliance on: work-related expenses,
                    work-from-home claims, rental property deductions, crypto
                    trading and side hustle income (e.g, freelancing and the gig
                    economy).
                  </li>
                </ul>
              </div>
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default BlogPostThirtyFive;
