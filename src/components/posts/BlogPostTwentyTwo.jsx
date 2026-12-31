import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-22.jpg";

function BlogPostTwentyTwo() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "Setting Up a Foreign Company in a Low Tax Country to Run Your Business | KL Accountants";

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
              Setting Up a Foreign Company in a Low Tax Country to Run Your
              Business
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
                  It is common for people who work in the knowledge economy
                  (i.e, having an online-based business or contracting with such
                  businesses) to consider relocating to a low tax jurisdiction -
                  for example, Portugal, the United Arab Emirates, or Singapore.
                  Alternatively they may consider setting up company operations
                  offshore, while still remaining in Australia for most of the
                  year.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  {`Let's`} say you are currently an Australian tax resident and
                  run an online business where most of your customers are
                  overseas. You have a team or use contractors who are also
                  based offshore to help in your business. You, however, make
                  the important strategic decisions though many of the day to
                  day operational decisions are delegated to your team.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  You are considering setting up a company in a low income tax
                  country (including one with no capital gains tax). Is your
                  company then exempt from Australian income tax?
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Under Australian tax law, the main issue is whether central
                  management and control of the foreign-incorporated company
                  lies in Australia or not (not where the sales are made or
                  where the customers or team reside).
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Assuming your usual abode is in Australia and you spend most
                  of the year (over 183 days) in Australia, then it is quite
                  clear that you personally are an Australian tax resident. If
                  the strategic, high-level decision making rests with you then
                  according to the management and control test, the company will
                  be considered an Australian tax resident for Australian
                  company tax (at 25% on business income).
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  On the other hand, if you lived for most of the year abroad,
                  that being your usual abode, then both you and the company can
                  be considered foreign non-residents for tax purposes and not
                  subject to Australian tax. Of course, this is a generalised
                  example as there are many nuances since each case is
                  different. You should get professional advice on your
                  particular circumstances.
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

export default BlogPostTwentyTwo;
