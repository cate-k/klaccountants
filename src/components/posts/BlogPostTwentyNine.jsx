import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-29.jpg";

function BlogPostTwentyNine() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "Employee Share Schemes - How They Work and How They are Taxed | KL Accountants";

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
              Employee Share Schemes - How They Work and How They are Taxed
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
                  Larger employers offer employee share schemes (ESS) as an
                  incentive to attract and retain top talent. In Australia, ESS
                  generally takes the form of Employee Share Plans (ESPs) and
                  Employee Share Options (ESOPs). In the US and UK, employee
                  share plans are called Restricted Stock Units (RSUs). We will
                  discuss ESPs as this is more common for larger public
                  companies to offer small parcel of shares to their staff
                  regularly.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Employee Share Plans (ESPs)
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  In the ESP, you receive shares either completely free or you
                  might have to pay a discount for the shares. {`Let's`} say you
                  receive $10,000 shares this year at a 30% discount.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Taxed Upfront
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The discount of $3,000 is taxed upfront in this {`year's`} tax
                  return; but it means that you have to dip into your savings to
                  pay the tax. When you sell the shares in the future, the
                  capital gain may qualify for the CGT discount if held for over
                  12 months. Hence not so good for cashflow in the short term,
                  but this method can offer big savings in tax in the longer
                  term, especially if the shares grow rapidly in value.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Some start-up companies have concessions that exempt the
                  entire upfront discount from tax, provided certain
                  requirements are met.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Deferred Taxing Point
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The other method is to defer tax upfront, to a future taxing
                  point. Any growth up to the deferred taxing point is taxed as
                  income but without the 50% discount. When you sell the shares
                  at a later date, then you can utilise the 50% CGT discount.
                  This method is chosen if there is a real risk your shares may
                  be forfeited due to certain conditions (e.g, KPIs) not being
                  met; so it makes sense to defer the tax until the risk of
                  forfeiture ends or the restrictions on disposal lifts.
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Here are some terms to understand:
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The <span className="font-bold">Vesting Date</span> is the
                  date when the ESS shares or options become exercisable or
                  transferable to the employee once the conditions are met: e.g,
                  a period of employment or performance metrics.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The <span className="font-bold">Settlement Date</span> (also
                  called the taxing point) is the date when the ESS shares or
                  options are settled or transferred to employees. Typically it
                  occurs not long after the vesting date. In Australia the tax
                  liability associated with the ESS shares or options is
                  triggered on the settlement date.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Your employer may or may not offer you the choice of either
                  the Taxed Upfront or Taxed Deferred alternative. {`It's`}{" "}
                  important to get proper tax advice on this as there are
                  nuances on a case by case basis.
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

export default BlogPostTwentyNine;
