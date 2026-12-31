import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-27.jpg";

function BlogPostTwentySeven() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Tax Planning Before 30 June 2024 | KL Accountants";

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
              Tax Planning Before 30 June 2024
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
                  To lower your tax bill for this financial year, you may
                  consider some of these tax planning strategies and implement
                  them before 30 June 2024:
                </p>

                <ol className="list-decimal space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">
                      Make a personal concessional contribution (i.e, tax
                      deductible) into your superannuation fund.
                    </span>{" "}
                    You will need to check with your super fund on the correct
                    reference code to indicate it is to be a concessional (i.e,
                    deductible) contribution, plus complete a Notice of Intent
                    to Claim form to provide to your super fund. Alternatively,
                    you could ask your employer if you can{" "}
                    <span className="font-bold">
                      salary sacrifice part or all of your next pay run into
                      superannuation
                    </span>{" "}
                    before 30 June 2024. Note that the total of your personal
                    and employer concessional contributions for the 2024 year
                    must be no more than $27,500. From 1 July 2024, the
                    concessional contribution cap increases to $30,000 per
                    person.
                  </li>
                  <li>
                    Note that if your total super balance is under $500,000 at
                    the end of the previous year, then you may be able to make
                    over $27,500 of concessional contributions this year, to{" "}
                    <span className="font-bold">
                      utilise your unused concessional contribution limits
                    </span>{" "}
                    from the last 5 years.
                  </li>
                  <li>
                    If you wish to make a{" "}
                    <span className="font-bold">
                      non-concessional contribution
                    </span>{" "}
                    (i.e, from after tax income so {`it's`} non-deductible),
                    then the cap for the 2024 financial year is $110,000 per
                    person. This cap increases to $120,000 per person for the
                    2024-2025 year.
                  </li>
                  <li>
                    If you have a fixed rate loan against your investment
                    property or share portfolio, you may be able to{" "}
                    <span className="font-bold">prepay interest</span> (if
                    permitted by your lender) for the next 12 months, and claim
                    that interest as a deduction this year. You may also choose
                    to{" "}
                    <span className="font-bold">
                      bring forward some expenses
                    </span>{" "}
                    (e.g, insurance, rates, levies, etc.) and pay them before
                    the end of financial year.
                  </li>
                  <li>
                    If you have a business under $10 million in annual turnover
                    (as a sole trader, company or trust), you can purchase plant
                    and equipment for your business. Then{" "}
                    <span className="font-bold">
                      business assets up to $20,000 may be written off entirely
                      in the 2024 year.
                    </span>{" "}
                    So you can deduct up to $20,000 per item for the financial
                    year. This instant asset write-off scheme continues until 30
                    June 2025, unless it is extended again.
                  </li>
                  <li>
                    You may wish to make a{" "}
                    <span className="font-bold">donation to charity</span> or a
                    school building fund before year end, to claim that in your
                    tax return.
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

export default BlogPostTwentySeven;
