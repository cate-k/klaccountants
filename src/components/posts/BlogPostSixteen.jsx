import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-16.jpg";

function BlogPostSixteen() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "Some Key Takeaways from the Federal Budget of 9 May 2023 | KL Accountants";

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
              11 May 2023
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              Some Key Takeaways from the Federal Budget of 9 May 2023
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
                  The 2023 Federal Budget is a tame, prudent budget, addressing
                  immediate challenges but with no long term vision on tax
                  reform to make Australia more productive. Perhaps the biggest
                  winner from the Budget is the ATO, with boosted funding for a
                  tougher compliance crackdown on tax payers: $90 million in
                  funding to the ATO and $1.2 million to Treasury to extend the
                  Personal Income Tax Compliance Program for two years.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  There were some cost of living relief measures for lower
                  income individuals, such as an increase in the Medicare levy
                  low-income thresholds for singles, families and seniors and
                  pensioners from 1 July 2022.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Expect a Lower Tax Refund for 2023 with the ending of the Low
                and Middle-Income Tax Offset
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  There was, however, no extension of the Low and Middle-Income
                  Tax Offset (LMITO) which expired on 30 June 2022. In 2022 the
                  LMITO provided eligible taxpayers earning up to $126,000 a tax
                  offset of up to $1,500 once their tax returns were lodged.
                  With LMITO removed, many middle income earners will have
                  either a lower refund or more tax to pay for 2023. This will
                  exacerbate the cost of living pressures for millions of
                  Australians.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Small Business
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  There was not much joy for small business: a temporary
                  increase in the instant asset write-off threshold to $20,000
                  for from 1 July 2023 until 30 June 2024. No where near as good
                  as the full expensing for the previous year, but still better
                  than nothing.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Superannuation
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The government will proceed with the additional 15% tax on
                  superannuation accumulation balances greater than $3 million,
                  as previously announced. This will include a tax on unrealised
                  gains, which is a first in tax policy.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The government also confirmed a move to payday super, which
                  would help employees receive more frequent superannuation
                  payments, but create more administrative burdens for
                  employers.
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

export default BlogPostSixteen;
