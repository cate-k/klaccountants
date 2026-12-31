import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-11.jpg";

function BlogPostEleven() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "Reviewing your Life and Income Protection Insurance Needs for the New Year | KL Accountants";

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
              Reviewing your Life and Income Protection Insurance Needs for the
              New Year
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
                  <span className="font-bold">Life insurance</span> is a type of
                  insurance that provides financial protection to the{" "}
                  {`policyholder's`} beneficiaries in the event of the{" "}
                  {`policyholder's`} death. It can be used to cover expenses
                  such as funeral costs, outstanding debts, and future financial
                  needs.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">
                    Total and permanent disability (TPD) insurance
                  </span>{" "}
                  is a type of insurance that provides financial protection to
                  the policyholder in the event that they become permanently
                  disabled and are unable to work. It can be used to cover
                  expenses such as medical bills, rehabilitation costs, and
                  ongoing living expenses.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">Income protection insurance</span>{" "}
                  is a type of insurance that provides financial protection to
                  the policyholder in the event that they are unable to work due
                  to illness or injury. It can provide a replacement income to
                  cover expenses such as mortgage payments, rent, and living
                  expenses.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">Critical illness insurance</span>{" "}
                  is a type of insurance that provides financial protection to
                  the policyholder in the event that they are diagnosed with a
                  specific critical illness, such as cancer or heart attack. It
                  can be used to cover expenses such as medical bills,
                  rehabilitation costs, and ongoing living expenses.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  For life, TPD and critical illness insurance, a lump sum tax
                  free amount is paid out on a successful claim. For income
                  protection insurance, a taxable income stream is paid each
                  month after the waiting period.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  It is important to carefully consider your insurance needs and
                  to seek professional advice before purchasing any insurance
                  policy. It is also important to carefully review the terms and
                  conditions of a policy to understand what is and is not
                  covered.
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

export default BlogPostEleven;
