import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Specs from "@/components/Specs";
import Compatibility from "@/components/Compatibility";
import Order from "@/components/Order";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Specs />
        <Compatibility />
        <Order />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
