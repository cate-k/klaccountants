import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-38.jpg";

function BlogPostThirtyEight() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Meals - What Can and Can't Be Claimed | KL Accountants";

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
              2 March 2026
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              Meals - What Can and {`Can't`} Be Claimed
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
                  Sometimes it can be confusing to know when meals can be tax
                  deductible by the ATO and when they {`can't`}.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Meals are not deductible if the travel does not involve an
                  overnight stay for work or business. So meals incurred on day
                  trips to visit customers, suppliers, entertainment and
                  meetings are not deductible.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  If you stay away from home overnight for work or business,
                  then claiming meals are allowed for breakfast, lunch and
                  dinner that fall within the actual travel period. For example,
                  if you leave at 10am Wednesday and return home at 3pm
                  Thursday, you can claim reasonable amounts for lunch and
                  dinner on Wednesday and breakfast and lunch on Thursday.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  To claim meal expenses without keeping detailed receipts, the
                  amount spent must be within the {`ATO's`} reasonable allowance
                  rates for the relevant tax year. These rates vary depending on
                  the location (e.g, high-cost cities in Australia or overseas)
                  and the {`employee's`} salary.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  For employees earning $148,250 or less annually, the
                  reasonable allowance rates for 2025-2026 are $34.75 for
                  breakfast, $39.10 for lunch, $66.65 for dinner, and $24.50 for
                  incidentals in high-cost locations. You cannot combine these
                  amounts across meals; each meal must be considered separately.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  For travel lasting six or more consecutive nights, a travel
                  diary is mandatory, and you must record business activities,
                  dates, places, and the proportion of time spent on business
                  versus personal activities. Even for shorter trips,
                  maintaining records is strongly recommended to support your
                  claim.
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

export default BlogPostThirtyEight;
