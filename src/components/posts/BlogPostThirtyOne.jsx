import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-31.jpg";

function BlogPostThirtyOne() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "How Much Would $1,000 Invested 10 Years Ago be Worth Today in Bitcoin, Gold, Stocks and Property? | KL Accountants";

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
              How Much Would $1,000 Invested 10 Years Ago be Worth Today in
              Bitcoin, Gold, Stocks and Property?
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
                  If you had invested $1,000 ten years ago in growth assets, the
                  tables below show you how much that USD $1,000 or AUD $1,000
                  would be worth today (in the last column).
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The tables below do not take into account dividend
                  reinvestments, stock splits, and other corporate actions, nor
                  the use of borrowings to magnify gains. This is just a buy and
                  hold strategy and involves no trading.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  The standout winners are Bitcoin and Nvidia stock, if you had
                  the foresight to invest in any of them during the past 10
                  years. (Note this is not financial advice to buy any of these
                  assets, and past returns is no indication of future
                  performance).
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <div className="space-y-5 sm:space-y-6">
                <div className="my-5 overflow-hidden rounded-xl border border-[#DCE3EB] shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[420px] border-collapse text-left text-sm sm:text-[15px]">
                      <thead>
                        <tr className="bg-[#17283D] text-white">
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            In USD Dollars
                          </th>
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            Price on 30 Nov 2014 in USD (10 years ago)
                          </th>
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            Price on 30 Nov 2024 in USD
                          </th>
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            Percentage Increase %
                          </th>
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            30/11/2024 Value of USD $1,000 invested 10 years ago
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-[#E5EAF0]">
                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">Bitcoin</td>
                          <td className="px-5 py-4">320.00</td>
                          <td className="px-5 py-4">96,833.00</td>
                          <td className="px-5 py-4">30,160.31</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            302,603.13
                          </td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4">Gold</td>
                          <td className="px-5 py-4">1,184.50</td>
                          <td className="px-5 py-4">2,650.25</td>
                          <td className="px-5 py-4">123.74</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            2,237.44
                          </td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">S&P 500 (US Stocks)</td>
                          <td className="px-5 py-4">2,084.96</td>
                          <td className="px-5 py-4">6032.39</td>
                          <td className="px-5 py-4">189.33</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            2,893.29
                          </td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4">Nasdaq (US Tech Stocks)</td>
                          <td className="px-5 py-4">4,156.56</td>
                          <td className="px-5 py-4">20,930.37</td>
                          <td className="px-5 py-4">403.55</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            5,035.50
                          </td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4"></td>
                          <td className="px-5 py-4"></td>
                          <td className="px-5 py-4"></td>
                          <td className="px-5 py-4"></td>
                          <td className="px-5 py-4"></td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            Top 7 US stocks by market capitalisation:
                          </td>
                          <td className="px-5 py-4"></td>
                          <td className="px-5 py-4"></td>
                          <td className="px-5 py-4"></td>
                          <td className="px-5 py-4"></td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">Apple</td>
                          <td className="px-5 py-4">26.48</td>
                          <td className="px-5 py-4">237.33</td>
                          <td className="px-5 py-4">796.26</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            8,962.61
                          </td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4">Nvidia</td>
                          <td className="px-5 py-4">0.52</td>
                          <td className="px-5 py-4">138.25</td>
                          <td className="px-5 py-4">26,486.54</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            265,865.38
                          </td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">Microsoft</td>
                          <td className="px-5 py-4">47.81</td>
                          <td className="px-5 py-4">432.46</td>
                          <td className="px-5 py-4">804.54</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            9,045.39
                          </td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4">Amazon</td>
                          <td className="px-5 py-4">16.93</td>
                          <td className="px-5 py-4">207.89</td>
                          <td className="px-5 py-4">1,127.94</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            12,279.39
                          </td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">Alphabet (Google)</td>
                          <td className="px-5 py-4">27.02</td>
                          <td className="px-5 py-4">170.49</td>
                          <td className="px-5 py-4">530.98</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            6,309.77
                          </td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4">Meta (Facebook)</td>
                          <td className="px-5 py-4">77.70</td>
                          <td className="px-5 py-4">574.32</td>
                          <td className="px-5 py-4">639.15</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            7,391.51
                          </td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">Tesla</td>
                          <td className="px-5 py-4">16.30</td>
                          <td className="px-5 py-4">345.16</td>
                          <td className="px-5 py-4">2,017.55</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            21,175.46
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <div className="space-y-5 sm:space-y-6">
                <div className="my-5 overflow-hidden rounded-xl border border-[#DCE3EB] shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[420px] border-collapse text-left text-sm sm:text-[15px]">
                      <thead>
                        <tr className="bg-[#17283D] text-white">
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            In Australian Dollars
                          </th>
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            Price on 30 Nov 2014 in AUD (10 years ago)
                          </th>
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            Price on 30 Nov 2024 in AUD
                          </th>
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            Percentage Increase %
                          </th>
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            30/11/2024 Value of AUD $1,000 invested 10 years ago
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-[#E5EAF0]">
                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">Bitcoin</td>
                          <td className="px-5 py-4">375.92</td>
                          <td className="px-5 py-4">148,395.20</td>
                          <td className="px-5 py-4">39,375.21</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            394,752.07
                          </td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4">Gold</td>
                          <td className="px-5 py-4">1,385.00</td>
                          <td className="px-5 py-4">4,090.20</td>
                          <td className="px-5 py-4">195.32</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            2,953.21
                          </td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">
                            Aust All Ordinaries Share Index
                          </td>
                          <td className="px-5 py-4">5,286.50</td>
                          <td className="px-5 py-4">8,699.10</td>
                          <td className="px-5 py-4">64.55</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            1,645.53
                          </td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4"></td>
                          <td className="px-5 py-4"></td>
                          <td className="px-5 py-4"></td>
                          <td className="px-5 py-4"></td>
                          <td className="px-5 py-4"></td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            Top 4 Australian shares by market capitalisation:
                          </td>
                          <td className="px-5 py-4"></td>
                          <td className="px-5 py-4"></td>
                          <td className="px-5 py-4"></td>
                          <td className="px-5 py-4"></td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4">
                            Commonwealth Bank of Aust
                          </td>
                          <td className="px-5 py-4">79.92</td>
                          <td className="px-5 py-4">158.58</td>
                          <td className="px-5 py-4">98.42</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            1,984.23
                          </td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">BHP Group</td>
                          <td className="px-5 py-4">24.71</td>
                          <td className="px-5 py-4">40.57</td>
                          <td className="px-5 py-4">64.18</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            1,641.85
                          </td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4">CSL</td>
                          <td className="px-5 py-4">79.68</td>
                          <td className="px-5 py-4">282.22</td>
                          <td className="px-5 py-4">254.19</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            3,541.92
                          </td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">National Aust Bank</td>
                          <td className="px-5 py-4">30.91</td>
                          <td className="px-5 py-4">39.10</td>
                          <td className="px-5 py-4">26.50</td>
                          <td className="px-5 py-4 font-semibold text-[#17283D]">
                            1,264.96
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <div className="space-y-5 sm:space-y-6">
                <div className="my-5 overflow-hidden rounded-xl border border-[#DCE3EB] shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[420px] border-collapse text-left text-sm sm:text-[15px]">
                      <thead>
                        <tr className="bg-[#17283D] text-white">
                          <th className="px-5 py-4 font-semibold tracking-wide"></th>
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            Price in March 2014 in AUD
                          </th>
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            Price in June 2024 in AUD
                          </th>
                          <th className="px-5 py-4 font-semibold tracking-wide">
                            Percentage Increase %
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-[#E5EAF0]">
                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">
                            Melbourne house price growth
                          </td>
                          <td className="px-5 py-4">634,921.00</td>
                          <td className="px-5 py-4">1,261,070.00</td>
                          <td className="px-5 py-4">98.62</td>
                        </tr>

                        <tr className="bg-[#F5F7FA] transition-colors hover:bg-[#EDF2F7]">
                          <td className="px-5 py-4">
                            Average Sydney property price
                          </td>
                          <td className="px-5 py-4">962,965.00</td>
                          <td className="px-5 py-4">1,924,710.00</td>
                          <td className="px-5 py-4">99.87</td>
                        </tr>

                        <tr className="bg-white transition-colors hover:bg-[#F5F8FB]">
                          <td className="px-5 py-4">
                            Source:{" "}
                            <a
                              href="https://propertyupdate.com.au/house-prices-in-australia-over-the-last-10-years/"
                              target="_blank"
                              rel="noreferrer"
                              className="text-[#054383] underline underline-offset-4 hover:text-[#033466] hover:no-underline"
                            >
                              https://propertyupdate.com.au/house-prices-in-australia-over-the-last-10-years/
                            </a>
                          </td>
                          <td className="px-5 py-4"></td>
                          <td className="px-5 py-4"></td>
                          <td className="px-5 py-4"></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default BlogPostThirtyOne;
