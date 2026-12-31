import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-32.jpg";

function BlogPostThirtyTwo() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "Why All the Fuss? The Controversial Unrealised Capital Gains Tax on Superannuation Balances over $3 Million | KL Accountants";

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
              Why All the Fuss? The Controversial Unrealised Capital Gains Tax
              on Superannuation Balances over $3 Million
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
                  This is the proposed Division 296 tax, commencing on 1 July
                  2025, on individuals with a Total Superannuation Balance (TSB)
                  over $3 million. It is expected the legislation will be
                  re-introduced when Parliament resumes in July 2025.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                How will the tax work?
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Under the current proposal:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    An additional 15% tax (bringing the total tax to 30%) will
                    apply to the earnings attributed to the portion of your TSB
                    exceeding $3 million at the end of the financial year.
                  </li>
                  <li>
                    The earnings includes unrealised capital gains based on your
                    TSB increase from the previous year. This means the
                    additional tax will apply even if you have not sold assets.
                  </li>
                </ul>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Why the furore?
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The tax on unrealised gains is the first of its kind in
                  Australia (and very rare even in the world). It particularly
                  affects SMSF members with illiquid assets such as property
                  (farms, commercial properties, unlisted property trusts,
                  collectables, etc.) as there may not be enough cash in the
                  fund to pay the tax each year, without selling the main
                  asset(s).
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Any unrealised loss will be treated as a carried forward loss
                  for future years to reduce future gains, not as a cash refund.
                  Some argue that this tax is a tax on inflation, as property
                  and collectables are a hedge against inflation.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Should I do anything now?
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  At this stage it may be best to be cautious until the
                  legislation is finalised, as there may be some changes and
                  compromises before the final version. If you withdraw your
                  money from super before the law passes, you may not be able to
                  re-contribute due to caps, age and eligibility limits.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  You should consider your overall retirement and estate
                  planning strategy, including:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    Tax implications of transferring investments outside of
                    superannuation (e.g, in individual names or in a
                    discretionary trust)
                  </li>
                  <li>Capital gains tax of any realised super assets</li>
                  <li>
                    The liquidity and cashflow of your super fund to meet tax
                    liabilities
                  </li>
                  <li>Personal circumstances and objectives</li>
                  <li>
                    If you also have foreign residency, decide how to structure
                    your assets to be an Australian or foreign tax resident.
                  </li>
                </ul>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  In spite of the controversy surrounding this new Div 296 tax,
                  superannuation will still continue to be a tax-effective
                  structure for retirement savings - at least up to a point. You
                  should consider this as part of a wider context of wealth
                  preservation.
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

export default BlogPostThirtyTwo;
