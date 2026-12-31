import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-6.jpg";

function BlogPostSix() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Some Considerations from 1 July 2022 | KL Accountants";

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
              7 June 2022
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              Some Considerations from 1 July 2022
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
                <ol className="list-decimal space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    If you are an employer with 19 or less employees, their STP
                    (Single Touch Payroll) finalisation is due by 14 July 2022.
                    If some of your employees are family members, then their STP
                    finalisation is due by 30 September.
                  </li>
                  <li>
                    The temporary 50% reduction in superannuation minimum
                    drawdown requirements for account based pensions and similar
                    products has been extended to 30 June 2023.
                  </li>
                  <li>
                    From 1 July 2022, people aged 67 to 74 will no longer need
                    to meet the work test when making non-concessional or
                    salary-sacrificed superannuation contributions, to allow
                    older Australians to save in retirement. If you are under
                    age 75, you can also bring forward up to three times the
                    annual general cap (i.e, up to $330,000). Note that the
                    above does not apply to personal concessional (i.e,
                    deductible) contributions for people aged 67 to 74, where
                    the work test still applies.
                  </li>
                </ol>
              </div>
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default BlogPostSix;
