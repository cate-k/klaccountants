import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-36.jpg";

function BlogPostThirtySix() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "ATO Tax Rates for Individuals (Tax Residents) | KL Accountants";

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
              10 June 2025
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              ATO Tax Rates for Individuals (Tax Residents)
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
            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Tax Rates 2025-2026 Year
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The 2026 financial year starts on 1 July 2025 and ends on 30
                  June 2026.
                </p>

                <p className="text-[14px] leading-[1.7] font-bold text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Tax Scale 2025-26 (per Stage 3 tax cuts as adjusted)
                </p>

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
                          <td className="px-5 py-4">0 to $18,200</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            Nil
                          </td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4">$18,201 to $45,000</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            16c for each $1 over $18,200
                          </td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">$45,000 to $135,000</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            $4,288 plus 30c for each $1 over $45,000
                          </td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4">$135,000 to $190,000</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            $31,288 plus 37% for each $1 over $135,000
                          </td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">Over $190,000</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            $51,638 plus 45% for each $1 over $190,000
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Tax Rates 2024-2025 Year (Residents)
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The 2025 financial year starts on 1 July 2024 and ends on 30
                  June 2025. The financial year for tax purposes for individuals
                  starts on 1st July and ends on 30 June of the following year.
                </p>

                <p className="text-[14px] leading-[1.7] font-bold text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Tax Scale 2024-25 (Stage 3 tax cuts as adjusted)
                </p>

                <div className="my-5 overflow-hidden rounded-xl border border-[#DCE3EB] shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[420px] border-collapse text-left text-sm sm:text-[15px]">
                      <thead>
                        <tr className="bg-[#17283D] text-white">
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            Taxable Income
                          </th>
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            MTR 2025 and Tax on Income
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-[#E5EAF0]">
                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">0 to $18,200</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            Nil
                          </td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4">$18,201 to $45,000</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            16c for each $1 over $18,200
                          </td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">$45,000 to $135,000</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            $4,288 plus 30c for each $1 over $45,000
                          </td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4">$135,000 to $190,000</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            $31,288 plus 37% for each $1 over $135,000
                          </td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">Over $190,000</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            $51,638 plus 45% for each $1 over $190,000
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default BlogPostThirtySix;
