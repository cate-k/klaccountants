import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-28.jpg";

function BlogPostTwentyEight() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Tax Reminders for June and July | KL Accountants";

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
              10 June 2024
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              Tax Reminders for June and July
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
                  Here are some reminders to do in June or July each year:
                </p>

                <ol className="list-decimal space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    If you have a discretionary trust (commonly called, a family
                    trust), please ensure that you sign your relevant trust
                    distribution minutes before 30 June.
                  </li>
                  <li>
                    If your self-managed superannuation fund (SMSF) is in
                    pension phase, please withdraw your minimum pension amount
                    before 30 June, to remain a complying super fund.
                  </li>
                  <li>
                    If you are an employer with arms-length employees, your
                    deadline for finalising their Single Touch Payroll (STP)
                    reporting is 14 July each year, for wages in the previous
                    financial year. This is so that your employees can quickly
                    submit their tax returns with PAYG data that matches what
                    their employer have reported to the ATO. If you have closely
                    held employees (i.e, family members), then your due date is
                    generally 30 September.
                  </li>
                  <li>
                    Also please ensure that your {`employee's`} superannuation
                    payment for the April to June quarter is paid by 28 July, to
                    avoid the super guarantee charge for late payments.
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

export default BlogPostTwentyEight;
