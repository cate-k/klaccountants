import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-2.jpg";

function BlogPostTwo() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "Single Touch Payroll (STP) Phase 2 for Businesses with Employees | KL Accountants";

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
              10 January 2022
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              Single Touch Payroll (STP) Phase 2 for Businesses with Employees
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
                  The {`government's`} roadmap for mandatory STP reporting Phase
                  2 started on 1 January 2022. The Digital Service Provider that
                  you are using for your business (e.g, Xero, Reckon, etc) would
                  have updated their software to include these changes, or they
                  will let you know if they have applied for a deferral for
                  their customers.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Key changes include the reporting of more specific income
                  types and components (such as paid leave, allowances,
                  overtime, bonuses, {`directors'`} fees), instead of a single
                  gross amount.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Some of the main benefits, according to the ATO are:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    You no longer have to send your {`employees'`} TFN
                    declarations to the ATO.
                  </li>
                  <li>
                    Payroll information will be shared with Services Australia
                    to streamline their interactions with customers.
                  </li>
                  <li>
                    You no longer need to provide separation certificates when
                    your employees leave.
                  </li>
                </ul>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  More information about STP Phase 2 is available from the{" "}
                  <a
                    href="https://www.ato.gov.au/Business/Single-Touch-Payroll/Expanding-Single-Touch-Payroll-(Phase-2)/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#054383] underline underline-offset-4 hover:text-[#033466] hover:no-underline"
                  >
                    ATO link
                  </a>
                  .
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Note that STP reporting is required for businesses with
                  employees. It is not required for self-employed sole traders
                  with no other employees.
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

export default BlogPostTwo;
