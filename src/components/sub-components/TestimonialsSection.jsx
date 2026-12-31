import { useState, useEffect, useRef } from "react";
import { HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi2";

import img_papers_on_table from "../../assets/images/papers-on-table.jpg";

const testimonials = [
  {
    quote:
      "Ken approaches his work in a most professional manner. Not only does he provide accurate, timely and competent advice and feedback, he is also responsive, friendly, caring and patient to the many questions (too many!) that I had. I am extremely pleased with the advice and services provided by Ken and would not hesitate to recommend him to anyone who requires accounting and tax consulting.",
    name: "Cheng",
    role: "University administrator",
  },
  {
    quote:
      "Thanks to Ken and the team for helping us with our tax. It was quick, hassle free and at a reasonable price. Looking forward to having him lodge our next tax return.",
    name: "Jesse",
    role: "Property investor",
  },
  {
    quote:
      "I have been using Ken as my accountant for the past few years. He is extremely professional and always delivers my tax return within an efficient time frame. His knowledge of the tax system is commendable and I wouldn't trust anyone else with my personal information!",
    name: "Stephanie",
    role: "Pharmacist",
  },
  {
    quote:
      "I am very pleased with KL Accountants for providing tax advisory services on my business and personal tax returns. Their advisors are very engaging, friendly, energetic, honest, reliable and professional. I feel my business affairs are in good hands.",
    name: "Lap",
    role: "Mortgage broker",
  },
  {
    quote:
      "Ken has been my accountant since 2013. During this time, apart from the annual tax returns, Ken and his team have helped us to set up family trusts and advised us on our superannuation options. My wife and I have always found Ken to be approachable, friendly, helpful and professional. We would highly recommend KL Accountants to any prospective clients.",
    name: "Jason",
    role: "Investor",
  },
  {
    quote:
      "Ken is someone I can trust and provides trouble free personal advice.",
    name: "Yvonne",
    role: "Minister of religion",
  },
  {
    quote:
      "We have been with Ken for nearly 10 years now, and over the time he's been very helpful and resourceful to meet all accounting and taxation needs. We would highly recommend him to anyone.",
    name: "Stefanus",
    role: "Property developer",
  },
  {
    quote:
      "Ken has been my accountant for my SMSF for the last four years. He is very reliable and has always responded to all my queries with comprehensive answers promptly.",
    name: "Patrick",
    role: "Senior manager",
  },
  {
    quote:
      "KL Accountants have been a blessing to me in the past 8 years! Being a single mum and running a business, I rest assured that all my accounting needs are well taken care of. I highly recommend KL Accountants for all your accounting matters.",
    name: "Lisa",
    role: "Owner of dry cleaning company",
  },
  {
    quote:
      "Thank you for all your advice and help in preparing my SMSF tax returns. Your advice has been very professional and helpful.",
    name: "Peter",
    role: "Retired with a self managed super fund",
  },
  {
    quote:
      "Ken helped me out ten years ago when I was facing a marriage breakup and a potential ruinous financial situation. He came to my rescue and sorted out all of the mess. I have always found Ken to be competent, reliable and a person of unquestionable integrity.",
    name: "Siew",
    role: "Administrator",
  },
  {
    quote:
      "As a client since 2010, I have found Ken to be very professional, knowledgeable, efficient and approachable. He is always happy to offer prompt, sound advice and excellent support to all my accounting needs including my annual tax returns. I strongly recommend Ken.",
    name: "Dolly",
    role: "SMSF and trust client",
  },
  {
    quote:
      "Ken is very professional in his approach and is always ready to answer any queries relating to tax matters.",
    name: "Ping",
    role: "Retired with SMSF",
  },
];

function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef(null);
  const backgroundRef = useRef(null);

  const activeTestimonial = testimonials[activeIndex];

  // Navigate to the next testimonial
  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  // Navigate to the previous testimonial
  const previousTestimonial = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  // Navigate directly to a testimonial
  const goToTestimonial = (index) => {
    setActiveIndex(index);
  };

  // Automatically rotate testimonials
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (isPaused || prefersReducedMotion) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPaused]);

  // Parallax background scrolling
  useEffect(() => {
    const section = sectionRef.current;
    const background = backgroundRef.current;

    if (!section || !background) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    let animationFrame;

    const updateParallax = () => {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect();

        // Move the background at a slower rate than the page
        const offset = rect.top * -0.12;

        background.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    };

    window.addEventListener("scroll", updateParallax, {
      passive: true,
    });

    updateParallax();

    return () => {
      window.removeEventListener("scroll", updateParallax);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Client testimonials"
      className="relative isolate flex min-h-[480px] w-full items-center justify-center overflow-hidden bg-[#252525] px-5 py-16 sm:min-h-[500px] sm:px-10 sm:py-20 lg:min-h-[620px] lg:px-16"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      {/* Parallax Background Image */}
      <div
        ref={backgroundRef}
        className="pointer-events-none absolute -inset-y-[20%] -inset-x-0 -z-20 will-change-transform"
        aria-hidden="true"
      >
        <img
          src={img_papers_on_table}
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Dark Overlay */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-black/65" />

      {/* Additional Gradient for Contrast */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/20 via-black/10 to-black/30" />

      {/* Main Content */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center text-center">
        {/* Section Heading */}
        <div className="mb-10 sm:mb-12">
          <span className="mb-5 block text-[12px] font-medium uppercase tracking-[4px] text-white sm:text-[15px] sm:tracking-[5px]">
            What Clients Say About Us
          </span>

          <h2 className="text-[29px] font-semibold uppercase tracking-wide text-white sm:text-[34px] lg:text-[36px]">
            Testimonials
          </h2>

          <div className="mx-auto mt-5 h-[3px] w-20 bg-[#FFFFFF]" />
        </div>

        {/* Testimonial Content */}
        <div
          className="relative flex min-h-[230px] w-full max-w-[1150px] flex-col items-center justify-center px-9 sm:min-h-[220px] sm:px-14 lg:px-16"
          aria-live="off"
          aria-atomic="true"
        >
          {/* Testimonial Quote */}
          <div
            key={activeIndex}
            className="animate-[testimonialFade_0.6s_ease-in-out] flex w-full flex-col items-center"
          >
            <blockquote className="mx-auto mb-8 max-w-[850px] text-[15px] font-medium leading-[1.8] text-white sm:text-[17px] sm:leading-[1.85] lg:text-[19px]">
              {activeTestimonial.quote}
            </blockquote>

            {/* Client Name */}
            <h3 className="mb-1 text-[18px] font-bold uppercase text-white sm:text-[21px]">
              {activeTestimonial.name}
            </h3>

            {/* Client Occupation */}
            <p className="text-[14px] italic text-white sm:text-[16px]">
              {activeTestimonial.role}
            </p>
          </div>

          {/* Previous Arrow */}
          <button
            type="button"
            onClick={previousTestimonial}
            aria-label="Previous testimonial"
            className="absolute left-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-75 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#222222] sm:h-12 sm:w-12"
          >
            <HiOutlineChevronLeft className="h-6 w-6" />
          </button>

          {/* Next Arrow */}
          <button
            type="button"
            onClick={nextTestimonial}
            aria-label="Next testimonial"
            className="absolute right-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-75 hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#222222] sm:h-12 sm:w-12"
          >
            <HiOutlineChevronRight className="h-6 w-6" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div
          className="mt-8 flex max-w-full flex-wrap items-center justify-center gap-2.5 sm:mt-10 sm:gap-3"
          aria-label="Choose a testimonial"
        >
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.name}
              type="button"
              onClick={() => goToTestimonial(index)}
              aria-label={`Go to testimonial ${index + 1}: ${testimonial.name}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all duration-75 cursor-pointer ${
                activeIndex === index
                  ? "w-8 bg-[#FFFFFF]"
                  : "w-2.5 bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
