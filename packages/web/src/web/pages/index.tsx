import { useReveal } from "../hooks/use-reveal";
import { useSiteContentRevision } from "../components/site-content-provider";
import { Header } from "../components/site/header";
import { Hero } from "../components/site/hero";
import { ConversionStrip } from "../components/site/conversion-strip";
import { Courses } from "../components/site/courses";
import { TrainingVideo } from "../components/site/training-video";
import { Advantages } from "../components/site/advantages";
import { Cases } from "../components/site/cases";
import { Faq } from "../components/site/faq";
import { MobilePurchaseBar } from "../components/site/mobile-purchase-bar";
import { Footer } from "../components/site/footer";

function Index() {
  useReveal();
  useSiteContentRevision();

  return (
    <div className="min-h-screen bg-cream pb-24 md:pb-0">
      <Header />
      <main>
        <Hero />
        <ConversionStrip />
        <Courses />
        <TrainingVideo />
        <Advantages />
        <Cases />
        <Faq />
        <div className="container-x py-5 text-center text-[13px] text-ink-soft">
          <a href="/about/" className="underline underline-offset-4 transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Про академію GOD'S FLOWERS</a>
        </div>
      </main>
      <Footer />
      <MobilePurchaseBar />
    </div>
  );
}

export default Index;
