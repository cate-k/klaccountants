import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-25.jpg";

function BlogPostTwentyFive() {
  const location = useLocation();

  useEffect(() => {
    document.title = "ATO Tax Rate Changes from 1 July 2024 | KL Accountants";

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
              ATO Tax Rate Changes from 1 July 2024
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
                  ATO tax rates are changing from 1 July 2024. You can compare
                  the changes from 2024-25 to the current tax rates in 2023-24
                  in the following tables:
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Resident Tax Rates 2024-25
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <div className="my-5 overflow-hidden rounded-xl border border-[#DCE3EB] shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[420px] border-collapse text-left text-sm sm:text-[15px]">
                      <thead>
                        <tr className="bg-[#17283D] text-white">
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            Taxable Income
                          </th>
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            Tax on this Income
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-[#E5EAF0]">
                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">0 - $18,200</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            Nil
                          </td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4">$18,201 - $45,000</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            16c for each $1 over $18,200
                          </td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">$45,001 - $135,000</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            $4,288 plus 30c for each $1 over $45,000
                          </td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4">$135,001 - $190,000</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            $31,288 plus 37c for each $1 over $135,000
                          </td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">$190,001 and over</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            $51,638 plus 45c for each $1 over $190,000
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The above rates <span className="font-bold">do not</span>{" "}
                  include the Medicare levy of 2%.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Resident Tax Rates 2023-24
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <div className="my-5 overflow-hidden rounded-xl border border-[#DCE3EB] shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[420px] border-collapse text-left text-sm sm:text-[15px]">
                      <thead>
                        <tr className="bg-[#17283D] text-white">
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            Taxable Income
                          </th>
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            Tax on this Income
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-[#E5EAF0]">
                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">0 - $18,200</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            Nil
                          </td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4">$18,201 - $45,000</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            19c for each $1 over $18,200
                          </td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">$45,001 - $120,000</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            $5,092 plus 32.5c for each $1 over $45,000
                          </td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4">$120,001 - $180,000</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            $29,467 plus 37c for each $1 over $120,000
                          </td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">$180,001 and over</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            $51,667 plus 45c for each $1 over $180,000
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The above rates <span className="font-bold">do not</span>{" "}
                  include the Medicare levy of 2%.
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

export default BlogPostTwentyFive;
