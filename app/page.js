import Hero from "../components/Hero";
import Problem from "../components/Problem";
import Reframe from "../components/Reframe";
import Content from "../components/Content";
import Bonus from "../components/Bonus";
import Testimonials from "../components/Testimonials";
import Offer from "../components/Offer";
import Guarantee from "../components/Guarantee";
import Faq from "../components/Faq";
import FinalCta from "../components/FinalCta";
import Footer from "../components/Footer";
import StickyBar from "../components/StickyBar";
import PurchaseToast from "../components/PurchaseToast";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <Problem />
      <Reframe />
      <Content />
      <Bonus />
      <Testimonials />
      <Offer />
      <Guarantee />
      <Faq />
      <FinalCta />
      <Footer />
      <StickyBar />
      <PurchaseToast />
    </main>
  );
}
