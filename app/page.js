
import Hero from "@/components/home/Hero/Hero";
import About from "@/components/home/About/About";
import InsuranceBar from "@/components/home/InsuranceBar/InsuranceBar";
import SignatureDestinations from "@/components/home/SignatureDestionations/SignatureDestinations";
import Experiences from "@/components/home/Experiences/Experiences";
import BrandMarquee from "@/components/home/BrandMarquee/BrandMarquee";
import ExperiencesShowcase from "@/components/ExperiencesShowcase/ExperiencesShowcase";
import WhyChooseUs from "@/components/home/WhyChooseUs/WhyChooseUs";
import References from "@/components/home/References/References";
import GetInTouch from "@/components/home/GetInTouch/GetInTouch";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <InsuranceBar />
      <SignatureDestinations />
      <Experiences />
      <BrandMarquee />
      <ExperiencesShowcase />
      <WhyChooseUs />
      <References />
      <GetInTouch />
    </main>
  );
}
