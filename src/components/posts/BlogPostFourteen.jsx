import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-14.jpg";

function BlogPostFourteen() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "The Proposed Government Changes to Superannuation for Balances over $3 Million | KL Accountants";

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
              10 March 2023
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              The Proposed Government Changes to Superannuation for Balances
              over $3 Million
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
                  Superannuation is the big pot of gold that governments
                  salivate over. As the years go by the rules keep changing in
                  favour of the government. Unfortunately we just have to deal
                  with it and plan as best as we can. That being said,
                  superannuation is still a good concessionally tax vehicle to
                  save for retirement, compared to other alternatives. As rules
                  change so do the strategies to mitigate these.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  So far the current federal government has announced the
                  following changes to commence from 1 July 2025, provided they
                  win the next election:
                </p>

                <ol className="list-decimal space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    Super accumulation balances greater than $3m will be taxed
                    at 30%, an increase from the current 15%. This $3m will not
                    be indexed.
                  </li>
                  <li>
                    The $3m refers to an individual {`member's`} total balance
                    across multiple super funds.
                  </li>
                  <li>
                    There will be three tax rates for earnings in
                    superannuation:
                    <div className="my-5 overflow-hidden rounded-xl border border-[#DCE3EB] shadow-sm">
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[420px] border-collapse text-left text-sm sm:text-[15px]">
                          <thead>
                            <tr className="bg-[#17283D] text-white">
                              <th className="px-5 py-4 font-semibold tracking-wide">
                                Member Balance
                              </th>
                              <th className="px-5 py-4 text-center font-semibold tracking-wide">
                                Tax Rate
                              </th>
                            </tr>
                          </thead>

                          <tbody className="divide-y divide-[#E5EAF0]">
                            <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                              <td className="px-5 py-4">
                                Up to $1.7m in retirement phase
                              </td>
                              <td className="px-5 py-4 text-center font-semibold text-[#17283D]">
                                0%
                              </td>
                            </tr>

                            <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                              <td className="px-5 py-4">
                                Amounts up to $3m in accumulation phase
                              </td>
                              <td className="px-5 py-4 text-center font-semibold text-[#17283D]">
                                15%
                              </td>
                            </tr>

                            <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                              <td className="px-5 py-4">
                                Over $3m in accumulation phase
                              </td>
                              <td className="px-5 py-4 text-center font-semibold text-[#17283D]">
                                30%
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </li>
                  <li>
                    The current 1/3 CGT discount on the sale of assets held for
                    over 12 months will be retained, for balances under
                    $3m.{" "}
                  </li>
                  <li>
                    The 30% tax will include CGT on realised and unrealised
                    capital gains. This is a departure from normal tax policy on
                    only realised gains, as it will include a{" "}
                    {`'mark-to-market'`} assessment each year for unrealised
                    gains.
                  </li>
                  <li>
                    Negative earnings can be carried forward to offset future
                    taxes.
                  </li>
                </ol>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                The Liquidity Challenge for Taxing Unrealised Gains
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Many questions are still unanswered as the details have yet to
                  be worked out, such as the basis for valuation on property
                  assets, unlisted shares, and what is the treatment of
                  unrealised losses. Also concerning is that it sets a precedent
                  on taxing unrealised gains for assets outside of
                  superannuation, just as there is some debate in the US about
                  taxing unrealised gains on property, etc.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  For super funds with large, illiquid assets like property, the
                  challenge is whether there is enough cash to pay for annual
                  taxes that includes unrealised capital growth. Investors can
                  pay this from another superannuation fund that is more liquid
                  or from assets outside of superannuation - personally or from
                  their discretionary trust.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Conclusion
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  It is recommended to get advice if you have over $3m in
                  superannuation or are likely to have over $3m by 1 July 2025.
                  These changes will be implemented in the 2025-2026 tax year,
                  with the tax assessments and first tax payable occurring in
                  2026-2027.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Much can change in the meantime, as there is a long way to go
                  in the politics. For people with over $3m in superannuation,
                  some assets could be transferred to a family trust or
                  investment company, or to the super of a low-balance spouse,
                  or invested more in the family home. There are a range of
                  strategies to consider and to plan ahead of time, particularly
                  closer to 2025 when more definite details emerge.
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

export default BlogPostFourteen;
