import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-12.jpg";

function BlogPostTwelve() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "Revised Fixed Rate Method for Calculating Work From Home Deductions for 2022-2023 | KL Accountants";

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
              24 February 2023
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              Revised Fixed Rate Method for Calculating Work From Home
              Deductions for 2022-2023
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
                  For the 2022-2023 tax year, the Australian Taxation Office
                  (ATO) has announced changes to using the fixed rate method to
                  claim working from home expenses.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Under the current system, taxpayers who work from home can
                  claim a deduction for expenses such as electricity, internet,
                  and phone bills. The ATO has revised the fixed rate method to
                  one set rate, instead of two. The previous 52c per hour fixed
                  rate method or 80c per hour shortcut method ended on 30 June
                  2022.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  From 1 July 2022, there are two methods available to calculate
                  your work from home claims:
                </p>

                <ol className="list-decimal space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">
                      Revised fixed rate method at a rate of 67 cents per hour
                    </span>{" "}
                    for each hour you work from home. This rate covers the costs
                    of electricity and gas, internet, phone, stationery and
                    computer consumables (such as printer tone and paper). You{" "}
                    {`can't`} claim any additional separate expenses for these
                    items.
                    <br />
                    <br />
                    You can separately claim for other work-related items such
                    as desks, office chairs, computers, bookshelves, keyboards,
                    monitors, desk lamps, etc. Any item over $300 is
                    depreciated.
                    <br />
                    <br />
                    <span className="font-bold">
                      From 1 March 2023, you must keep a timesheet or diary of
                      the total number of actual hours worked from home. An
                      estimate of the hours worked from home is insufficient
                      evidence. Also you must keep at least one record for each
                      of the running expenses included in the fixed rate method
                      above, plus records of your additional deductions
                      (depreciating assets, etc). So there is more record
                      keeping than in the previous {`years'`} fixed rate
                      methods.
                    </span>
                    <br />
                    <br />
                    More detailed explanations are provided in{" "}
                    <a
                      href="https://www.ato.gov.au/individuals/income-and-deductions/deductions-you-can-claim/working-from-home-expenses/fixed-rate-method---67-cents/"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#054383] underline underline-offset-4 hover:text-[#033466] hover:no-underline"
                    >
                      this ATO link
                    </a>
                    .
                  </li>
                  <li>
                    <span className="font-bold">The Actual cost method</span>{" "}
                    requires taxpayers to keep records of all their expenses
                    related to working from home. This includes receipts for
                    electricity bills, phone and internet bills, stationary,
                    computer consumables and all other expenses and depreciating
                    assets incurred while working from home.
                    <br />
                    <br />
                    You can read more about this in{" "}
                    <a
                      href="https://www.ato.gov.au/Individuals/Income-and-deductions/Deductions-you-can-claim/Working-from-home-expenses/Actual-cost-method/"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#054383] underline underline-offset-4 hover:text-[#033466] hover:no-underline"
                    >
                      the ATO link
                    </a>
                    .
                  </li>
                </ol>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  {`It's`} important for taxpayers to consider which method is
                  best for their individual circumstances.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">
                    For the revised fixed rate method, please take note of the
                    additional record keeping requirements from 1 March 2023.
                  </span>{" "}
                  Those who work from home for a limited number of hours each
                  week may find the fixed rate method simpler and more
                  convenient. However, those who work from home for longer
                  periods or who have significant expenses related to their home
                  office may find that the actual cost method is more
                  beneficial.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  {`It's`} worth noting that taxpayers can switch between the
                  two methods from year to year, depending on their
                  circumstances. However, {`it's`} important to keep accurate
                  records of expenses as the ATO may ask for evidence to support
                  any claims made.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  If you have any questions or concerns about claiming working
                  from home expenses, feel free to contact us or visit the ATO
                  website for further information.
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

export default BlogPostTwelve;
