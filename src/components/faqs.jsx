import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./sub-components/Navbar";
import Footer from "./sub-components/Footer";

function FAQs() {
  const location = useLocation();

  useEffect(() => {
    document.title = "FAQs | KL Accountants";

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
          <div className="mx-auto w-full max-w-[900px] py-12 sm:py-14 md:py-16 lg:py-20">
            <section className="mb-8 sm:mb-9 md:mb-10">
              <h1 className="mb-4 text-[28px] leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[32px] md:text-[35px] lg:text-[38px]">
                Frequently Asked Questions
              </h1>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Questions on Filing Tax Returns
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">
                    Who needs to file an individual tax return in Australia?
                  </span>
                  <br />
                  If you earned income during the financial year (1 July to 30
                  June) in Australia, you are likely required to file an
                  individual tax return if your income is above the tax free
                  threshold (currently $18,200). This includes residents,
                  temporary residents and non-residents who own investment
                  property in Australia.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">
                    When is the deadline to file a tax return in Australia?
                  </span>
                  <br />
                  If you are lodging your own tax return yourself, the deadline
                  is 31 October following the 30 June end of financial year. If
                  you are using a registered tax agent, the deadline is normally
                  15 May of the following year.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">
                    How long does it take to receive my tax refund after filing
                    my tax return?
                  </span>
                  <br />
                  The processing time varies, but it usually takes around two
                  weeks to receive your tax refund after your return has been
                  lodged electronically.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">
                    What happens if I don't file my tax return?
                  </span>
                  <br />
                  Failure to lodge your tax return by the deadline can result in
                  penalties and interest charges. In some cases, the ATO may
                  also take legal action to recover any outstanding tax debt.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">
                    What if I made a mistake on my tax return?
                  </span>
                  <br />
                  If you make a mistake we can lodge an amended tax return with
                  the ATO. Normally you have two years from the original notice
                  of assessment to lodge your amended tax return.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">
                    How many years do I have to keep my tax records for?
                  </span>
                  <br />
                  Normally, you need to keep your tax information (bank
                  statements, invoices, receipts, documentation, worksheets) for
                  5 years from the date you lodged your tax return.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">
                    What deductions can I claim on my individual tax return?
                  </span>
                  <br />
                  You can claim deductions that directly relate to earning your
                  income. This includes work-related expenses such as
                  subscriptions, tools, home office expenses, uniforms, travel
                  expenses. You can also claim charitable donations and
                  investment expenses on your shares, property or other
                  investment assets. Please email us for a concise,
                  comprehensive list of deductions that you can claim:{" "}
                  <a
                    href="mailto:mail@klaccountants.com.au"
                    className="text-[#054383] hover:text-[#033466] hover:underline hover:underline-offset-4"
                  >
                    mail@klaccountants.com.au
                  </a>
                </p>
              </div>
            </section>

            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <h2 className="mb-3 text-[20px] leading-[1.4] tracking-[-0.4px] text-[#17283D] sm:mb-4 sm:text-[22px] md:text-[24px] lg:text-[25px]">
                Questions About Accountants and Tax Agents
              </h2>

              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">
                    How can a tax agent help me save money on taxes?
                  </span>
                  <br />
                  If you're an individual or business, a tax accountant can help
                  you save money by providing advice on deductions and credits
                  that you may be eligible for. We make sure you are complying
                  with all tax laws and keep you updated with changes in
                  government policy and laws. We also develop tax planning
                  strategies that minimize your tax liability, taking into
                  account your family or business group.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">
                    How much does it cost to hire an accountant firm in
                    Australia?
                  </span>
                  <br />
                  The fees vary depending on the scope of services required and
                  the complexity of your situation. Many firms offer different
                  pricing models, including hourly rates or fixed fees.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  <span className="font-bold">
                    How often should I speak with my tax accountant?
                  </span>
                  <br />
                  The frequency of contact depends on your particular situation
                  and its complexity. Typically, it is recommended to meet with
                  your accountant at least once a year so that you are updated
                  as to relevant laws and get advice on tax planning strategies.
                  Nowadays a lot of catch ups are done online or over the phone.
                  Our regular newsletter keeps you updated on particular topics
                  related to tax, finance, investments, insurance, or
                  retirement.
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

export default FAQs;
