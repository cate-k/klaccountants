import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-7.jpg";

function BlogPostSeven() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "How Bad Can it Get? Managing Risk in a Bear Market | KL Accountants";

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
              7 June 2022
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              How Bad Can it Get? Managing Risk in a Bear Market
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
                  The world right now is gripped by fear and bad news. From
                  geopolitical tensions, supply chain breakdowns, escalating
                  inflation, weather disasters - every headline is a constant
                  stream of gloom. So how bad will it get? And when will things
                  get better?
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The outlook {`doesn't`} seem so bright for the foreseeable
                  future. Rather than predicting the future, however, {`we'll`}{" "}
                  look at how we can manage risk - from an investment
                  perspective and a quality of life perspective.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Central banks are raising interest rates to combat rapidly
                  rising inflation globally. But the inflation is not fuelled so
                  much by speculation as it is by supply chain destruction. Less
                  supply of energy and food, and prices will sure go up. Raising
                  interest rates will curb speculation in financial and property
                  markets, but {`won't`} increase the supply of essential
                  products and services. {`There's`} the dilemma.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  So how can we manage risk to our wealth?
                </p>

                <ol className="list-decimal space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>Firstly, deleverage your assets. Pay down debt.</li>
                  <li>
                    Next, get liquid. Sell poorly performing assets to raise
                    cash for bargain buying opportunities down the road, and for
                    cash in case of unexpected expenses.
                  </li>
                  <li>
                    Keep your highest quality assets, especially those with an
                    income stream.
                  </li>
                  <li>
                    Hedge against inflation. {`It's`} no accident that the best
                    returning investments in the past few months have been
                    energy and commodities (due to shrinking supply) and
                    utilities (defensive).
                  </li>
                  <li>
                    Factor in your line in the sand: at what level will you exit
                    your investment to take profit or prevent further loss? This
                    may be a price level, or a mental state (if you can no
                    longer sleep well at night, or anxiety drags on your quality
                    of life).
                  </li>
                  <li>
                    Stick to your plan. {`Don't`} let emotions rule you when it
                    comes to investing.
                  </li>
                </ol>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Also manage the risk to your broader quality of life:
                </p>

                <ol className="list-decimal space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    Consider a side income or side business - to help pay the
                    bills and the mortgage, especially when your usual salary is
                    not able to keep up with inflation. You can learn some
                    practical skills which may be useful in an economic
                    downturn, or it may even become your main business if your
                    job is threatened.
                  </li>
                  <li>
                    Think about the knowledge and skills you need to develop if
                    things really go south. The internet is a wealth of
                    information and there are teaching videos on YouTube on
                    almost any thing. Use the time you have now wisely.
                  </li>
                  <li>
                    Consider buying extra food to store each time you shop. Grow
                    an edible garden. Start small to be manageable. The food
                    crisis globally will not be resolved any time soon.{" "}
                    {`You'll`} be saving money plus giving your family a buffer
                    when costs escalate and supplies are less available.
                  </li>
                  <li>
                    Finally, find some like-minded people - family, friends or
                    neighbours - to support one another. People survived the
                    Great Depression by developing a hardy mindset, practical
                    skills and leaning on one another.
                  </li>
                </ol>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  {`Here's`} to your success in these times!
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

export default BlogPostSeven;
