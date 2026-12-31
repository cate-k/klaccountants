import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-34.jpg";

function BlogPostThirtyFour() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Tax Changes from 1 July 2025 | KL Accountants";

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
              Tax Changes from 1 July 2025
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
            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                For Individuals
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">
                      From 1 July 2025, you can no longer claim an income tax
                      deduction for ATO interest charges
                    </span>{" "}
                    on unpaid tax liabilities incurred from the 2025-2026 year
                    onwards. Any ATO interest charges incurred prior to 1 July
                    2025 remains deductible for the 2024-2025 and earlier income
                    years.
                  </li>
                  <li>
                    <span className="font-bold">
                      The ATO is cracking down on work-related expenses
                    </span>{" "}
                    (including work from home deductions), car-related travel
                    claims, and investment property expenses. When making a
                    claim, please ensure that you have paid for the expense
                    yourself, that it is directly related to your income and
                    that it is not private in nature. Also have documentation or
                    receipts in case you are asked to justify the expense.
                  </li>
                </ul>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                For Small Businesses
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">
                      The $20,000 instant asset write-off
                    </span>{" "}
                    ends on 30 June 2025. It will revert to $1,000 per asset
                    from 1 July 2025. Labor, however, had earlier promised to
                    extend the $20,000 write-off threshold by another year to 30
                    June 2026 if it was re-elected. While winning the election
                    and technically legislating the extension, there had been no
                    funding allocated for this in the 2025 federal budget. This
                    creates a dilemma.
                  </li>
                  <li>
                    So if you need equipment now, buy it quickly and have it
                    installed and ready to use by 30 June 2025. If you wait till
                    later, there is no guarantee that the $20,000 write-off will
                    be certain. If you can afford to wait, stay informed about
                    government announcements later in the tax year, to give
                    greater clarity.
                  </li>
                </ul>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Superannuation
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    The Superannuation Guarantee rate for employers will
                    increase from 11.5% to 12% on 1 July 2025.
                  </li>
                  <li>
                    The Labor {`government's`} election win means that its plan
                    to double the tax rate on super funds with a balance over $3
                    million per member from 15% to 30% will proceed. This plan
                    (known as the Division 296 tax) includes the controversial
                    tax on unrealised capital gains. This has not become law
                    yet, as the new legislation will be re-introduced to both
                    houses of parliament at the end of July. If it passes, more
                    details will be released during the course of the year.
                    Currently this proposed law affects you if your member
                    balance is over $3 million. You may consider strategies on
                    how to structure your super and non-super investments
                    (including the use of discretionary trusts), but this should
                    be part of an overall retirement strategy.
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

export default BlogPostThirtyFour;
