import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  HiOutlineMapPin,
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineCalendarDays,
  HiOutlineArrowUpRight,
} from "react-icons/hi2";
import Navbar from "./sub-components/Navbar";
import Footer from "./sub-components/Footer";

import img_skyline from "../assets/images/melbourne-skyline.jpg";
import img_office from "../assets/images/470-st-kilda-road.jpg";

function ContactUs() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Contact Us | KL Accountants";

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

        {/* Contact Hero Section */}
        <section className="w-full overflow-hidden bg-white">
          {/* Mobile Layout */}
          <div className="flex flex-col md:hidden">
            <div className="w-full px-3 pt-3">
              <img
                src={img_skyline}
                alt="Melbourne"
                className="h-[210px] w-full rounded-xl object-cover object-center"
              />
            </div>

            <div className="px-5 pb-12 pt-6">
              <h1 className="mb-5 text-[28px] font-semibold leading-[1.3] tracking-tight text-[#151515]">
                Contact Us
              </h1>

              <p className="text-[15px] leading-[1.65] text-gray-800">
                Have a question about your accounting or financial needs? Our
                team is here to help you find the right solutions.
              </p>
            </div>
          </div>

          {/* Desktop Layout */}
          <div className="relative hidden min-h-[480px] w-full items-center overflow-hidden bg-gray-900 md:flex lg:min-h-[520px]">
            <img
              src={img_skyline}
              alt="Melbourne"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />

            <div className="relative z-10 mx-auto w-full max-w-7xl px-10 py-20 lg:px-16">
              <div className="max-w-2xl">
                <h1 className="mb-6 text-4xl font-light tracking-tight text-white lg:text-5xl">
                  Contact Us
                </h1>

                <p className="max-w-xl text-[15px] leading-[1.65] text-white lg:text-base">
                  Have a question about your accounting or financial needs? Our
                  team is here to help you find the right solutions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information & Map Section */}
        <section className="bg-white pb-16 pt-4 sm:pb-20 sm:pt-6 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            {/* Main Two-Column Layout */}
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              {/* Contact Information - Left on Desktop, Second on Mobile */}
              <div className="order-2 flex min-w-0 flex-col lg:order-1 lg:py-2">
                {/* Heading and Description */}
                <div className="w-full">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#054383]">
                      Get in touch
                    </span>
                  </div>

                  <h2 className="w-full text-[32px] font-semibold leading-[1.15] tracking-tight text-[#292F30] sm:text-[38px] lg:text-[44px]">
                    Where to find us
                  </h2>

                  <p className="mt-5 w-full text-[14px] leading-7 text-gray-600 sm:text-[15px]">
                    Whether you need accounting advice, tax assistance, or
                    ongoing financial support, we'd love to hear from you. Get
                    in touch or arrange a time to speak with our team.
                  </p>

                  {/* Consultation Button */}
                  <div className="mt-7 flex justify-start">
                    <a
                      href="https://calendly.com/ken-x1q/complimentary-consultation"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#054383] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#032f5d] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#054383] focus:ring-offset-2"
                    >
                      <HiOutlineCalendarDays className="h-5 w-5" />
                      Book a Consultation
                      <HiOutlineArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>

                {/* Divider */}
                <div className="my-8 h-px w-full bg-gray-200" />

                {/* Contact Details */}
                <div className="grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-1 lg:gap-6">
                  {/* Location */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[#054383]">
                      <HiOutlineMapPin className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="mb-1 text-[15px] font-semibold text-[#171717]">
                        Location
                      </h3>

                      <p className="text-sm leading-6 text-gray-600 sm:text-[15px]">
                        Ground Floor,
                        <br />
                        470 St Kilda Road,
                        <br />
                        Melbourne VIC 3004
                        <br />
                        Australia
                        <br />
                        <br />
                        Previously at: 35 Cotham Road, Kew VIC 3101
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[#054383]">
                      <HiOutlineEnvelope className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="mb-1 text-[15px] font-semibold text-[#171717]">
                        Email
                      </h3>

                      <a
                        href="mailto:mail@klaccountants.com.au"
                        className="break-all text-sm text-gray-600 transition-colors hover:text-[#054383] hover:underline hover:underline-offset-4 sm:text-[15px]"
                      >
                        mail@klaccountants.com.au
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[#054383]">
                      <HiOutlinePhone className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="mb-1 text-[15px] font-semibold text-[#171717]">
                        Phone
                      </h3>

                      <a
                        href="tel:61404362268"
                        className="text-sm text-gray-600 transition-colors hover:text-[#054383] hover:underline hover:underline-offset-4 sm:text-[15px]"
                      >
                        0404 362 268
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Office Image - Right on Desktop, First on Mobile */}
              <div className="order-1 w-full lg:order-2">
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 shadow-sm">
                  <img
                    src={img_office}
                    alt="KL Accountants Office"
                    className="h-[260px] w-full object-cover object-center sm:h-[340px] md:h-[400px] lg:h-[480px]"
                  />
                </div>
              </div>
            </div>

            {/* Google Map - Full Width Below Both Columns */}
            <div className="mt-12 w-full sm:mt-16 lg:mt-20">
              <div className="relative h-[350px] w-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 shadow-sm sm:h-[450px] md:h-[520px] lg:h-[600px]">
                <iframe
                  title="KL Accountants Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3150.813198930783!2d144.9751125222932!3d-37.841258793495996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad6693aa464baf9%3A0xbd7c4b011b939aeb!2s470%20St%20Kilda%20Rd%2C%20Melbourne%20VIC%203004!5e0!3m2!1sen!2sau!4v1682583852144!5m2!1sen!2sau"
                  className="absolute inset-0 h-full w-full"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}

export default ContactUs;
