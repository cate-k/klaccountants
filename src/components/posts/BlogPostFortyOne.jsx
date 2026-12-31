import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-41.jpg";

function BlogPostFortyOne() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "New Division 296 Tax on Superannuation Balances Over $3 Million for Each Member | KL Accountants";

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
              7 May 2026
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              New Division 296 Tax on Superannuation Balances Over $3 Million
              for Each Member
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
                  <span className="font-bold">Division 296</span> is a new
                  Australian tax on superannuation earnings for individuals with
                  a{" "}
                  <span className="font-bold">
                    Total Superannuation Balance (TSB)
                  </span>{" "}
                  exceeding <span className="font-bold">$3 million</span>.
                  Passed into law in March 2026, it takes effect from{" "}
                  <span className="font-bold">1 July 2026</span> (the 2026-27
                  financial year) and applies to the proportion of realized
                  earnings attributable to balances above the threshold.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The tax structure involves two tiers:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">15% additional tax</span> (30%
                    total effective rate) on earnings relating to the portion of
                    the balance between{" "}
                    <span className="font-bold">
                      $3 million and $10 million.
                    </span>
                  </li>
                  <li>
                    <span className="font-bold">25% additional tax</span> (40%
                    total effective rate) on earnings relating to the portion of
                    the balance{" "}
                    <span className="font-bold">above $10 million</span>.
                  </li>
                </ul>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Key operational details include:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">Calculation Basis:</span> The
                    tax applies only to{" "}
                    <span className="font-bold">realized earnings</span> (cash
                    after asset sales, dividends, interest, rent), not
                    unrealized capital gains.
                  </li>
                  <li>
                    <span className="font-bold">Thresholds:</span> The $3
                    million and $10 million thresholds are indexed to CPI
                    annually ($150,000 and $500,000 increments respectively).
                  </li>
                  <li>
                    <span className="font-bold">Liability:</span> It is a{" "}
                    <span className="font-bold">personal tax</span> assessed on
                    the individual, not the fund. Taxpayers can pay
                    out-of-pocket or use an ATO release authority to deduct it
                    from super.
                  </li>
                  <li>
                    <span className="font-bold">SMSF Options:</span> SMSF
                    members can elect for a{" "}
                    <span className="font-bold">cost base reset</span> of all
                    fund assets by the 2026-27 tax return due date to manage
                    future capital gains, though this is an irreversible
                    decision.
                  </li>
                  <li>
                    <span className="font-bold">Estate Implications:</span>{" "}
                    Division 296 liabilities become debts of the {`deceased's`}{" "}
                    estate, which can create misalignment if superannuation
                    passes to different beneficiaries than those inheriting the
                    estate assets.
                  </li>
                </ul>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  For members with balances over $3 million, key planning
                  strategies include:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">
                      Withdrawing assets before 30 June 2027
                    </span>{" "}
                    to reduce the Total Superannuation Balance (TSB) below the
                    $3 million threshold, as the transitional rule allows this
                    to avoid the tax for the first year.
                  </li>
                  <li>
                    <span className="font-bold">
                      Electing a cost base reset
                    </span>{" "}
                    for SMSFs by the 2026-27 tax return due date to exclude
                    unrealised gains accrued prior to 1 July 2026 from future
                    Division 296 calculations.
                  </li>
                  <li>
                    <span className="font-bold">
                      Reviewing contribution and pension strategies
                    </span>{" "}
                    prior to 30 June 2026 to manage balance growth and ensure
                    sufficient liquidity to pay the personal tax liability,
                    which can be released from super via an ATO release
                    authority.
                  </li>
                  <li>
                    <span className="font-bold">
                      Modelling realised vs. unrealised gains
                    </span>{" "}
                    to understand post-tax outcomes, as the tax applies only to
                    realised earnings, potentially altering asset allocation
                    decisions for funds holding direct property or unlisted
                    assets.
                  </li>
                </ul>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The tax is assessed to the{" "}
                  <span className="font-bold">individual</span>, not the super
                  fund, and applies to all super interests including SMSFs,
                  retail funds, and defined benefit interests, though standard
                  retail funds cannot access the cost base reset option
                  available to SMSFs.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  There is no one-size-fits all strategy. Analysis and advice
                  are highly dependent on individual circumstances.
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

export default BlogPostFortyOne;
