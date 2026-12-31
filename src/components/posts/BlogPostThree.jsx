import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-3.jpg";

function BlogPostThree() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Financial Resolutions for the New Year | KL Accountants";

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
              Financial Resolutions for the New Year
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
                  Whether you have just started building wealth or have been at
                  it for a long time, here are some resolutions that can improve
                  your financial health by the end of the year, and also for the
                  long term.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  For resolutions to be more than just an unfulfilled wishlist,
                  you need to:
                </p>

                <ol className="list-decimal space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">Prioritise</span> the most
                    important resolutions and know the goal you want to achieve.
                  </li>
                  <li>
                    <span className="font-bold">Plan</span> to take small action
                    steps - a series of digestible, realistic small steps each
                    day, week and month.
                  </li>
                  <li>
                    <span className="font-bold">Periodically</span> review how
                    well {`you're`} progressing and where are the areas you need
                    to address. Also get some professional help where
                    appropriate.
                  </li>
                </ol>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Here are some financial resolutions to consider:
                </p>

                <ol className="list-decimal space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    Invest a regular amount each month and increase it a little
                    if you can. This includes saving for your retirement.
                  </li>
                  <li>Pay off your credit card debt.</li>
                  <li>Make extra payments to your mortgage.</li>
                  <li>Have a budget that works for you and stick to it.</li>
                  <li>Save some money for your emergency fund.</li>
                  <li>Spend less money especially on impulse purchases.</li>
                  <li>
                    Find ways to save more money - e.g, on your insurances,
                    subscriptions, bring lunch to work, eat out less, etc.
                  </li>
                  <li>
                    For big-ticket items, make a list to rank them in priority
                    to purchase and the time frame.
                  </li>
                  <li>
                    Get your tax return done early, to get your refund quicker,
                    or to budget if you have tax to pay.
                  </li>
                  <li>
                    Find a side hustle if your regular job or business is not
                    earning enough. You can also learn a new skill as this can
                    increase your marketability in the workplace.
                  </li>
                  <li>Update your will.</li>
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

export default BlogPostThree;
