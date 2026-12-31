import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-18.jpg";

function BlogPostEighteen() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "Why Do 60% of Small Businesses Fail in Their First Three Years? And What You Can Do to Succeed | KL Accountants";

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
              28 June 2023
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              Why Do 60% of Small Businesses Fail in Their First Three Years?
              And What You Can Do to Succeed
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
                  An oft quoted statistic is that 60% of small businesses in
                  Australia fail within their first three years. What are the
                  reasons for this and what steps can you take to overcome this?
                </p>

                <ol className="list-decimal space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">
                      A lack of market demand for your product or service.
                    </span>{" "}
                    You need to ask yourself, what problem am I solving? Niche
                    down further to develop your Ideal Customer Profile - what
                    kind of person are you selling to, where do they hang out,
                    what are their pain points and interests? Why would they be
                    interested in buying your product or service?
                  </li>
                  <li>
                    <span className="font-bold">
                      Lack of capital or poor financial management.
                    </span>{" "}
                    Rather than jumping in with both feet to something totally
                    new, work on it as a side hustle while still keeping your
                    day job. Then when business builds up, you can slowly scale
                    down hours in the other job. Plan out your cashflow and have
                    enough savings to pay your bills for the first six months.
                    That will keep you from panic attacks!
                  </li>
                  <li>
                    <span className="font-bold">Poor product-market fit.</span>{" "}
                    A startup business needs to address a specific problem in
                    your chosen market. Otherwise you will have high customer
                    churn, low adoption and dissatisfaction. Research
                    continuously, do A/B testing, start with a prototype or
                    samples before investing more time and money in case your
                    audience is not interested. Talk about your idea in social
                    media, write articles or post videos to attract interest and
                    get feedback.
                  </li>
                  <li>
                    <span className="font-bold">Poor marketing and sales.</span>{" "}
                    Needless to say, even with a great product, without good
                    marketing, your will fail to acquire and retain customers.
                    Think about your value proposition and plan out your
                    marketing strategy - but focus on one or two channels
                    (including social media) to start with, instead of the
                    scattergun approach.
                  </li>
                  <li>
                    <span className="font-bold">
                      Some positive things you can do:
                    </span>{" "}
                    network with industry experts, mentors and referral sources.
                    Join networking events, communities and be actively posting
                    and making connections with people on social media.
                  </li>
                </ol>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Welcome to starting a business. {`It's`} hard work, exciting
                  and challenging at the same time. We wish you every success
                  and may you enjoy the journey!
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

export default BlogPostEighteen;
