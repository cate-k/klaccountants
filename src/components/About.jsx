import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { HiCheckCircle, HiPhone, HiArrowRight } from "react-icons/hi2";
import Navbar from "./sub-components/Navbar";
import Footer from "./sub-components/Footer";

import img_people_in_meeting from "../assets/images/people-in-meeting.jpg";

function About() {
  const location = useLocation();

  useEffect(() => {
    document.title = "About Us | KL Accountants";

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

  const coreValues = [
    {
      title: "Trust & Integrity",
      description:
        "We are committed to professionalism in getting you the best result with trust and integrity.",
    },
    {
      title: "Responsive & Affordable",
      description:
        "We are committed to responding to you in a timely and accurate way and at an affordable price.",
    },
  ];

  const commitments = [
    "Guiding you through each step with education and advice.",
    "Listening to you and regularly communicating with you.",
    "Advising you on the most effective strategies and structures.",
    "Being authentic with you and transparent with fees.",
  ];

  return (
    <div>
      <div className="min-h-screen bg-white font-geist">
        <Navbar />

        <main>
          <section className="overflow-hidden px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-24 xl:gap-32 2xl:gap-36">
              <div className="order-1 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[430px]">
                  {/* Decorative Blue Background */}
                  <div className="absolute -bottom-5 -right-5 h-[85%] w-[85%] rounded-sm bg-[#054383] sm:-bottom-7 sm:-right-7" />

                  <img
                    src={img_people_in_meeting}
                    alt="Business professionals shaking hands during a meeting"
                    className="relative z-10 aspect-[3/4] w-full rounded-sm object-cover shadow-md"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="order-2">
                <p className="mb-4 text-sm font-semibold tracking-wide text-[#054383] sm:text-base">
                  WHO WE ARE
                </p>

                <h1 className="text-4xl font-bold leading-tight tracking-tight text-[#293033] sm:text-5xl lg:text-6xl">
                  About Us
                </h1>

                <p className="mt-5 text-base leading-8 text-slate-700 sm:text-lg">
                  We specialise in accounting, tax, business and advisory
                  services. With a network of highly skilled alliance partners
                  (lawyers, mortgage brokers, and financial planners), we
                  provide a comprehensive range of financial services.
                </p>

                <div className="mt-10">
                  <h2 className="text-3xl font-bold text-[#293033] sm:text-4xl">
                    Our Core Values
                  </h2>

                  <div className="mt-6 space-y-6">
                    {coreValues.map((value, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <HiCheckCircle className="mt-1 h-6 w-6 shrink-0 text-[#054383]" />

                        <div>
                          <h3 className="text-xl font-bold text-[#293033]">
                            {value.title}
                          </h3>

                          <p className="mt-2 text-base leading-7 text-slate-700">
                            {value.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-10">
                  <h2 className="text-3xl font-bold text-[#293033] sm:text-4xl">
                    We Do This By
                  </h2>

                  <div className="mt-6 space-y-4">
                    {commitments.map((commitment, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <HiCheckCircle className="mt-1 h-5 w-5 shrink-0 text-[#054383]" />

                        <p className="text-base leading-7 text-slate-700">
                          {commitment}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-10 border-t border-slate-200 pt-7">
                  <p className="text-base leading-7 text-slate-700 sm:text-lg">
                    Call us for a friendly chat. We'd love to develop a long
                    term relationship with you and your family!
                  </p>

                  <Link
                    to="/contact-us"
                    className="group mt-6 inline-flex min-h-[52px] items-center justify-center gap-3 rounded-md bg-[#054383] px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#033366] hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-[#054383]/20 sm:text-base"
                  >
                    <HiPhone className="h-5 w-5" />
                    Call us on 0404 362 268
                    <HiArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default About;
