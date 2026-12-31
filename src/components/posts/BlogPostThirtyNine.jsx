import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-39.jpg";

function BlogPostThirtyNine() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "What Kind of Repairs and Maintenance Can Be Expensed Immediately or Need to Be Depreciated for Investment Properties? | KL Accountants";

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
              2 March 2026
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              What Kind of Repairs and Maintenance Can Be Expensed Immediately
              or Need to Be Depreciated for Investment Properties?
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
                  If you own an investment property rented out to tenants, you
                  can claim an immediate expense for:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    Items costing less than $300 (but not part of a set of
                    identical items that cost more than $300).
                  </li>
                  <li>
                    Expenses for repairs and maintenance, where the deduction
                    relates to wear and tear or other damage. It may involve
                    replacing a worn out or broken part, such as replacing worn
                    roof tiles or fixing a damaged air conditioner. But if you
                    replace the entire item, such as replacing the air
                    conditioner, then this will need to be depreciated as it is
                    of a capital nature.
                  </li>
                </ul>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Doing initial repairs after you purchased the property but
                  before it was made available for rent is also considered a
                  capital expense, as are improvements and renovations. These
                  will need to be depreciated.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  You can claim a deduction for the decline in value of new
                  depreciating assets that you installed yourself. The
                  following, however, {`can't`} be claimed: for example, a
                  second hand television set that you bought - because it is not
                  a new asset; a washing machine installed by the previous owner
                  - if you bought the property after 9 May 2017, you {`can't`}{" "}
                  claim deductions for existing depreciating assets from the
                  previous owner.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  If you acquired a newly built residential property from a
                  developer, you can claim a deduction for depreciation if no
                  one was previously entitled to a deduction for the asset, and
                  if no one resided before you bought it and you purchased the
                  property within 6 months of it being built.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Feel free to contact us if you have any questions on your
                  investment property.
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

export default BlogPostThirtyNine;
