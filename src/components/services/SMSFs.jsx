import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_person_working_on_laptop from "../../assets/images/services/person-working-on-laptop.jpg";

function SMSFs() {
  const location = useLocation();

  useEffect(() => {
    document.title = "SMSFs | KL Accountants";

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
          {/* Banner */}
          <div className="mx-auto w-full max-w-[900px] pt-6 sm:pt-8">
            <section className="relative flex min-h-[280px] items-end overflow-hidden rounded-xl sm:min-h-[340px] md:min-h-[380px] lg:min-h-[420px]">
              <img
                src={img_person_working_on_laptop}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#071729]/90 via-[#071729]/60 to-[#071729]/10" />

              <div className="relative z-10 w-full p-6 sm:p-8 md:p-10 lg:p-12">
                <h1 className="max-w-[650px] text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-white sm:text-[34px] md:text-[40px] lg:text-[46px]">
                  Self-Managed Superannuation Funds (SMSFs) Accounting and
                  Compliance
                </h1>
              </div>
            </section>
          </div>

          {/* Main Content */}
          <div className="mx-auto w-full max-w-[900px] py-8 sm:py-10 md:py-12 lg:py-10">
            <section className="mb-8 scroll-mt-28 sm:mb-9 md:mb-10">
              <div className="space-y-5 sm:space-y-6">
                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  A self-managed super fund (SMSF) is a type of superannuation
                  fund that allows you to manage your own retirement savings in
                  Australia.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Here are a few things to consider when comparing SMSFs with
                  industry or retail super funds:
                </p>

                <ol className="list-decimal space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">Control:</span> SMSFs give you
                    more control over your retirement savings as you have the
                    ability to make investment decisions and choose the assets
                    in your fund. For example, the DIY investor can invest in
                    shares directly or invest in exchange traded funds (ETFs) to
                    track an index or buy managed funds. As you are the trustee
                    of your SMSF, you have more direct ownership of the assets
                    than having it in other super fund structures with their own
                    trustees.
                  </li>
                  <li>
                    <span className="font-bold">Costs:</span> For larger super
                    funds, the flat fee of SMSFs can work out to be cheaper than
                    a percentage of fund assets charged by other super fund
                    structures.
                  </li>
                  <li>
                    <span className="font-bold">Complexity:</span> You'll need
                    to ensure you comply with all the relevant laws and
                    regulations, and you may need to seek professional advice.
                    So SMSFs can be more time-consuming and complex to run;
                    however we can help minimise the administration by taking
                    care of much of the compliance for you.
                  </li>
                  <li>
                    <span className="font-bold">
                      Flexibility and Investment Options:
                    </span>{" "}
                    SMSFs have a wider range of investment options, as you have
                    the ability to choose the assets in your fund: such as
                    direct property, more 'alternative' assets like gold, art
                    work, collectables, Bitcoin and crypto assets. These can
                    only be held directly in a SMSF. If you are a business
                    owner, you can have your SMSF own your office, clinic, shop
                    or warehouse and rent it to your business.
                  </li>
                </ol>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Whether you choose an SMSF fund will depend on your individual
                  circumstances and financial goals. It's important to carefully
                  consider your options and seek professional advice before
                  making a decision.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  As professional accountants we can help with the set up of
                  your SMSF, and look after the annual compliance - accounting,
                  documentation and tax preparation.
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

export default SMSFs;
