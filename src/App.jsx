import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Blog from "./components/Blog";
import Services from "./components/Services";
import FAQs from "./components/FAQs";
import FreeResources from "./components/FreeResources";
import ContactUs from "./components/ContactUs";
import Privacy from "./components/Privacy";
import NotFound from "./components/NotFound";

import PersonalTaxReturns from "./components/services/PersonalTaxReturns";
import SmallBusinessAccounting from "./components/services/SmallBusinessAccounting";
import CompanyTaxReturns from "./components/services/CompanyTaxReturns";
import TrustTaxReturns from "./components/services/TrustTaxReturns";
import SMSFs from "./components/services/SMSFs";

import BlogPostOne from "./components/posts/BlogPostOne";
import BlogPostTwo from "./components/posts/BlogPostTwo";
import BlogPostThree from "./components/posts/BlogPostThree";
import BlogPostFour from "./components/posts/BlogPostFour";
import BlogPostFive from "./components/posts/BlogPostFive";
import BlogPostSix from "./components/posts/BlogPostSix";
import BlogPostSeven from "./components/posts/BlogPostSeven";
import BlogPostEight from "./components/posts/BlogPostEight";
import BlogPostNine from "./components/posts/BlogPostNine";
import BlogPostTen from "./components/posts/BlogPostTen";
import BlogPostEleven from "./components/posts/BlogPostEleven";
import BlogPostTwelve from "./components/posts/BlogPostTwelve";
import BlogPostThirteen from "./components/posts/BlogPostThirteen";
import BlogPostFourteen from "./components/posts/BlogPostFourteen";
import BlogPostFifteen from "./components/posts/BlogPostFifteen";
import BlogPostSixteen from "./components/posts/BlogPostSixteen";
import BlogPostSeventeen from "./components/posts/BlogPostSeventeen";
import BlogPostEighteen from "./components/posts/BlogPostEighteen";
import BlogPostNineteen from "./components/posts/BlogPostNineteen";
import BlogPostTwenty from "./components/posts/BlogPostTwenty";
import BlogPostTwentyOne from "./components/posts/BlogPostTwentyOne";
import BlogPostTwentyTwo from "./components/posts/BlogPostTwentyTwo";
import BlogPostTwentyThree from "./components/posts/BlogPostTwentyThree";
import BlogPostTwentyFour from "./components/posts/BlogPostTwentyFour";
import BlogPostTwentyFive from "./components/posts/BlogPostTwentyFive";
import BlogPostTwentySix from "./components/posts/BlogPostTwentySix";
import BlogPostTwentySeven from "./components/posts/BlogPostTwentySeven";
import BlogPostTwentyEight from "./components/posts/BlogPostTwentyEight";
import BlogPostTwentyNine from "./components/posts/BlogPostTwentyNine";
import BlogPostThirty from "./components/posts/BlogPostThirty";
import BlogPostThirtyOne from "./components/posts/BlogPostThirtyOne";
import BlogPostThirtyTwo from "./components/posts/BlogPostThirtyTwo";
import BlogPostThirtyThree from "./components/posts/BlogPostThirtyThree";
import BlogPostThirtyFour from "./components/posts/BlogPostThirtyFour";
import BlogPostThirtyFive from "./components/posts/BlogPostThirtyFive";
import BlogPostThirtySix from "./components/posts/BlogPostThirtySix";
import BlogPostThirtySeven from "./components/posts/BlogPostThirtySeven";
import BlogPostThirtyEight from "./components/posts/BlogPostThirtyEight";
import BlogPostThirtyNine from "./components/posts/BlogPostThirtyNine";
import BlogPostForty from "./components/posts/BlogPostForty";
import BlogPostFortyOne from "./components/posts/BlogPostFortyOne";
import BlogPostFortyTwo from "./components/posts/BlogPostFortyTwo";

import "./App.css";

// Restore the original URL after a 404 redirect
const redirectPath = new URLSearchParams(window.location.search).get("p");

if (redirectPath) {
  window.history.replaceState(null, "", redirectPath);
}

function App() {
  return (
    <Router basename="/">
      <Routes>
        {/* Main Navigation */}
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/services" element={<Services />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/free-resources" element={<FreeResources />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/privacy-policy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />

        {/* Services */}
        <Route
          path="/services/personal-tax-returns"
          element={<PersonalTaxReturns />}
        />
        <Route
          path="/services/small-business-accounting"
          element={<SmallBusinessAccounting />}
        />
        <Route
          path="/services/company-tax-returns"
          element={<CompanyTaxReturns />}
        />
        <Route
          path="/services/trust-tax-returns"
          element={<TrustTaxReturns />}
        />
        <Route path="/services/smsfs" element={<SMSFs />} />

        {/* Blog Posts */}
        <Route
          path="/blog/a-reminder-on-superannuation-contributions-cap-for-2021-2022"
          element={<BlogPostOne />}
        />
        <Route
          path="/blog/single-touch-payroll-stp-phase-2-for-businesses-with-employees"
          element={<BlogPostTwo />}
        />
        <Route
          path="/blog/financial-resolutions-for-the-new-year"
          element={<BlogPostThree />}
        />
        <Route
          path="/blog/company-directors-need-to-apply-for-a-new-director-id"
          element={<BlogPostFour />}
        />
        <Route
          path="/blog/end-of-financial-year-2022-reminders"
          element={<BlogPostFive />}
        />
        <Route
          path="/blog/some-considerations-from-1-july-2022"
          element={<BlogPostSix />}
        />
        <Route
          path="/blog/how-bad-can-it-get-managing-risk-in-a-bear-market"
          element={<BlogPostSeven />}
        />
        <Route
          path="/blog/downsizer-superannuation-contributions-changes"
          element={<BlogPostEight />}
        />
        <Route
          path="/blog/most-common-tax-deductions-for-wage-employees"
          element={<BlogPostNine />}
        />
        <Route
          path="/blog/self-managed-superannuation-funds-vs-industry-superannuation-funds"
          element={<BlogPostTen />}
        />
        <Route
          path="/blog/reviewing-your-life-and-income-protection-insurance-needs"
          element={<BlogPostEleven />}
        />
        <Route
          path="/blog/revised-fixed-rate-method-for-calculating-work-from-home-deductions"
          element={<BlogPostTwelve />}
        />
        <Route
          path="/blog/small-business-owners-get-instant-asset-write-off-before-30-june-2023"
          element={<BlogPostThirteen />}
        />
        <Route
          path="/blog/proposed-government-changes-to-superannuation-for-balances-over-3-million"
          element={<BlogPostFourteen />}
        />
        <Route
          path="/blog/end-of-financial-year-tax-planning"
          element={<BlogPostFifteen />}
        />
        <Route
          path="/blog/some-key-takeaways-from-the-federal-budget-of-9-may-2023"
          element={<BlogPostSixteen />}
        />
        <Route
          path="/blog/10-reasons-owning-your-home-beats-super"
          element={<BlogPostSeventeen />}
        />
        <Route
          path="/blog/why-do-60-of-small-businesses-fail-in-their-first-three-years"
          element={<BlogPostEighteen />}
        />
        <Route
          path="/blog/when-should-you-change-your-business-from-a-sole-trader-to-a-company-structure"
          element={<BlogPostNineteen />}
        />
        <Route
          path="/blog/how-to-spot-scammers-impersonating-the-australian-tax-office"
          element={<BlogPostTwenty />}
        />
        <Route
          path="/blog/property-investors-take-note"
          element={<BlogPostTwentyOne />}
        />
        <Route
          path="/blog/setting-up-a-foreign-company-in-a-low-tax-country"
          element={<BlogPostTwentyTwo />}
        />
        <Route
          path="/blog/proposed-tax-on-super-balances-over-3m"
          element={<BlogPostTwentyThree />}
        />
        <Route
          path="/blog/small-business-20k-instant-asset-write-off-until-30-june-2024"
          element={<BlogPostTwentyFour />}
        />
        <Route
          path="/blog/ato-tax-rate-changes-from-1-july-2024"
          element={<BlogPostTwentyFive />}
        />
        <Route
          path="/blog/buying-an-electric-vehicle-for-your-business-with-fbt-exemption"
          element={<BlogPostTwentySix />}
        />
        <Route
          path="/blog/tax-planning-before-30-june-2024"
          element={<BlogPostTwentySeven />}
        />
        <Route
          path="/blog/tax-reminders-for-june-and-july"
          element={<BlogPostTwentyEight />}
        />
        <Route
          path="/blog/employee-share-schemes"
          element={<BlogPostTwentyNine />}
        />
        <Route
          path="/blog/super-charging-your-retirement-balance-before-retirement"
          element={<BlogPostThirty />}
        />
        <Route
          path="/blog/how-much-would-1000-invested-10-years-ago-be-worth-today"
          element={<BlogPostThirtyOne />}
        />
        <Route
          path="/blog/unrelased-cgt-on-super-balance-over-3m"
          element={<BlogPostThirtyTwo />}
        />
        <Route
          path="/blog/tax-planning-to-reduce-your-tax-before-june-2025"
          element={<BlogPostThirtyThree />}
        />
        <Route
          path="/blog/tax-changes-from-1-july-2025"
          element={<BlogPostThirtyFour />}
        />
        <Route
          path="/blog/maximise-your-2025-tax-refund"
          element={<BlogPostThirtyFive />}
        />
        <Route
          path="/blog/ato-tax-rates-for-individuals-tax-residents"
          element={<BlogPostThirtySix />}
        />
        <Route
          path="/blog/ato-interest-can-no-longer-be-claimed-from-fy-2026-onwards"
          element={<BlogPostThirtySeven />}
        />
        <Route
          path="/blog/meals-what-can-and-cant-be-claimed"
          element={<BlogPostThirtyEight />}
        />
        <Route
          path="/blog/what-kind-of-repairs-and-maintenance-can-be-expensed-immediately"
          element={<BlogPostThirtyNine />}
        />
        <Route
          path="/blog/how-australias-anti-money-laundering-and-counter-terrorism-financing-reforms-may-affect-you-from-1-july-2026"
          element={<BlogPostForty />}
        />
        <Route
          path="/blog/new-division-296-tax-on-superannuation-balances-over-3-million-for-each-member"
          element={<BlogPostFortyOne />}
        />
        <Route
          path="/blog/payday-super-from-1-july-2026-what-your-business-needs-to-know"
          element={<BlogPostFortyTwo />}
        />
      </Routes>
    </Router>
  );
}

export default App;
