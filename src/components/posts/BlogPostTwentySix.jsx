import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-26.jpg";

function BlogPostTwentySix() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "Buying an Electric Vehicle for Your Business, with FBT Exemption | KL Accountants";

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
              Buying an Electric Vehicle for Your Business, with FBT Exemption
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
                  Normally if you buy a vehicle under your company name,
                  primarily for your private use, then fringe benefits tax (FBT)
                  will apply. The government has provided an exemption on FBT
                  for electric vehicles (EVs) and their running costs. This is
                  an ongoing scheme for now, with a government review expected
                  in mid 2027.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  To be eligible, the car must be:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>a zero or low emissions vehicle.</li>
                  <li>
                    the first time the car is both held and is used on or after
                    1 July 2022.
                  </li>
                  <li>
                    luxury car tax has not been paid before on the car.
                    Currently the luxury car tax limit for EVs is $91,387 (inc.
                    GST) for 2024-2025.
                  </li>
                </ul>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The following associated costs of running the car are also
                  exempt from FBT:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>registration</li>
                  <li>insurance</li>
                  <li>repairs and maintenance</li>
                  <li>fuel, including the electricity to charge EVs.</li>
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

export default BlogPostTwentySix;
