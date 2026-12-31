import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-23.jpg";

function BlogPostTwentyThree() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Proposed Tax on Super Balances Over $3M | KL Accountants";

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
              1 December 2023
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              Proposed Tax on Super Balances Over $3M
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
                  The government is forging ahead with its plan to tax
                  individuals who have a superannuation member balance of over
                  $3 million. The draft legislation is in the public
                  consultation phase for now. If implemented, these changes will
                  reduce the effectiveness of superannuation for members with
                  high balances, and introduce a profound departure from the
                  present tax system, in the form of taxing unrealised capital
                  gains.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Who does this apply to?
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Individuals whose total member balance is over $3 million will
                  be subject to an additional 15% tax to the portion of earnings
                  from that balance that exceeds the $3M threshold.{" "}
                  {`"Earnings"`} is measured by the increase in the members
                  account from 30 June of the previous year to 30 June of the
                  present year. Contributions and withdrawals are not taken into
                  account; however, it means that unrealised capital gains are
                  taxed. This is a new definition of {`"earnings"`} not merely
                  the profit earned by the fund, but it includes the unrealised
                  increase in capital value.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The member is liable for the tax, not their super fund. He or
                  she can pay the tax personally or request their super fund to
                  release the tax amount.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                When does this commence (if legislation passes)?
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  From 1 July 2025.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                When is the tax payable?
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Within 84 days of the ATO giving the notice of assessment.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Will the $3M threshold be indexed?
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  No. Consider a $2M member balance today, earning 7% p.a.
                  compounding. This balance would reach $3M in 6 years, assuming
                  no withdrawals or contributions. The $3M includes their total
                  super balance, so both their accumulation and pension amounts
                  are caught by this measure.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Can I get a refund if my earnings have a negative year?
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  No. Negative earnings will be carried forward to offset the
                  tax in future years, so the government will not refund
                  notional tax on negative earnings.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                What are some of the problems?
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">
                      Liquidity shortfalls due to tax on unrealised gains.
                    </span>{" "}
                    If you have a large illiquid asset like direct property or
                    unlisted property trusts in your super fund, you may be
                    forced to sell in a poor market to pay a small amount of tax
                    - if you have few liquid assets outside of your super fund
                    to meet the liability.
                  </li>
                  <li>
                    <span className="font-bold">
                      No tax refunds for negative {`"earnings"`}.
                    </span>{" "}
                    As your fund experiences the normal market cycle, years of
                    positive earnings may be followed by a few years of negative{" "}
                    {`"earnings"`}. However, there is no way to recoup the tax
                    paid during the good years. Instead the loss in{" "}
                    {`"earnings"`} is carried forward to offset future positive{" "}
                    {`"earnings"`}. If the fund is in pension phase, there may
                    then be difficulties in meeting minimum pension payments.
                  </li>
                  <li>
                    <span className="font-bold">
                      You have only 84 days to pay.
                    </span>{" "}
                    If you have to sell a property, this may not be enough time
                    from the marketing to settlement.
                  </li>
                </ul>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Be prepared now
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Even though this measure has not yet been passed into law, it
                  would be wise to review your structure and strategy with your
                  adviser, to be well prepared for the proposed changes.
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

export default BlogPostTwentyThree;
