import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-40.jpg";

function BlogPostForty() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "How Australia's Anti-Money Laundering and Counter-Terrorism Financing (AML/CTF) Reforms May Affect You from 1 July 2026 | KL Accountants";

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
              7 May 2026
            </p>

            <h1 className="mb-5 text-[28px] font-semibold leading-[1.2] tracking-[-0.8px] text-[#17283D] sm:text-[34px] md:text-[40px] lg:text-[46px]">
              How {`Australia's`} Anti-Money Laundering and Counter-Terrorism
              Financing (AML/CTF) Reforms May Affect You from 1 July 2026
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
                  From 1 July 2026, significant changes to {`Australia's`}{" "}
                  AML/CTF framework will take effect, impacting businesses in
                  sectors such as accounting, law, real estate, and trust or
                  company service providers, which are now being brought into
                  the regulated reporting entity framework.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  This means that, as a reporting entity, we will be legally
                  required to verify your identity, assess risk, and maintain
                  detailed records before providing certain designated services.
                  This does not affect existing clients who continue with
                  existing services, but rather new or existing clients of any
                  accounting firm that want to set up a new company, trust, SMSF
                  or require ASIC agent services, including using the {`firm's`}{" "}
                  registered address. So generally, most clients will not
                  initially be affected, but only those who wish to set up a new
                  entity.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  In this case, customer due diligence is required, including
                  identity verification ({`driver's`} licence or passport),
                  collecting information about the beneficial ownership, and so
                  on. All accountants will have to assess the AML/CTF risk of
                  clients. Those who are high risk (politically exposed persons,
                  offshore structures, complex trusts) will require enhanced due
                  diligence.
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Accountants are required to report to AUSTRAC unusual or
                  suspicious activity, physical cash transactions of $10,000 or
                  more (excluding bank or electronic transfers).
                </p>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  If you are affected by the AML/CTF reforms from 1 July 2026
                  because you wish to establish a new company or trust, then we
                  may ask you to:
                </p>

                <ul className="list-disc space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    Provide updated KYC documentation (e.g, ID, proof of
                    address, business structure charts).
                  </li>
                  <li>
                    Answer questions about the purpose of your transaction and
                    source of funds.
                  </li>
                  <li>
                    Respond promptly to requests for information to avoid delays
                    in service delivery.
                  </li>
                </ul>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  These steps are not a reflection on you, but a necessary part
                  of our legal compliance under the new laws from 1 July 2026.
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

export default BlogPostForty;
