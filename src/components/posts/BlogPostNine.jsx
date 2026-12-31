import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-9.jpg";

function BlogPostNine() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "Most Common Tax Deductions for Wage Employees | KL Accountants";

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
              10 January 2023
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              Most Common Tax Deductions for Wage Employees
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
                  Employees who are paid wages or salary are the biggest number
                  of tax payers in Australia. Some of the most common deductions
                  that you as an employee can claim include:
                </p>

                <ol className="list-decimal space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">Work-related expenses:</span>{" "}
                    You can claim deductions for expenses that are directly
                    related to your work, such as uniforms, subscriptions,
                    mobile phone, tools and equipment, and travel expenses.
                  </li>
                  <li>
                    <span className="font-bold">Home office expenses:</span> If
                    you work from home, you may be able to claim deductions for
                    a portion of your home office expenses, such as electricity,
                    stationery, internet and so on.
                  </li>
                  <li>
                    <span className="font-bold">Professional development:</span>{" "}
                    You can claim for expenses related to professional
                    development, such as webinars, courses and conferences,
                    including travel and accomodation.
                  </li>
                  <li>
                    <span className="font-bold">Self-education expenses:</span>{" "}
                    If you are studying a course that is directly related to
                    your work, you can claim tuition fees and textbooks.
                  </li>
                  <li>
                    <span className="font-bold">Vehicle expenses:</span> If you
                    use your vehicle for work purposes, you may be able to claim
                    expenses such as fuel, depreciation, insurance, interest on
                    the financed amount, repairs and maintenance. You will
                    either need to keep a log book for 12 weeks to show the
                    percentage of work-related kilometres travelled, or you may
                    use the cents per km method (if your travel is under 5,000
                    km for the year).
                  </li>
                  <li>
                    <span className="font-bold">Donations:</span> To a
                    tax-deductible charity or a school/church building fund.
                  </li>
                </ol>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  It is important to keep accurate records and receipts of all
                  work-related expenses to claim deductions on your tax return.
                  It is also advisable to seek professional advice to ensure
                  that you are claiming all the deductions that you are entitled
                  to.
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

export default BlogPostNine;
