import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "./sub-components/Navbar";
import Footer from "./sub-components/Footer";

import img_post_1 from "../assets/images/posts/post-1.jpg";
import img_post_2 from "../assets/images/posts/post-2.jpg";
import img_post_3 from "../assets/images/posts/post-3.jpg";
import img_post_4 from "../assets/images/posts/post-4.jpg";
import img_post_5 from "../assets/images/posts/post-5.jpg";
import img_post_6 from "../assets/images/posts/post-6.jpg";
import img_post_7 from "../assets/images/posts/post-7.jpg";
import img_post_8 from "../assets/images/posts/post-8.jpg";
import img_post_9 from "../assets/images/posts/post-9.jpg";
import img_post_10 from "../assets/images/posts/post-10.jpg";
import img_post_11 from "../assets/images/posts/post-11.jpg";
import img_post_12 from "../assets/images/posts/post-12.jpg";
import img_post_13 from "../assets/images/posts/post-13.jpg";
import img_post_14 from "../assets/images/posts/post-14.jpg";
import img_post_15 from "../assets/images/posts/post-15.jpg";
import img_post_16 from "../assets/images/posts/post-16.jpg";
import img_post_17 from "../assets/images/posts/post-17.jpg";
import img_post_18 from "../assets/images/posts/post-18.jpg";
import img_post_19 from "../assets/images/posts/post-19.jpg";
import img_post_20 from "../assets/images/posts/post-20.jpg";
import img_post_21 from "../assets/images/posts/post-21.jpg";
import img_post_22 from "../assets/images/posts/post-22.jpg";
import img_post_23 from "../assets/images/posts/post-23.jpg";
import img_post_24 from "../assets/images/posts/post-24.jpg";
import img_post_25 from "../assets/images/posts/post-25.jpg";
import img_post_26 from "../assets/images/posts/post-26.jpg";
import img_post_27 from "../assets/images/posts/post-27.jpg";
import img_post_28 from "../assets/images/posts/post-28.jpg";
import img_post_29 from "../assets/images/posts/post-29.jpg";
import img_post_30 from "../assets/images/posts/post-30.jpg";
import img_post_31 from "../assets/images/posts/post-31.jpg";
import img_post_32 from "../assets/images/posts/post-32.jpg";
import img_post_33 from "../assets/images/posts/post-33.jpg";
import img_post_34 from "../assets/images/posts/post-34.jpg";
import img_post_35 from "../assets/images/posts/post-35.jpg";
import img_post_36 from "../assets/images/posts/post-36.jpg";
import img_post_37 from "../assets/images/posts/post-37.jpg";
import img_post_38 from "../assets/images/posts/post-38.jpg";
import img_post_39 from "../assets/images/posts/post-39.jpg";
import img_post_40 from "../assets/images/posts/post-40.jpg";
import img_post_41 from "../assets/images/posts/post-41.jpg";
import img_post_42 from "../assets/images/posts/post-42.jpg";

const blogPosts = [
  {
    id: 1,
    title: "A Reminder on Superannuation Contributions Cap for 2021-2022",
    description:
      "Please remember the following: - You can make concessional contributions up to $27,500 before 30 June 2022 (for your combined employer and personal contributions).",
    date: "10 January 2022",
    image: img_post_1,
    slug: "a-reminder-on-superannuation-contributions-cap-for-2021-2022",
  },
  {
    id: 2,
    title: "Single Touch Payroll (STP) Phase 2 for Businesses with Employees",
    description:
      "The government's roadmap for mandatory STP reporting Phase 2 started on 1 January 2022.",
    date: "10 January 2022",
    image: img_post_2,
    slug: "single-touch-payroll-stp-phase-2-for-businesses-with-employees",
  },
  {
    id: 3,
    title: "Financial Resolutions for the New Year",
    description:
      "Whether you have just started building wealth or have been at it for a long time, here are some resolutions that can improve your financial health by the end of the year, and also for the long term.",
    date: "10 January 2022",
    image: img_post_3,
    slug: "financial-resolutions-for-the-new-year",
  },
  {
    id: 4,
    title: "Company Directors Need to Apply for a New Director ID",
    description:
      "The ATO has established the Australian Business Registry Services (ABRS) to streamline how you register, view, and maintain your business information with the government.",
    date: "10 January 2022",
    image: img_post_4,
    slug: "company-directors-need-to-apply-for-a-new-director-id",
  },
  {
    id: 5,
    title: "End of Financial Year 2022 Reminders",
    description:
      "Here's a quick checklist of reminders for you to consider doing (as applicable) before the end of the Australian tax year, 30 June 2022.",
    date: "7 June 2022",
    image: img_post_5,
    slug: "end-of-financial-year-2022-reminders",
  },
  {
    id: 6,
    title: "Some Considerations from 1 July 2022",
    description:
      "If you are an employer with 19 or less employees, their STP (Single Touch Payroll) finalisation is due by 14 July 2022.",
    date: "7 June 2022",
    image: img_post_6,
    slug: "some-considerations-from-1-july-2022",
  },
  {
    id: 7,
    title: "How Bad Can it Get? Managing Risk in a Bear Market",
    description:
      "The world right now is gripped by fear and bad news. From geopolitical tensions, supply chain breakdowns, escalating inflation, weather disasters - every headline is a constant stream of gloom. So how bad will it get? And when will things get better?",
    date: "7 June 2022",
    image: img_post_7,
    slug: "how-bad-can-it-get-managing-risk-in-a-bear-market",
  },
  {
    id: 8,
    title: "Downsizer Superannuation Contributions Changes from 1 January 2023",
    description:
      "From 1 January 2023, people aged 55 years and over are eligible to make downsizer contributions into super from the sale of their home, up to $300,000 per person (i.e, $600,000 per couple).",
    date: "10 January 2023",
    image: img_post_8,
    slug: "downsizer-superannuation-contributions-changes",
  },
  {
    id: 9,
    title: "Most Common Tax Deductions for Wage Employees",
    description:
      "Employees who are paid wages or salary are the biggest number of tax payers in Australia.",
    date: "10 January 2023",
    image: img_post_9,
    slug: "most-common-tax-deductions-for-wage-employees",
  },
  {
    id: 10,
    title:
      "Self-Managed Superannuation Funds (SMSFs) vs Industry Superannuation Funds",
    description:
      "A self-managed super fund (SMSF) is a type of superannuation fund that allows you to manage your own retirement savings in Australia.",
    date: "10 January 2023",
    image: img_post_10,
    slug: "self-managed-superannuation-funds-vs-industry-superannuation-funds",
  },
  {
    id: 11,
    title:
      "Reviewing your Life and Income Protection Insurance Needs for the New Year",
    description:
      "Life insurance is a type of insurance that provides financial protection to the policyholder's beneficiaries in the event of the policyholder's death.",
    date: "10 January 2023",
    image: img_post_11,
    slug: "reviewing-your-life-and-income-protection-insurance-needs",
  },
  {
    id: 12,
    title:
      "Revised Fixed Rate Method for Calculating Work From Home Deductions for 2022-2023",
    description:
      "For the 2022-2023 tax year, the Australian Taxation Office (ATO) has announced changes to using the fixed rate method to claim working from home expenses.",
    date: "24 February 2023",
    image: img_post_12,
    slug: "revised-fixed-rate-method-for-calculating-work-from-home-deductions",
  },
  {
    id: 13,
    title:
      "Small Business Owners: Get your Instant Asset Write-Off Before the 30 June 2023 Deadline!",
    description:
      "For small businesses, the instant asset write-off (temporary full expensing) rules end this June 2023.",
    date: "10 March 2023",
    image: img_post_13,
    slug: "small-business-owners-get-instant-asset-write-off-before-30-june-2023",
  },
  {
    id: 14,
    title:
      "The Proposed Government Changes to Superannuation for Balances over $3 Million",
    description:
      "Superannuation is the big pot of gold that governments salivate over. As the years go by the rules keep changing in favour of the government. Unfortunately we just have to deal with it and plan as best as we can. That being said, superannuation is still a good concessionally tax vehicle to save for retirement, compared to other alternatives. As rules change so do the strategies to mitigate these.",
    date: "10 March 2023",
    image: img_post_14,
    slug: "proposed-government-changes-to-superannuation-for-balances-over-3-million",
  },
  {
    id: 15,
    title: "End of Financial Year Tax Planning",
    description:
      "As the end of the financial year approaches, now is a great time to start thinking about tax saving strategies. Here are a few ideas to consider.",
    date: "11 May 2023",
    image: img_post_15,
    slug: "end-of-financial-year-tax-planning",
  },
  {
    id: 16,
    title: "Some Key Takeaways from the Federal Budget of 9 May 2023",
    description:
      "The 2023 Federal Budget is a tame, prudent budget, addressing immediate challenges but with no long term vision on tax reform to make Australia more productive.",
    date: "11 May 2023",
    image: img_post_16,
    slug: "some-key-takeaways-from-the-federal-budget-of-9-may-2023",
  },
  {
    id: 17,
    title: "10 Reasons Owning Your Home Beats Super in Retirement",
    description:
      "Download issue here: 10 Reasons Owning Your Home Beats Super in Retirement",
    date: "11 May 2023",
    image: img_post_17,
    slug: "10-reasons-owning-your-home-beats-super",
  },
  {
    id: 18,
    title:
      "Why Do 60% of Small Businesses Fail in Their First Three Years? And What You Can Do to Succeed",
    description:
      "An oft quoted statistic is that 60% of small businesses in Australia fail within their first three years. What are the reasons for this and what steps can you take to overcome this?",
    date: "28 June 2023",
    image: img_post_18,
    slug: "why-do-60-of-small-businesses-fail-in-their-first-three-years",
  },
  {
    id: 19,
    title:
      "When Should You Change Your Business from a Sole Trader to a Company Structure?",
    description:
      "As your business grows, naturally you'll want to scale up to the next level in terms of sales, staffing and profitability. You may also want to consider restructuring to a company for the following reasons.",
    date: "28 June 2023",
    image: img_post_19,
    slug: "when-should-you-change-your-business-from-a-sole-trader-to-a-company-structure",
  },
  {
    id: 20,
    title: "How to Spot Scammers Impersonating the Australian Tax Office",
    description:
      "Nowadays, especially at the end of financial year, many scammers try to impersonate the ATO. Here's some tips to spot them and protect yourself from being scammed.",
    date: "28 June 2023",
    image: img_post_20,
    slug: "how-to-spot-scammers-impersonating-the-australian-tax-office",
  },
  {
    id: 21,
    title:
      "Property Investors Take Note! Land Tax Changes in Victoria from 1 January 2024",
    description:
      "In Victoria, land tax applies if you own investment property (residential and commercial), holiday homes or vacant land. Your home or farm is exempt.",
    date: "1 December 2023",
    image: img_post_21,
    slug: "property-investors-take-note",
  },
  {
    id: 22,
    title:
      "Setting Up a Foreign Company in a Low Tax Country to Run Your Business",
    description:
      "It is common for people who work in the knowledge economy (i.e, having an online-based business or contracting with such businesses) to consider relocating to a low tax jurisdiction - for example, Portugal, the United Arab Emirates, or Singapore. Alternatively they may consider setting up company operations offshore, while still remaining in Australia for most of the year.",
    date: "1 December 2023",
    image: img_post_22,
    slug: "setting-up-a-foreign-company-in-a-low-tax-country",
  },
  {
    id: 23,
    title: "Proposed Tax on Super Balances Over $3M",
    description:
      "The government is forging ahead with its plan to tax individuals who have a superannuation member balance of over $3 million. The draft legislation is in the public consultation phase for now. If implemented, these changes will reduce the effectiveness of superannuation for members with high balances, and introduce a profound departure from the present tax system, in the form of taxing unrealised capital gains.",
    date: "1 December 2023",
    image: img_post_23,
    slug: "proposed-tax-on-super-balances-over-3m",
  },
  {
    id: 24,
    title: "Small Business $20k Instant Asset Write-Off Until 30 June 2024",
    description:
      "The government is encouraging small businesses to invest in more capital assets to grow. If your small business has an annual turnover of under $10 million, your business is eligible for the $20,000 instant asset write-off for this financial year.",
    date: "1 December 2023",
    image: img_post_24,
    slug: "small-business-20k-instant-asset-write-off-until-30-june-2024",
  },
  {
    id: 25,
    title: "ATO Tax Rate Changes from 1 July 2024",
    description:
      "ATO tax rates are changing from 1 July 2024. You can compare the changes from 2024-25 to the current tax rates in 2023-24 in the following tables.",
    date: "10 June 2024",
    image: img_post_25,
    slug: "ato-tax-rate-changes-from-1-july-2024",
  },
  {
    id: 26,
    title: "Buying an Electric Vehicle for Your Business, with FBT Exemption",
    description:
      "Normally if you buy a vehicle under your company name, primarily for your private use, then fringe benefits tax (FBT) will apply. The government has provided an exemption on FBT for electric vehicles (EVs) and their running costs. This is an ongoing scheme for now, with a government review expected in mid 2027.",
    date: "10 June 2024",
    image: img_post_26,
    slug: "buying-an-electric-vehicle-for-your-business-with-fbt-exemption",
  },
  {
    id: 27,
    title: "Tax Planning Before 30 June 2024",
    description:
      "To lower your tax bill for this financial year, you may consider some of these tax planning strategies and implement them before 30 June 2024.",
    date: "10 June 2024",
    image: img_post_27,
    slug: "tax-planning-before-30-june-2024",
  },
  {
    id: 28,
    title: "Tax Reminders for June and July",
    description: "Here are some reminders to do in June or July each year.",
    date: "10 June 2024",
    image: img_post_28,
    slug: "tax-reminders-for-june-and-july",
  },
  {
    id: 29,
    title: "Employee Share Schemes - How They Work and How They are Taxed",
    description:
      "Larger employers offer employee share schemes (ESS) as an incentive to attract and retain top talent. In Australia, ESS generally takes the form of Employee Share Plans (ESPs) and Employee Share Options (ESOPs).",
    date: "4 December 2024",
    image: img_post_29,
    slug: "employee-share-schemes",
  },
  {
    id: 30,
    title:
      "Super Charging Your Retirement Balance Before Retirement or Before Turning 75",
    description:
      "If you want to rapidly put money into your superannuation fund before retiring, or before turning 75 when you're retired, here are two ways.",
    date: "4 December 2024",
    image: img_post_30,
    slug: "super-charging-your-retirement-balance-before-retirement",
  },
  {
    id: 31,
    title:
      "How Much Would $1,000 Invested 10 Years Ago be Worth Today in Bitcoin, Gold, Stocks and Property?",
    description:
      "If you had invested $1,000 ten years ago in growth assets, the tables below show you how much that USD $1,000 or AUD $1,000 would be worth today.",
    date: "4 December 2024",
    image: img_post_31,
    slug: "how-much-would-1000-invested-10-years-ago-be-worth-today",
  },
  {
    id: 32,
    title:
      "Why All the Fuss? The Controversial Unrealised Capital Gains Tax on Superannuation Balances over $3 Million",
    description:
      "This is the proposed Division 296 tax, commencing on 1 July 2025, on individuals with a Total Superannuation Balance (TSB) over $3 million. It is expected the legislation will be re-introduced when Parliament resumes in July 2025.",
    date: "10 June 2025",
    image: img_post_32,
    slug: "unrelased-cgt-on-super-balance-over-3m",
  },
  {
    id: 33,
    title: "Tax Planning to Reduce Your Tax Before 30 June 2025",
    description:
      "To lower your tax bill for this financial year, you may consider some of these tax planning strategies and implement them before 30 June 2025.",
    date: "10 June 2025",
    image: img_post_33,
    slug: "tax-planning-to-reduce-your-tax-before-june-2025",
  },
  {
    id: 34,
    title: "Tax Changes from 1 July 2025",
    description:
      "For individuals, from 1 July 2025, you can no longer claim an income tax deduction for ATO interest charges on unpaid tax liabilities incurred from the 2025-2026 year onwards.",
    date: "10 June 2025",
    image: img_post_34,
    slug: "tax-changes-from-1-july-2025",
  },
  {
    id: 35,
    title: "Maximise Your 2025 Tax Refund",
    description:
      "You can maximise your tax refund each year by knowing what deductions you can claim.",
    date: "10 June 2025",
    image: img_post_35,
    slug: "maximise-your-2025-tax-refund",
  },
  {
    id: 36,
    title: "ATO Tax Rates for Individuals (Tax Residents)",
    description:
      "Tax rates for the 2025-2026 year. The 2026 financial year starts on 1 July 2025 and ends on 30 June 2026.",
    date: "10 June 2025",
    image: img_post_36,
    slug: "ato-tax-rates-for-individuals-tax-residents",
  },
  {
    id: 37,
    title: "ATO Interest Can No Longer Be Claimed from FY 2026 Onwards",
    description:
      "From 1 July 2025, ATO interest charges, including the General Interest Charge and Shortfall Interest Charge, are no longer tax-deductible for any taxpayer. This change applies to all income years beginning on or after 1 July 2025, including those for businesses with substituted accounting periods.",
    date: "2 March 2026",
    image: img_post_37,
    slug: "ato-interest-can-no-longer-be-claimed-from-fy-2026-onwards",
  },
  {
    id: 38,
    title: "Meals - What Can and Can't Be Claimed",
    description:
      "Sometimes it can be confusing to know when meals can be tax deductible by the ATO and when they can't.",
    date: "2 March 2026",
    image: img_post_38,
    slug: "meals-what-can-and-cant-be-claimed",
  },
  {
    id: 39,
    title:
      "What Kind of Repairs and Maintenance Can Be Expensed Immediately or Need to Be Depreciated for Investment Properties?",
    description:
      "If you own an investment property rented out to tenants, you can claim an immediate expense for the following.",
    date: "2 March 2026",
    image: img_post_39,
    slug: "what-kind-of-repairs-and-maintenance-can-be-expensed-immediately",
  },
  {
    id: 40,
    title:
      "How Australia's Anti-Money Laundering and Counter-Terrorism Financing (AML/CTF) Reforms May Affect You from 1 July 2026",
    description:
      "From 1 July 2026, significant changes to Australia's AML/CTF framework will take effect, impacting businesses in sectors such as accounting, law, real estate, and trust or company service providers, which are now being brought into the regulated reporting entity framework.",
    date: "7 May 2026",
    image: img_post_40,
    slug: "how-australias-anti-money-laundering-and-counter-terrorism-financing-reforms-may-affect-you-from-1-july-2026",
  },
  {
    id: 41,
    title:
      "New Division 296 Tax on Superannuation Balances Over $3 Million for Each Member",
    description:
      "Division 296 is a new Australian tax on superannuation earnings for individuals with a Total Superannuation Balance (TSB) exceeding $3 million.",
    date: "7 May 2026",
    image: img_post_41,
    slug: "new-division-296-tax-on-superannuation-balances-over-3-million-for-each-member",
  },
  {
    id: 42,
    title: "Payday Super from 1 July 2026: What Your Business Needs to Know",
    description:
      "From 1 July 2026, a major shift in superannuation obligations - known as Payday Super - will take effect across Australia.",
    date: "7 May 2026",
    image: img_post_42,
    slug: "payday-super-from-1-july-2026-what-your-business-needs-to-know",
  },
];

function Blog() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Blog | KL Accountants";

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

  // Sort blog posts by date (newest first)
  const sortedBlogPosts = [...blogPosts].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);

    return dateB - dateA;
  });

  // Separate the two latest posts from the remaining posts
  const featuredPosts = sortedBlogPosts.slice(0, 2);
  const remainingPosts = sortedBlogPosts.slice(2);

  return (
    <div>
      <div className="min-h-screen bg-white font-geist">
        <Navbar />

        <main className="w-full">
          <section className="mx-auto w-full max-w-[950px] px-5 py-8 sm:px-6 sm:py-10 lg:px-0">
            {/* Featured Blog Posts */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {featuredPosts.map((post) => (
                <article
                  key={post.id}
                  className="flex h-full flex-col overflow-hidden rounded-[3px] border border-[#dedede] bg-white transition-shadow duration-300 hover:shadow-md"
                >
                  {/* Blog Image */}
                  <Link
                    to={`/blog/${post.slug}`}
                    aria-label={`Read ${post.title}`}
                    className="block aspect-[16/9] w-full overflow-hidden bg-gray-100"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </Link>

                  {/* Blog Content */}
                  <div className="flex flex-1 flex-col px-[19px] pb-4 pt-[18px]">
                    <h2 className="mb-3 text-[19px] font-normal leading-[1.5] tracking-[-0.3px] text-[#054383]">
                      <Link
                        to={`/blog/${post.slug}`}
                        className="underline decoration-[1px] underline-offset-[4px] transition-colors hover:text-[#032f5c]"
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="mb-5 text-[13px] font-normal leading-[1.55] text-[#222222]">
                      {post.description}
                    </p>

                    <div className="mt-auto pt-3">
                      <time
                        dateTime={
                          new Date(post.date).toISOString().split("T")[0]
                        }
                        className="text-[11px] font-normal text-[#666666]"
                      >
                        {post.date}
                      </time>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Remaining Blog Posts */}
            {remainingPosts.length > 0 && (
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {remainingPosts.map((post) => (
                  <article
                    key={post.id}
                    className="flex h-full flex-col overflow-hidden rounded-[3px] border border-[#dedede] bg-white transition-shadow duration-300 hover:shadow-md"
                  >
                    {/* Blog Image */}
                    <Link
                      to={`/blog/${post.slug}`}
                      aria-label={`Read ${post.title}`}
                      className="block aspect-[16/9] w-full overflow-hidden bg-gray-100"
                    >
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                        loading="lazy"
                      />
                    </Link>

                    {/* Blog Content */}
                    <div className="flex flex-1 flex-col px-[19px] pb-4 pt-[18px]">
                      <h2 className="mb-3 text-[19px] font-normal leading-[1.5] tracking-[-0.3px] text-[#054383]">
                        <Link
                          to={`/blog/${post.slug}`}
                          className="underline decoration-[1px] underline-offset-[4px] transition-colors hover:text-[#032f5c]"
                        >
                          {post.title}
                        </Link>
                      </h2>

                      <p className="mb-5 line-clamp-2 text-[13px] font-normal leading-[1.55] text-[#222222]">
                        {post.description}
                      </p>

                      <div className="mt-auto pt-3">
                        <time
                          dateTime={
                            new Date(post.date).toISOString().split("T")[0]
                          }
                          className="text-[11px] font-normal text-[#666666]"
                        >
                          {post.date}
                        </time>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default Blog;
