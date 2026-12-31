import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-21.jpg";

function BlogPostTwentyOne() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "Property Investors Take Note! Land Tax Changes in Victoria from 1 January 2024 | KL Accountants";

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
              1 December 2023
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              Property Investors Take Note! Land Tax Changes in Victoria from 1
              January 2024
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
                  In Victoria, land tax applies if you own investment property
                  (residential and commercial), holiday homes or vacant land.
                  Your home or farm is exempt.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  From 1 January 2024, the following apply:
                </p>

                <ol className="list-decimal space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">
                      A {`"temporary"`} land tax surcharge.
                    </span>{" "}
                    The {`"temporary"`} land tax surcharge is part of the
                    Victorian government Covid debt repayment plan and will
                    expire after 10 years. Properties exempt from land tax will
                    be exempt from this surcharge. For taxable landholdings over
                    $300,000 (for individuals), a $975 flat surcharge will apply
                    plus a 0.10% increase in the land tax rate.
                    <br />
                    <br />
                    E.g: For a $750,000 assessed property - land tax in 2023 was
                    $1,725. In 2024, land tax will rise to $3,150.
                  </li>
                  <li>
                    <span className="font-bold">
                      An increase in the absentee owner surcharge rate from 2%
                      to 4%.
                    </span>{" "}
                    Note that for land tax, an {`"absentee owner"`} refers to
                    someone who is not an Australian citizen or permanent
                    resident, or who does not ordinarily reside in Australia -
                    i.e, a foreign-resident owner of property. Their surcharge
                    has doubled in 2024.
                    <br />
                    <br />
                    E.g: For a $750,000 assessed property - land tax in 2023 was
                    $16,725. In 2024, land tax will rise to $33,150.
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

export default BlogPostTwentyOne;
