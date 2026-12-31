import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-15.jpg";

function BlogPostFifteen() {
  const location = useLocation();

  useEffect(() => {
    document.title = "End of Financial Year Tax Planning | KL Accountants";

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
              11 May 2023
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              End of Financial Year Tax Planning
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
                  As the end of the financial year approaches, now is a great
                  time to start thinking about tax saving strategies. Here are a
                  few ideas to consider:
                </p>

                <ol className="list-decimal space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">
                      Make the most of tax deductions:
                    </span>{" "}
                    If {`you're`} self-employed or own a small business, you can
                    claim deductions related to your work, such as home office
                    expenses, travel, and equipment. Make sure to keep receipts
                    and records of these expenses to claim them on your tax
                    return. Before the end of financial year, you can prepay
                    subscriptions, buy equipment for your work or home office.
                    Anything under $300 can be claimed in full. If you have a
                    fixed rate home loan on your investment property, you can
                    also prepay the interest for the following year.
                  </li>
                  <li>
                    <span className="font-bold">
                      Contribute to your superannuation:
                    </span>{" "}
                    You can ask your employer to salary sacrifice into super
                    before 30 June, or you can make a personal concessional
                    contribution directly. Ensure though that your total
                    employer and personal concessional contributions during the
                    year do not exceed $27,500. You may also be eligible for
                    government contributions, such as the government
                    co-contribution or the low income super tax offset.
                  </li>
                  <li>
                    <span className="font-bold">
                      Consider salary sacrificing:
                    </span>{" "}
                    If {`you're`} an employee, you may be able to negotiate with
                    your employer to sacrifice part of your salary in exchange
                    for additional benefits, such as superannuation
                    contributions, novated lease on a car, purchase of computer
                    equipment or a mobile phone. This can help reduce your
                    taxable income.
                  </li>
                  <li>
                    <span className="font-bold">
                      Invest in tax-effective investments:
                    </span>{" "}
                    There are several investment options, such as shares with
                    fully franked dividends, property trusts, managed funds and
                    exchange-traded funds, that may offer tax benefits. {`It's`}{" "}
                    important to seek professional advice before making any
                    investment decisions.
                  </li>
                </ol>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">
                    By considering these tax saving strategies, you can reduce
                    your tax and save money. Feel free to contact us for a tax
                    planning consultation before 30 June.
                  </span>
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

export default BlogPostFifteen;
