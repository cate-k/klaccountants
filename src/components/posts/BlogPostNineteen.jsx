import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-19.jpg";

function BlogPostNineteen() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "When Should You Change Your Business from a Sole Trader to a Company Structure? | KL Accountants";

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
              When Should You Change Your Business from a Sole Trader to a
              Company Structure?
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
                  As your business grows, naturally {`you'll`} want to scale up
                  to the next level in terms of sales, staffing and
                  profitability. You may also want to consider restructuring to
                  a company for the following reasons:
                </p>

                <ol className="list-decimal space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">
                      Limited Liability Protection.
                    </span>{" "}
                    As a sole trader you bear unlimited liability for your{" "}
                    {`business'`} debts. You can also be personally sued if
                    something goes wrong. If {`you're`} operating in a litigious
                    industry or {`you're`} scaling up and have to take more
                    risk, having a company separates your personal assets from
                    your {`company's`} liabilities. The corporate veil provides
                    protection against being personally liable (unless you sign
                    a personal guarantee).{" "}
                  </li>
                  <li>
                    <span className="font-bold">
                      Scaling the Business is much easier.
                    </span>{" "}
                    A company structure allows other investors to finance
                    business growth through equity, plus the company can borrow
                    from the bank in its own name as it is a separate legal
                    entity from you.{" "}
                  </li>
                  <li>
                    <span className="font-bold">Enhanced Credibility.</span>{" "}
                    Larger customers such as corporate and government entities
                    prefer dealing with a registered company due to perceived
                    professionalism. Also regulatory requirements may favour a
                    company structure.
                  </li>
                  <li>
                    <span className="font-bold">Tax Planning Benefits.</span> A
                    company has more favourable tax treatment than an
                    individual: including a lower rate of income tax (currently
                    25%), and access to ATO and government concessions.
                  </li>
                  <li>
                    <span className="font-bold">
                      Succession Planning and Exit Strategy.
                    </span>{" "}
                    The company can carry on business and live on long after the
                    founders have left. You can sell your share in the business
                    (or buy out your {`partner's`} share), access small business
                    capital gains tax concessions, develop a viable succession
                    plan and insure the lives of key persons in the company.
                  </li>
                </ol>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Transitioning from a sole trader to a company structure
                  involves legal, tax, financial and administrative
                  considerations. You should consult with your accountant and
                  adviser to help you make the best decision.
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

export default BlogPostNineteen;
