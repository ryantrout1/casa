import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import WeeklySpecials from "@/components/WeeklySpecials";
import About from "@/components/About";
import Fiestas from "@/components/Fiestas";
import Favorites from "@/components/Favorites";
import Reviews from "@/components/Reviews";
import FindUs from "@/components/FindUs";
import CommonQuestions from "@/components/CommonQuestions";
import Footer from "@/components/Footer";
import { restaurantJsonLd } from "@/lib/business";
import { phoenixToday } from "@/lib/websiteNow";

// Fiesta content is read from Neon in Hero/Fiestas. Revalidate periodically as
// a backstop; publishes will trigger on-demand revalidation in Phase 2.
export const revalidate = 300;

export default function Home() {
  const record = JSON.stringify(restaurantJsonLd(phoenixToday(Date.now()))).replace(/</g, "\\u003c");
  return (
    <div className="v8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: record }} />
      <Header />
      <Hero />
      <Intro />
      <WeeklySpecials />
      <About />
      <Fiestas />
      <Favorites />
      <Reviews />
      <FindUs />
      <CommonQuestions />
      <Footer />
    </div>
  );
}
