import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-42.jpg";

function BlogPostFortyTwo() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "Payday Super from 1 July 2026: What Your Business Needs to Know | KL Accountants";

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
              7 May 2026
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              Payday Super from 1 July 2026: What Your Business Needs to Know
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
                  From <span className="font-bold">1 July 2026</span>, a major
                  shift in superannuation obligations - known as{" "}
                  <span className="font-bold">Payday Super</span> - will take
                  effect across Australia. This reform marks one of the most
                  significant changes to employer super responsibilities in
                  decades. If your business employs staff, now is the time to
                  understand how Payday Super works, {`what's`} changing, and
                  how to prepare.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                How Payday Super Works
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Under the current system, most employers pay super quarterly,
                  with payments due by the 28th of the month following the end
                  of each quarter (e.g, 28 October for July-September). This
                  allows a time gap between paying wages and paying super.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">
                    From 1 July 2026, that gap ends.
                  </span>
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Under Payday Super:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">
                      Super must be paid at the same time as wages or salary.
                    </span>
                  </li>
                  <li>
                    The contribution{" "}
                    <span className="font-bold">
                      must be received by the {`employee's`} super fund within 7
                      business days of payday.
                    </span>
                  </li>
                  <li>
                    This applies regardless of your pay cycle -{" "}
                    <span className="font-bold">
                      weekly, fortnightly, or monthly.
                    </span>
                  </li>
                </ul>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  For example:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    If you pay employees weekly, super must be paid weekly.
                  </li>
                  <li>
                    If you pay fortnightly, super must be paid every fortnight.
                  </li>
                  <li>
                    The payment must reach the fund within{" "}
                    <span className="font-bold">7 business days</span> of each
                    payday.
                  </li>
                </ul>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  There are limited exceptions, such as a{" "}
                  <span className="font-bold">
                    20-business-day window for the first contribution for a new
                    employee,
                  </span>{" "}
                  to allow time for onboarding and fund verification.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Key Changes for Employers
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <h3 className="mb-3 text-[17px] leading-[1.4] tracking-[-0.3px] text-[#17283D] sm:mb-4 sm:text-[18px] md:text-[20px] lg:text-[21px]">
                  1. New Calculation: Qualifying Earnings (QE)
                </h3>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The super guarantee rate remains{" "}
                  <span className="font-bold">12%</span>, but it will now be
                  calculated on{" "}
                  <span className="font-bold">Qualifying Earnings (QE)</span>{" "}
                  instead of Ordinary Time Earnings (OTE).
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">QE includes:</span>
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>Ordinary Time Earnings (OTE)</li>
                  <li>Salary sacrifice contributions</li>
                  <li>
                    Other eligible payments currently included in an{" "}
                    {`employee's`} salary or wages
                  </li>
                </ul>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  This broader definition means more components of pay may now
                  attract super, so payroll systems must be updated to capture
                  all qualifying amounts.
                </p>

                <h3 className="mb-3 text-[17px] leading-[1.4] tracking-[-0.3px] text-[#17283D] sm:mb-4 sm:text-[18px] md:text-[20px] lg:text-[21px]">
                  2. Tighter Deadlines and Compliance
                </h3>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The 7-business-day deadline is strict. Unlike the current
                  system, where delays of weeks may go unnoticed, the ATO will
                  have real-time visibility through enhanced{" "}
                  <span className="font-bold">Single Touch Payroll (STP)</span>{" "}
                  reporting.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  If super is not received by the fund within the deadline:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    The{" "}
                    <span className="font-bold">
                      Superannuation Guarantee Charge (SGC)
                    </span>{" "}
                    applies.
                  </li>
                  <li>
                    Interest compounds <span className="font-bold">daily</span>{" "}
                    (not annually).
                  </li>
                  <li>
                    An <span className="font-bold">administrative uplift</span>{" "}
                    may be applied based on your compliance history.
                  </li>
                  <li>
                    The SGC is <span className="font-bold">tax-deductible</span>
                    , but late payments still carry penalties.
                  </li>
                </ul>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                What You Need to Do Now
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <h3 className="mb-3 text-[17px] leading-[1.4] tracking-[-0.3px] text-[#17283D] sm:mb-4 sm:text-[18px] md:text-[20px] lg:text-[21px]">
                  1. Upgrade Your Payroll System
                </h3>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Ensure your payroll software can:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    Calculate super on{" "}
                    <span className="font-bold">Qualifying Earnings</span>.
                  </li>
                  <li>
                    Process super payments{" "}
                    <span className="font-bold">
                      automatically with each pay run
                    </span>
                    .
                  </li>
                  <li>
                    Integrate with{" "}
                    <span className="font-bold">SuperStream</span> and support{" "}
                    <span className="font-bold">7-day payment timelines</span>.
                  </li>
                </ul>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Platforms like{" "}
                  <span className="font-bold">Xero, MYOB, and QuickBooks</span>{" "}
                  already support Payday Super workflows. Confirm with your
                  provider that your system is ready.
                </p>

                <h3 className="mb-3 text-[17px] leading-[1.4] tracking-[-0.3px] text-[#17283D] sm:mb-4 sm:text-[18px] md:text-[20px] lg:text-[21px]">
                  2. Retire the Small Business Superannuation Clearing House
                  (SBSCH)
                </h3>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The{" "}
                  <span className="font-bold">
                    {`ATO's`} SBSCH will close permanently on 1 July 2026.
                  </span>{" "}
                  It is already closed to new users as of 1 October 2025.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  If you currently use SBSCH, transition now to:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    A{" "}
                    <span className="font-bold">commercial clearing house</span>
                    , or
                  </li>
                  <li>
                    A{" "}
                    <span className="font-bold">
                      payroll-integrated payment solution
                    </span>
                  </li>
                </ul>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Delayed action could result in missed payments and penalties.
                </p>

                <h3 className="mb-3 text-[17px] leading-[1.4] tracking-[-0.3px] text-[#17283D] sm:mb-4 sm:text-[18px] md:text-[20px] lg:text-[21px]">
                  3. Review Cash Flow and Budgeting
                </h3>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Paying super more frequently will impact cash flow. If{" "}
                  {`you've`} relied on quarterly payments to manage liquidity,{" "}
                  {`you'll`} need to adjust.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">Action steps:</span>
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    Model cash flow under weekly, fortnightly, or monthly super
                    outflows.
                  </li>
                  <li>
                    Build a{" "}
                    <span className="font-bold">dedicated super reserve</span>{" "}
                    to cover payments during lean periods.
                  </li>
                </ul>

                <h3 className="mb-3 text-[17px] leading-[1.4] tracking-[-0.3px] text-[#17283D] sm:mb-4 sm:text-[18px] md:text-[20px] lg:text-[21px]">
                  4. Verify Employee Super Fund Details
                </h3>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Errors in employee super details (e.g, USI, member number) can
                  delay payments and trigger SGC.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">Best practices:</span>
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>Collect and verify super details during onboarding.</li>
                  <li>
                    Update records regularly, especially for new hires and
                    contractors.
                  </li>
                </ul>

                <h3 className="mb-3 text-[17px] leading-[1.4] tracking-[-0.3px] text-[#17283D] sm:mb-4 sm:text-[18px] md:text-[20px] lg:text-[21px]">
                  5. Train Your Team
                </h3>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Ensure your payroll officer, bookkeeper, and HR staff
                  understand:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>The new 7-day deadline.</li>
                  <li>How to handle failed or bounced payments.</li>
                  <li>The importance of timely corrections.</li>
                </ul>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Mistakes that were once minor may now result in immediate
                  compliance breaches.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Final Pay Run Before 1 July 2026
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  For the{" "}
                  <span className="font-bold">April-June 2026 quarter</span>,
                  the final super payment under the old system is due by{" "}
                  <span className="font-bold">28 July 2026</span>. However, to
                  avoid overlap and confusion:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">
                      Pay June 2026 super during your final pay run before 1
                      July 2026.
                    </span>
                  </li>
                  <li>
                    This ensures a clean transition into the new system and
                    avoids double obligations.
                  </li>
                </ul>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Why This Matters
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Payday Super is designed to:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    Improve retirement outcomes through{" "}
                    <span className="font-bold">earlier compounding.</span>
                  </li>
                  <li>
                    Reduce{" "}
                    <span className="font-bold">
                      unpaid and underpaid super.
                    </span>
                  </li>
                  <li>
                    Increase{" "}
                    <span className="font-bold">
                      transparency and accountability.
                    </span>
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

export default BlogPostFortyTwo;
