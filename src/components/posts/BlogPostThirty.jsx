import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-30.jpg";

function BlogPostTwo() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "Super Charging Your Retirement Balance Before Retirement or Before Turning 75 | KL Accountants";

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
              4 December 2024
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              Super Charging Your Retirement Balance Before Retirement or Before
              Turning 75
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
                  If you want to rapidly put money into your superannuation fund
                  before retiring, or before turning 75 when {`you're`} retired,
                  here are two ways:
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Downsizer Super Contribution
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Anyone aged over 55 can make a Downsizer Super Contribution
                  from the sale of their home of up to $300,000 per person. If{" "}
                  {`you're`} downsizing your home in your older years, you can
                  contribute up to $600,000 combined for a couple into super,
                  even if you have maxed out your existing caps. You must have
                  owned your home for at least 10 years, and must make the
                  contribution within 90 days of selling their home.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  If you are aged 55, you may still have 10 years until
                  retirement, so the money is locked up in super for 10 years
                  before you can access it. You may wish to save this strategy
                  for later and use some of your existing non-concessional
                  contribution limits in the meantime. For those already
                  retired, this money is available at any time.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Bring Forward Your Non-Concessional Contributions in the Year
                Before Turning 75
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  You do not need to meet the work test requirements to make a
                  non-concessional contribution into superannuation (i.e,
                  contribute from your after tax money).
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  {`Let's`} say you turn 75 in the 2025-2026 year, and {`let's`}{" "}
                  assume you {`haven't`} contributed more than the normal
                  non-concessional limits during the past 3 years. In the
                  current 2024-2025 year, you can bring forward the next 2 years
                  and contribute up to a maximum of $360,000 into superannuation
                  before 30 June 2025.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Note that you cannot trigger the bring forward rule in the
                  financial year (2025-2026) that you turn 75. Be aware,
                  however, if your total super balance has previously maxed out
                  your caps in earlier years, then you are not eligible to make
                  any more non-concessional contributions. So this strategy will
                  not be available if your caps have been used up earlier.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                After Turning 75
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Generally if you are over 75, the only contributions you can
                  make are:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>Employer contributions from your work, and</li>
                  <li>The Downsizer Contribution mentioned above.</li>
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

export default BlogPostTwo;
