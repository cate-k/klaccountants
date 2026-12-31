import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-5.jpg";

function BlogPostFive() {
  const location = useLocation();

  useEffect(() => {
    document.title = "End of Financial Year 2022 Reminders | KL Accountants";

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
              End of Financial Year 2022 Reminders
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
                  {`Here's`} a quick checklist of reminders for you to consider
                  doing (as applicable) before the end of the Australian tax
                  year, 30 June 2022:
                </p>

                <ol className="list-decimal space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    Claim as tax deductions:
                    <ul className="list-disc mt-3 space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:mt-3.5 sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                      <li>
                        Superannuation - make a personal concessional
                        contribution (up to a total of $27,500 for the year).
                      </li>
                      <li>
                        Purchase plant and equipment, supplies and any items you
                        need for your business or work, especially before supply
                        chain shortages bite later this year.
                      </li>
                      <li>
                        Prepay expenses such as interest, insurance or
                        subscriptions.
                      </li>
                    </ul>
                  </li>
                  <li>
                    If you have a SMSF, remember to withdraw your minimum
                    pension before 30 June.
                  </li>
                  <li>
                    The company tax rate is 25% from the 2021-22 year onwards,
                    provided the turnover is under $50 million and any passive
                    income earned cannot exceed 80%.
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

export default BlogPostFive;
