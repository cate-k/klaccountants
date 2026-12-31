import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi2";
import Navbar from "./sub-components/Navbar";
import Footer from "./sub-components/Footer";

function NotFound() {
  const location = useLocation();

  useEffect(() => {
    document.title = "404 | KL Accountants";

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

        <main className="flex flex-1 items-center justify-center px-5 py-16 sm:px-8 sm:py-20">
          <div className="w-full max-w-2xl text-center">
            <div className="relative inline-block">
              <h1 className="relative z-10 text-[110px] leading-none font-extrabold tracking-[-0.08em] text-[#054383] sm:text-[150px] md:text-[180px] lg:text-[200px]">
                404
              </h1>

              {/* Decorative Dotted Shadow */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 translate-x-3 translate-y-2 select-none text-[110px] leading-none font-extrabold tracking-[-0.08em] text-transparent [-webkit-text-stroke:1.5px_#dce1e6] [stroke-dasharray:3_4] sm:text-[150px] md:text-[180px] lg:text-[200px]"
                style={{
                  WebkitTextStroke: "1.5px #dce1e6",
                  clipPath: "inset(0 0 0 0)",
                  zIndex: 0,
                }}
              >
                404
              </span>
            </div>

            <h2 className="mx-auto mt-8 max-w-lg text-xl leading-snug text-[#07151a] sm:mt-10 sm:text-2xl md:text-[28px]">
              The page you're looking for is <br className="hidden sm:block" />
              <span className="sm:ml-1">no longer available.</span>
            </h2>

            <Link
              to="/"
              className="group mt-8 inline-flex min-h-[50px] items-center justify-center gap-2 rounded-md bg-[#054383] px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#033366] hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-[#054383]/20 sm:mt-9 sm:px-8"
            >
              Go back home
              <HiArrowRight
                className="h-[17px] w-[17px] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default NotFound;
