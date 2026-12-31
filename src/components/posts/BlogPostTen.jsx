import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-10.jpg";

function BlogPostTen() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "Self-Managed Superannuation Funds (SMSFs) vs Industry Superannuation Funds | KL Accountants";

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
              10 January 2023
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              Self-Managed Superannuation Funds (SMSFs) vs Industry
              Superannuation Funds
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
                  A self-managed super fund (SMSF) is a type of superannuation
                  fund that allows you to manage your own retirement savings in
                  Australia. On the other hand, industry super funds are managed
                  by industry bodies on behalf of their members. Both options
                  have their own pros and cons, and {`it's`} important to
                  carefully consider your options before deciding which is best
                  for you.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Here are a few things to consider when comparing SMSFs and
                  industry super funds:
                </p>

                <ol className="list-decimal space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">Control:</span> SMSFs give you
                    more control over your retirement savings as you have the
                    ability to make investment decisions and choose the assets
                    in your fund. For example, the DIY investor can invest in
                    shares directly or invest in exchange traded funds (ETFs) to
                    track an index or buy funds with an active investment
                    manager. Industry super funds can also offer some scope for
                    individual stock selection, but generally have investment
                    managers who make decisions on behalf of the members. So
                    SMSFs cater to the hands-on investor who wants to be
                    directly involved in their retirement nest egg; whereas
                    industry funds cater more for the set-and-forget investor
                    who prefer to leave it to professional fund managers.
                  </li>
                  <li>
                    <span className="font-bold">Costs:</span> SMSFs tend to have
                    a flat fee structure (accounting and audit fees); industry
                    funds have a small admin fee plus a management fee for the
                    fund manager, as a percentage of assets built into the unit
                    pricing. This means that for smaller funds SMSFs can have
                    higher costs but for larger super funds, the flat fee of
                    SMSFs can work out to be cheaper than a percentage of fund
                    assets.
                  </li>
                  <li>
                    <span className="font-bold">Complexity:</span> Setting up
                    and managing an SMSF can be complex and time-consuming.{" "}
                    {`You'll`} need to ensure you comply with all the relevant
                    laws and regulations, and you may need to seek professional
                    advice. Industry super funds are generally less complex as
                    all the compliance work is managed by the fund
                    administrators.
                  </li>
                  <li>
                    <span className="font-bold">
                      Flexibility and Investment Options:
                    </span>{" "}
                    SMSFs have a wider range of investment options, as you have
                    the ability to choose the assets in your fund. Industry
                    super funds generally have a limited range of investment
                    options. If you are interested to own a residential or
                    commercial property directly in your super fund, then the
                    SMSF is the only structure that legally allows you to do so.
                    The same is also true for more {`'alternative'`} assets like
                    gold bullion, art work, collectables, Bitcoin and crypto
                    assets. These can only be held directly in a SMSF.
                  </li>
                </ol>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Ultimately, the decision of whether to choose an SMSF or
                  industry super fund will depend on your individual
                  circumstances and financial goals. {`It's`} important to
                  carefully consider your options and seek professional advice
                  before making a decision.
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

export default BlogPostTen;
