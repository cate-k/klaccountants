import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../sub-components/Navbar";
import Footer from "../sub-components/Footer";

import img_blog_post_banner from "../../assets/images/posts/post-20.jpg";

function BlogPostTwenty() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      "How to Spot Scammers Impersonating the Australian Tax Office | KL Accountants";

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
              How to Spot Scammers Impersonating the Australian Tax Office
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
                  Nowadays, especially at the end of financial year, many
                  scammers try to impersonate the ATO. {`Here's`} some tips to
                  spot them and protect yourself from being scammed.
                </p>

                <ol className="list-decimal space-y-3 pl-6 text-[14px] leading-[1.7] text-[#17283D] marker:text-[#17283D] sm:space-y-3.5 sm:text-[15px] md:text-[16px]">
                  <li>
                    <span className="font-bold">
                      Be careful of phishing links through unsolicited emails,
                      text messages or social media messages.
                    </span>{" "}
                    Check the source whether it is from a verified ATO account.
                    The ATO never sends you a link to login to their online
                    services. Scammers send these fake links to you to steal
                    your myGov login details. You need to access ATO services
                    directly via{" "}
                    <a
                      href="https://ato.gov.au"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#054383] underline underline-offset-4 hover:text-[#033466] hover:no-underline"
                    >
                      ato.gov.au
                    </a>{" "}
                    or{" "}
                    <a
                      href="https://my.gov.au"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#054383] underline underline-offset-4 hover:text-[#033466] hover:no-underline"
                    >
                      my.gov.au
                    </a>{" "}
                    or through the ATO app.
                  </li>
                  <li>
                    <span className="font-bold">
                      Beware of phone calls from people impersonating the ATO.
                    </span>{" "}
                    They will try to collect as much personal information as
                    they can over the phone. Instead, call the ATO directly
                    using the official phone number listed on their{" "}
                    <a
                      href="https://ato.gov.au"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#054383] underline underline-offset-4 hover:text-[#033466] hover:no-underline"
                    >
                      ato.gov.au
                    </a>{" "}
                    website.
                  </li>
                  <li>
                    <span className="font-bold">
                      Beware of threats and urgent legal demands.
                    </span>{" "}
                    The ATO does not demand instant payment and payment details
                    over the phone or email, nor threaten suspension of services
                    or legal action unless the debt is paid now. Scammers try to
                    create a sense of urgency for you to give them your payment
                    details now.
                  </li>
                  <li>
                    <span className="font-bold">
                      Protect your personal identification and financial
                      information:
                    </span>{" "}
                    tax file number, bank or credit card details. The ATO will
                    not ask you for this information over the phone, email or
                    text message.
                  </li>
                  <li>
                    <span className="font-bold">
                      Check for inconsistencies or grammatical errors in their
                      ATO branding on emails or website design.
                    </span>{" "}
                    It is most likely a scam.
                  </li>
                  <li>
                    <span className="font-bold">
                      Report suspicious activity to the ATO through their
                      official website.
                    </span>
                  </li>
                </ol>

                <p className="text-[14px] leading-[1.7] text-[#17283D] sm:text-[15px] md:text-[16px]">
                  Talk to your tax agent or ATO directly if you have any doubts.{" "}
                  {`It's`} better to be cautious than to be scammed.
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

export default BlogPostTwenty;
