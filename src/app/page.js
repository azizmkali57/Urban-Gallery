import Navbar from "@/components/layout/Navbar/navbar";
import Hero from "@/components/Home/heroSection";
import Collections from "@/components/Home/collectionSection";
import FeaturedBanner from "@/components/Home/featureBanner";
import WhyUs from "@/components/Home/whyChooseUs";
import Customisation from "@/components/Home/customization";
import Gallery from "@/components/Home/gallerySection";
import Testimonials from "@/components/Home/testimonial";
import InstagramFeed from "@/components/Home/instaFeed";
import FAQ from "@/components/Home/FAQ";
import FinalCTA from "@/components/Home/finalCTA";
import Footer from "@/components/layout/Footer/footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      {/* Main Content Background */}
      <div
        className="relative"
        style={{
          backgroundImage: "url('/web-back.png')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "scroll",
        }}
      >
        {/* Optional overlay */}
        <div className="absolute" />

        <div className="relative z-10">
          <Hero />
          <Collections />
          {/* <FeaturedBanner /> */}
          <WhyUs />
          <Customisation />
          {/* <Gallery /> */}
          <Testimonials />
          {/* <InstagramFeed /> */}
          <FAQ />
          <FinalCTA />
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}